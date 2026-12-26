import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { FontProvider } from './FontProvider';
import type { MapSquare } from '../../game/runetek5/scene/entities/MapSquare';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { World } from '../../game/runetek5/scene/World';
import type { SpriteAtlasManager } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { class_73 } from '../../unidentified/class_73';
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

// 789 obf: bootstrap.gk.Q
let method_4556: () => void;
// 789 obf: bootstrap.gk.x
let method_4557: (
    arg0: number | null | undefined,
    arg1: {
        field_1968: number;
        field_1965: {
            method_1890: () => boolean;
            method_931: () => unknown;
            method_1875: () => number;
            method_1883: () => unknown;
            method_1876: () => number;
            method_1877: () => number;
            method_1878: () => unknown;
            method_1879: () => unknown;
            method_1873: () => number;
            method_1874: () => number;
            method_1882: () => unknown;
        };
        field_1966: boolean;
        field_1969: boolean;
        field_1970: boolean;
        field_1971: number;
        field_1972: boolean;
        field_1973: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        field_1974: number;
        field_1975: number;
        field_1967: boolean;
        field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        field_1921: { x: number | undefined; y: number; field_118: number | undefined; materialRgba: number }[] | undefined;
        field_704: WebGLBuffer | null;
        field_705: WebGLBuffer | null;
        field_1977: number[] | undefined;
        field_1978: number;
        field_1979: { texture: { method_178: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => void;
// 789 obf: bootstrap.gk.z
let method_4558: (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number) => void;
// 789 obf: bootstrap.gk.aO
let method_4559: (
    arg0: number | undefined,
    arg1: number | null | undefined,
    arg2: {
        // 789 obf: bootstrap._qdm
        field_1935: undefined;
        // 789 obf: bootstrap._qdg
        field_1921: { field_1478: number; x: number | undefined; field_118: number | undefined; y: number; materialRgba: number }[];
        // 789 obf: bootstrap._qdh
        field_1977: number[];
        // 789 obf: bootstrap._qdj
        field_1969: boolean;
        // 789 obf: bootstrap._qdl
        field_1970: boolean;
        // 789 obf: bootstrap._qcb
        field_1968: number;
        // 789 obf: bootstrap._qda
        field_1984: number;
        // 789 obf: bootstrap._qcs
        field_1985: number;
        // 789 obf: bootstrap._qcu
        field_1986: number;
        // 789 obf: bootstrap._qcw
        field_1987: number | undefined;
        // 789 obf: bootstrap._qcy
        field_1988: number | undefined;
        // 789 obf: bootstrap._qdb
        field_1989: unknown;
        // 789 obf: bootstrap._qds
        field_1990: unknown;
        // 789 obf: bootstrap._qdu
        field_1991: unknown;
        // 789 obf: bootstrap._qdo
        field_1965: {
            method_1890: () => boolean;
            method_931: () => unknown;
            method_1875: () => number;
            method_1883: () => unknown;
            method_1876: () => number;
            method_1877: () => number;
            method_1878: () => unknown;
            method_1879: () => unknown;
            method_1873: () => number;
            method_1874: () => number;
            method_1882: () => unknown;
        };
        // 789 obf: bootstrap._qec
        field_1966: boolean;
        // 789 obf: bootstrap._qcn
        field_1971: number;
        // 789 obf: bootstrap._qes
        field_1972: boolean;
        // 789 obf: bootstrap._pic
        field_1973: class_73;
        // 789 obf: bootstrap._fuz
        field_1974: number;
        // 789 obf: bootstrap._fvb
        field_1975: number;
        // 789 obf: bootstrap._qbt
        field_1967: boolean;
        // 789 obf: bootstrap._qdq
        field_1976: class_73;
        // 789 obf: bootstrap._gfy
        field_704: WebGLBuffer | null;
        // 789 obf: bootstrap._gfz
        field_705: WebGLBuffer | null;
        // 789 obf: bootstrap._qen
        field_1978: number;
        // 789 obf: bootstrap._qeu
        field_1979: { texture: { method_178: () => unknown } };
    }
) => void;
// 789 obf: bootstrap.gk.j
let method_4560: (arg0: number | null | undefined, arg1: number) => void;
// 789 obf: bootstrap.gk.t
let method_4561: (arg0: {
    // 789 obf: bootstrap._qcb
    field_1968: number;
    // 789 obf: bootstrap._qdo
    field_1965: {
        method_1890: () => boolean;
        method_931: () => unknown;
        method_1875: () => number;
        method_1883: () => unknown;
        method_1876: () => number;
        method_1877: () => number;
        method_1878: () => unknown;
        method_1879: () => unknown;
        method_1873: () => number;
        method_1874: () => number;
        method_1882: () => unknown;
    };
    // 789 obf: bootstrap._pic
    field_1973: { method_856: () => unknown; method_824: () => unknown; method_249: () => unknown };
    // 789 obf: bootstrap._qdq
    field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
    // 789 obf: bootstrap._fuz
    field_1974: number;
    // 789 obf: bootstrap._fvb
    field_1975: number;
    // 789 obf: bootstrap._qdm
    field_1935: { field_1992: number; field_1993: unknown };
    // 789 obf: bootstrap._qcn
    field_1971: number;
    // 789 obf: bootstrap._qcr
    field_1994: { width: number; length: number } | undefined;
}) => unknown;
// 789 obf: bootstrap.gk.aq
let method_4562: (arg0: number, arg1: number, arg2: number) => void;
// 789 obf: bootstrap.gk.u
let method_4563: () => void;
// 789 obf: bootstrap.gk.b
let method_4564: () => void;
// 789 obf: bootstrap.gk.aU
let method_4565: (
    arg0: {
        // 789 obf: bootstrap._qdg
        field_1921: { field_1478: number; x: number | undefined; field_118: number | undefined; y: number; materialRgba: number }[];
        // 789 obf: bootstrap._qdh
        field_1977: number[];
    },
    arg1: {
        // 789 obf: bootstrap._qda
        field_1984: number;
        // 789 obf: bootstrap._qcs
        field_1985: number;
        // 789 obf: bootstrap._qcu
        field_1986: number;
        // 789 obf: bootstrap._qcw
        field_1987: number | undefined;
        // 789 obf: bootstrap._qcy
        field_1988: number | undefined;
    }
) => void;
// 789 obf: bootstrap.gk.A
let method_4566: (arg0: {
    // 789 obf: bootstrap._qdl
    field_1970: boolean;
    // 789 obf: bootstrap._qdg
    field_1921: { x: number | undefined; y: number; field_118: number | undefined; materialRgba: number }[] | undefined;
    // 789 obf: bootstrap._gfy
    field_704: WebGLBuffer | null;
    // 789 obf: bootstrap._gfz
    field_705: WebGLBuffer | null;
    // 789 obf: bootstrap._qdh
    field_1977: number[] | undefined;
    // 789 obf: bootstrap._qen
    field_1978: number;
}) => void;
// 789 obf: bootstrap.gk.W
let method_4567: (arg0: {
    // 789 obf: bootstrap._gfy
    field_704: WebGLBuffer | null;
    // 789 obf: bootstrap._gfz
    field_705: WebGLBuffer | null;
    // 789 obf: bootstrap._qen
    field_1978: number;
}) => void;
// 789 obf: bootstrap.gk.ag
let method_4568: (arg0: {
    // 789 obf: bootstrap._qde
    field_1995: { field_1972: boolean; field_1979: unknown; field_704: WebGLBuffer | null; field_1978: number }[];
}) => void;
// 789 obf: bootstrap.gk.aN
let method_4569: (arg0: {
    // 789 obf: bootstrap._gfy
    field_704: WebGLBuffer | null;
    // 789 obf: bootstrap._qeu
    field_1979: { texture: { method_178: () => unknown } };
    // 789 obf: bootstrap._qen
    field_1978: number;
}) => void;

// Candidate method: _bi = init
// Candidate method: _ftd = setWorld
// Candidate method: _qbd = setCategoryPriority
// Candidate method: _qbj = setDisableTextSize
// Candidate method: _qbl = getDisableTextSize
// Candidate method: _qbn = setDisableType
// Candidate method: _qbo = getDisableType
// Candidate method: _qel = findNearestElement

// 789 obf: bootstrap.gk.ai
let field_5318: {
    // 789 obf: bootstrap._bxb
    field_1482: unknown;
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (
            arg0: number,
            arg1: number
        ) =>
            | {
                  method_1881: () => unknown;
                  method_1871: () => unknown;
                  method_1872: () => unknown;
                  method_1870: () => unknown;
                  method_1882: () => unknown;
                  method_1890: () => boolean;
                  method_931: () => unknown;
                  method_1875: () => number;
                  method_1883: () => unknown;
                  method_1876: () => number;
                  method_1877: () => number;
                  method_1878: () => unknown;
                  method_1879: () => unknown;
                  method_1873: () => number;
                  method_1874: () => number;
              }
            | MSIType;
    };
    // 789 obf: bootstrap._bk
    js5ResourceProvider: unknown;
    // 789 obf: bootstrap._bj
    field_259: {
        method_1354: (arg0: string) => void;
        gl: WebGLRenderingContext;
        field_928: {
            method_1193: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
            method_812: (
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
            method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
            method_1195: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1197: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
            method_870: () => void;
            field_1299: number;
        };
        method_865: () => void;
        method_511: () => void;
        setBlendState: (arg0: boolean) => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    };
    // 789 obf: bootstrap._ckp
    field_1964: typeof FontProvider;
    // 789 obf: bootstrap._oe
    field_1707: typeof ScriptRunner;
};
// 789 obf: bootstrap.gk.M
let field_5319: unknown;
// 789 obf: bootstrap.gk.N
let field_5320: {
    // 789 obf: bootstrap._enp
    method_1493: (
        arg0: number,
        arg1: number
    ) =>
        | {
              method_1881: () => unknown;
              method_1871: () => unknown;
              method_1872: () => unknown;
              method_1870: () => unknown;
              method_1882: () => unknown;
              method_1890: () => boolean;
              method_931: () => unknown;
              method_1875: () => number;
              method_1883: () => unknown;
              method_1876: () => number;
              method_1877: () => number;
              method_1878: () => unknown;
              method_1879: () => unknown;
              method_1873: () => number;
              method_1874: () => number;
          }
        | MSIType;
};
// 789 obf: bootstrap.gk.ac
let field_5321: unknown;
// 789 obf: bootstrap.gk.ae
let field_5322: {
    // 789 obf: bootstrap.gl
    gl: WebGLRenderingContext;
    // 789 obf: bootstrap._lxa
    field_928: {
        method_1193: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
        method_812: (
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
        method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
        method_1195: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
        method_1197: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        method_870: () => void;
        field_1299: number;
    };

    // 789 obf: bootstrap._lze
    method_865: () => void;

    // 789 obf: bootstrap._lyv
    method_511: () => void;

    // 789 obf: bootstrap._lxl
    setBlendState: (arg0: boolean) => void;

    // 789 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
};
// 789 obf: bootstrap.gk.r
const field_5323 = 999999;
// 789 obf: bootstrap.gk.ap
const field_5324 = 999998;
// 789 obf: bootstrap.gk.at
const field_5325 = 999997;
// 789 obf: bootstrap.gk.h
const field_5326 = 0;
// 789 obf: bootstrap.gk.T
const field_5327 = 1;
// 789 obf: bootstrap.gk.aR
const field_5328 = 2;
// 789 obf: bootstrap.gk.L
const field_5329 = 50;
// 789 obf: bootstrap.gk.aF
const field_5330 = 3;
// 789 obf: bootstrap.gk.af
const field_5331 = 24;
// 789 obf: bootstrap.gk.ao
const field_5332 = 0xffff00;
// 789 obf: bootstrap.gk.g
const field_5333 = 0;
// 789 obf: bootstrap.gk.E
const field_5334 = 96;
// 789 obf: bootstrap.gk.ab
const field_5335 = 5;
// 789 obf: bootstrap.gk.aV
const field_5336 = 1.2;
// 789 obf: bootstrap.gk.s
const field_5337 = 2;

// 789 obf: bootstrap.gk.o
const field_5338 = 16;
// 789 obf: bootstrap.gk.aK
const field_5339 = 16;
// 789 obf: bootstrap.gk.aT
let field_5340 = 0;
// 789 obf: bootstrap.gk.aQ
let field_5341: WebGLBuffer | null | undefined = undefined;
// 789 obf: bootstrap.gk.U
const field_5342 = {
    // 789 obf: bootstrap.gk.x
    x: 0,
    // 789 obf: bootstrap.gk.y
    y: 0
};
// 789 obf: bootstrap.gk.aG
const field_5343 = {
    // 789 obf: bootstrap.gk.x
    x: 0,
    // 789 obf: bootstrap.gk.y
    y: 0
};
// 789 obf: bootstrap.gk.az
const field_5344 = new Float32Array(3);
// 789 obf: bootstrap.gk.aJ
const field_5345 = new Float32Array(3);
// 789 obf: bootstrap.gk.ay
const field_5346 = new Float32Array(4);
// 789 obf: bootstrap.gk.aI
const field_5347 = mat4.method_369();
// 789 obf: bootstrap.gk.al
const field_5348 = AABB(new Float32Array([0, 0, 0]), new Float32Array([0, 0, 0]));
// 789 obf: bootstrap.gk.D
const field_5349 = {
    // 789 obf: bootstrap.gk.x
    x: 0,
    // 789 obf: bootstrap.gk.y
    y: 0,
    // 789 obf: bootstrap.gk.w
    w: 0,
    // 789 obf: bootstrap.gk._bww
    field_218: 0
};
// 789 obf: bootstrap.gk.an
const field_5350 = mat4.method_369();
// 789 obf: bootstrap.gk.B
const field_5351 = mat4.method_369();
// 789 obf: bootstrap.gk.aA
const field_5352 = mat4.create();
// 789 obf: bootstrap.gk.O
const field_5353 = new Float32Array(4);
// 789 obf: bootstrap.gk.I
const field_5354 = new Float32Array(4);
// 789 obf: bootstrap.gk.k
const field_5355 = new Array<number>(0);
// 789 obf: bootstrap.gk.m
let field_5356 = false;
// 789 obf: bootstrap.gk.ad
let field_5357 = false;

// 789 obf: bootstrap.gk.C
const field_5358 = undefined;
// 789 obf: bootstrap.gk.am
let field_5359:
    | {
          // 789 obf: bootstrap._udf
          method_1899: (arg0: number, arg1: number) => unknown;

          // 789 obf: bootstrap._udc
          method_1900: () => number;

          // 789 obf: bootstrap._udd
          method_1901: () => number;

          // 789 obf: bootstrap._ucy
          method_1902: () => { field_121: unknown; field_1980: number }[];

          // 789 obf: bootstrap._ucw
          method_1903: () =>
              { method_1862: (arg0: unknown) => { x: number; field_118: number } } | { method_1863: (arg0: CoordGrid) => unknown };

          // 789 obf: bootstrap._uec
          method_1904: () => {
              field_1981: MapSquare;
              field_1982: number;
              field_1983: number;
          }[];

          // 789 obf: bootstrap._hax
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
// 789 obf: bootstrap.gk.R
let field_5360: number | undefined = undefined;
// 789 obf: bootstrap.gk.J
const field_5361 = new Array<{
    // 789 obf: bootstrap._qbv
    field_2000: number | undefined;
    // 789 obf: bootstrap._qca
    field_2005: {
        field_1971: number;
        field_1968: number;
        field_1965: {
            method_1890: () => boolean;
            method_931: () => unknown;
            method_1875: () => number;
            method_1883: () => unknown;
            method_1876: () => number;
            method_1877: () => number;
            method_1878: () => unknown;
            method_1879: () => unknown;
            method_1873: () => number;
            method_1874: () => number;
            method_1882: () => unknown;
        };
        field_1973: class_73;
        field_1976: class_73;
        field_1974: number;
        field_1975: number;
        field_1935: { field_1992: number; field_1993: unknown };
        field_1994: { width: number; length: number } | undefined;
    };
}>(0);
// 789 obf: bootstrap.gk.ar
const field_5362 = new Array<{
    // 789 obf: bootstrap._fsa
    field_1412: number;
    // 789 obf: bootstrap._qcm
    field_2006: number;
    // 789 obf: bootstrap._qcj
    field_2001: number[];
    // 789 obf: bootstrap._qch
    field_2002: {
        field_1973: { method_135: () => unknown };
        field_1969: unknown;
        field_704: WebGLBuffer | null;
        field_705: WebGLBuffer | null;
        field_1972: { field_1979: { field_539: unknown } };
    }[][];
    // 789 obf: bootstrap._qbv
    field_2000: number | undefined;
    // 789 obf: bootstrap._qcd
    field_2007: number;
    // 789 obf: bootstrap._qcf
    field_2008: number;
    // 789 obf: bootstrap._qcl
    field_2009: boolean;
    // 789 obf: bootstrap._qbr
    field_1999: boolean;
}>(0);
// 789 obf: bootstrap.gk.Y
let field_5363: Record<number, number> = {};
// 789 obf: bootstrap.gk.aM
let field_5364 = true;

// 789 obf: bootstrap.gk.aS
// 789 obf: bootstrap.gk
export class MapOverlayManager {
    // 789 obf: bootstrap.gk.av
    static readonly #field_5365: Record<number, boolean> = {};

    private constructor() {}

    // 789 obf: bootstrap.gk._qam
    static readonly field_1996: number = 0;

    // 789 obf: bootstrap.gk._qao
    static readonly field_1997: number = 1;

    // 789 obf: bootstrap.gk._qap
    static readonly field_1998: number = 2;

    // 789 obf: bootstrap.gk._bjq
    static method_856(): boolean {
        return field_5356 && field_5357;
    }

    // 789 obf: bootstrap.gk._qar
    static method_1908(arg0: boolean): void {
        field_5364 = arg0;
    }

    // 789 obf: bootstrap.gk._qas
    static method_1909(): boolean {
        return field_5364;
    }

    // 789 obf: bootstrap.gk.ak
    // 789 obf: bootstrap.gk._qat
    static method_1910(arg0: number, arg1: boolean): void {
        MapOverlayManager.#field_5365[arg0] = arg1;
    }

    // 789 obf: bootstrap.gk._qau
    static method_1911(arg0: number): boolean {
        if (MapOverlayManager.#field_5365[arg0] === undefined || MapOverlayManager.#field_5365[arg0] === true) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.gk._qba
    static method_1912(arg0: number, arg1: boolean): void {
        field_5367[arg0] = arg1;
    }

    // 789 obf: bootstrap.gk._qbb
    static method_1913(arg0: number | null | undefined): boolean {
        if (field_5367[arg0!] === undefined || field_5367[arg0!] === true) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.gk._qbd
    static method_1914(arg0: number, arg1: number): void {
        if (field_5370[arg0] === undefined) {
            method_4560(arg0, arg1);
        } else {
            field_5369[field_5370[arg0]].priority = arg1;
        }
    }

    // 789 obf: bootstrap.gk._qbf
    static method_1915(arg0: number): number {
        if (field_5370[arg0] === undefined) {
            throw new Error('1162 ');
        }
        return field_5369[field_5370[arg0]].priority;
    }

    // 789 obf: bootstrap.gk._qbg
    static method_1916(arg0: unknown): void {
        field_5372 = arg0;
    }

    // 789 obf: bootstrap.gk._qbh
    static method_1917(arg0: unknown): void {
        field_5373 = arg0;
    }

    // 789 obf: bootstrap.gk._qbi
    static method_1918(arg0: unknown): void {
        field_5374 = arg0;
    }

    // 789 obf: bootstrap.gk._qbj
    static method_1919(arg0: number, arg1: boolean): void {
        if (arg0 === MapOverlayManager.field_1996) {
            field_5382 = arg1;
        } else if (arg0 === MapOverlayManager.field_1997) {
            field_5383 = arg1;
        } else if (arg0 === MapOverlayManager.field_1998) {
            field_5384 = arg1;
        }
    }

    // 789 obf: bootstrap.gk._qbl
    static method_1920(arg0: number): boolean | undefined {
        if (arg0 === MapOverlayManager.field_1996) {
            return field_5382;
        } else if (arg0 === MapOverlayManager.field_1997) {
            return field_5383;
        } else if (arg0 === MapOverlayManager.field_1998) {
            return field_5384;
        }
    }

    // 789 obf: bootstrap.gk._qbn
    static method_1921(arg0: number, arg1: unknown): boolean {
        if (arg0 === field_5326) {
            MapOverlayManager.method_1912(field_5323, !arg1);
        } else if (arg0 === field_5327) {
            MapOverlayManager.method_1912(field_5324, !arg1);
        } else if (arg0 === field_5328) {
            MapOverlayManager.method_1912(field_5325, !arg1);
        } else {
            return false;
        }

        return true;
    }

    // 789 obf: bootstrap.gk._qbo
    static method_1922(arg0: number): boolean | undefined {
        if (arg0 === field_5326) {
            return !MapOverlayManager.method_1913(field_5323);
        } else if (arg0 === field_5327) {
            return !MapOverlayManager.method_1913(field_5324);
        } else if (arg0 === field_5328) {
            return !MapOverlayManager.method_1913(field_5325);
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.gk._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: number
            ) =>
                | {
                      method_1881: () => unknown;
                      method_1871: () => unknown;
                      method_1872: () => unknown;
                      method_1870: () => unknown;
                      method_1882: () => unknown;
                      method_1890: () => boolean;
                      method_931: () => unknown;
                      method_1875: () => number;
                      method_1883: () => unknown;
                      method_1876: () => number;
                      method_1877: () => number;
                      method_1878: () => unknown;
                      method_1879: () => unknown;
                      method_1873: () => number;
                      method_1874: () => number;
                  }
                | MSIType;
        };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._bj
        field_259: {
            method_1354: (arg0: string) => void;
            gl: WebGLRenderingContext;
            field_928: {
                method_1193: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                method_812: (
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
                method_1191: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: boolean) => void;
                method_1195: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                method_1197: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
                method_870: () => void;
                field_1299: number;
            };
            method_865: () => void;
            method_511: () => void;
            setBlendState: (arg0: boolean) => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        };
        // 789 obf: bootstrap._ckp
        field_1964: typeof FontProvider;
        // 789 obf: bootstrap._oe
        field_1707: typeof ScriptRunner;
    }): void {
        field_5318 = arg0;
        field_5319 = field_5318.field_1482;
        field_5320 = field_5318.field_1523;
        field_5321 = field_5318.js5ResourceProvider;
        field_5322 = field_5318.field_259;
        method_4560(field_5324, -3);
        method_4560(field_5325, -2);
        method_4560(field_5323, -1);
        field_5371 = true;
        RGBAImage.method_263(method_4574);
    }

    // 789 obf: bootstrap.gk._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        {
            method_4556();
        }
    }

    // 789 obf: bootstrap.gk._qbq
    static method_1924(): void {
        for (let var1 = 0; var1 < field_5362.length; var1++) {
            const var2 = field_5362[var1];
            for (let var3 = 0; var3 < var2.field_2002.length; var3++) {
                const var4 = var2.field_2002[var3];
                for (let var5 = 0; var5 < var4.length; var5++) {
                    const var6 = var4[var5];
                    if (var6.field_1973 !== undefined) {
                        var6.field_1973.method_135();
                    }
                    if (var6.field_1969 !== undefined) {
                        field_5322.gl.deleteBuffer(var6.field_704);
                        field_5322.gl.deleteBuffer(var6.field_705);
                    }
                    if (var6.field_1972 !== undefined) {
                        field_5322.gl.deleteBuffer(var6.field_704);
                        for (let var7 = 0; var7 < (var6.field_1972.field_1979.field_539 as { length: number }).length; var7++) {
                            (var6.field_1972.field_1979.field_539 as { method_135: () => void }[])[var7].method_135();
                        }
                    }
                }
            }
        }
        field_5322.gl.deleteBuffer(field_5341!);
        field_5341 = undefined;
        field_5340 = 0;
        field_5363 = {};
        field_5362.length = 0;
        field_5367.length = 0;
        field_5361.length = 0;
        field_5355.length = 0;
        field_5359 = undefined;
        field_5360 = undefined;
        field_5356 = false;
        field_5357 = false;
        field_5380 = 0;
        field_5381.length = 0;
    }

    // 789 obf: bootstrap.gk._it
    static mainDraw(
        arg0: unknown,
        arg1: World,
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap.y
            y: number;
            // 789 obf: bootstrap.w
            w: number;
            // 789 obf: bootstrap._bww
            field_218: number;
        },
        arg3: number,
        arg4: number
    ): undefined {
        if (!field_5356 || field_5362.length === 0) {
            return;
        }
        field_5357 = true;
        field_5375.length = 0;
        field_5349.x = arg2.x;
        field_5349.y = arg2.y;
        field_5349.w = arg2.w;
        field_5349.field_218 = arg2.field_218;
        field_5343.x = arg3;
        field_5343.y = arg4;
        mat4.set(arg1.method_1837(), field_5350);
        mat4.set(arg1.method_1838(), field_5351);
        const var1 = 0;
        for (let var2 = 0; var2 < field_5362.length; var2++) {
            const var3: {
                // 789 obf: bootstrap._qbr
                field_1999: boolean;
                // 789 obf: bootstrap._qbv
                field_2000: number | undefined;
                // 789 obf: bootstrap._qcj
                field_2001: number[];
                // 789 obf: bootstrap._qch
                field_2002: {
                    field_1973: { method_135: () => unknown };
                    field_1969: unknown;
                    field_704: WebGLBuffer | null;
                    field_705: WebGLBuffer | null;
                    field_1972: { field_1979: { field_539: unknown } };
                }[][];
            } = field_5362[var2];
            var3.field_1999 = false;
            if (var3.field_2000 !== field_5360) {
                const var4 = (var3.field_2000! >> 8) & 255;
                const var5 = var3.field_2000! & 255;
                const var6 = field_5359!.method_1899(var4, var5);
                if (var6 === undefined || (var6 as typeof var6 & { method_1266: () => { method_1934: (arg0: number) => unknown } }).method_1266().method_1934(1) !== arg0) {
                    var3.field_1999 = true;
                }
            }
        }
        if (field_5371) {
            method_4563();
            field_5371 = false;
        }
        for (let var7 = 0; var7 < field_5369.length; var7++) {
            const var8 = field_5369[var7].type;
            const var9 = field_5377 === var8;
            for (let var10 = 0; var10 < field_5362.length; var10++) {
                const var11: {
                    // 789 obf: bootstrap._qbr
                    field_1999: boolean;
                    // 789 obf: bootstrap._qbv
                    field_2000: number | undefined;
                    // 789 obf: bootstrap._qcj
                    field_2001: number[];
                    // 789 obf: bootstrap._qch
                    field_2002: {
                        field_1973: { method_135: () => unknown };
                        field_1969: unknown;
                        field_704: WebGLBuffer | null;
                        field_705: WebGLBuffer | null;
                        field_1972: { field_1979: { field_539: unknown } };
                    }[][];
                } = field_5362[var10];
                const var12 = var11.field_2001[var8!];
                if (var12 !== undefined) {
                    method_4557(
                        var8,
                        (
                            var11.field_2002[var12] as {
                                field_1973: { method_135: () => unknown };
                                field_1969: unknown;
                                field_704: WebGLBuffer | null;
                                field_705: WebGLBuffer | null;
                                field_1972: { field_1979: { field_539: unknown } };
                            }[] & {
                                field_1995: {
                                    field_1968: number;
                                    field_1965: {
                                        method_1890: () => boolean;
                                        method_931: () => unknown;
                                        method_1875: () => number;
                                        method_1883: () => unknown;
                                        method_1876: () => number;
                                        method_1877: () => number;
                                        method_1878: () => unknown;
                                        method_1879: () => unknown;
                                        method_1873: () => number;
                                        method_1874: () => number;
                                        method_1882: () => unknown;
                                    };
                                    field_1966: boolean;
                                    field_1969: boolean;
                                    field_1970: boolean;
                                    field_1971: number;
                                    field_1972: boolean;
                                    field_1973: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
                                    field_1974: number;
                                    field_1975: number;
                                    field_1967: boolean;
                                    field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
                                    field_1921:
                                        | { x: number | undefined; y: number; field_118: number | undefined; materialRgba: number }[]
                                        | undefined;
                                    field_704: WebGLBuffer | null;
                                    field_705: WebGLBuffer | null;
                                    field_1977: number[] | undefined;
                                    field_1978: number;
                                    field_1979: { texture: { method_178: () => unknown } };
                                }[];
                            }
                        ).field_1995,
                        var11.field_1999,
                        var9
                    );
                }
            }
        }
        field_5318.field_259.method_1354('MapOverlayManager end');
    }

    // 789 obf: bootstrap.gk._ftd
    static method_1398(arg0: {
        // 789 obf: bootstrap._udf
        method_1899: (arg0: number, arg1: number) => MapSquare | undefined;

        // 789 obf: bootstrap._udc
        method_1900: () => number;

        // 789 obf: bootstrap._udd
        method_1901: () => number;

        // 789 obf: bootstrap._ucy
        method_1902: () => { field_121: unknown; field_1980: number }[];

        // 789 obf: bootstrap._ucw
        method_1903: () =>
            { method_1862: (arg0: unknown) => { x: number; field_118: number } } | { method_1863: (arg0: CoordGrid) => unknown };

        // 789 obf: bootstrap._uec
        method_1904: () => {
            field_1981: MapSquare;
            field_1982: number;
            field_1983: number;
        }[];

        // 789 obf: bootstrap._hax
        method_1438: () =>
            | { method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number }
            | { method_1439: (arg0: unknown, arg1: number | undefined, arg2: number | undefined, arg3: boolean, arg4: boolean) => number };
    }): void {
        method_4556();
        field_5359 = arg0;
        field_5360 = ((field_5359.method_1900() + 1) << 8) | (field_5359.method_1901() + 1);
        method_4558(field_5360, LODLevel.field_1402);
    }

    // 789 obf: bootstrap.gk._rm
    static method_142(): undefined {
        let var1: number | undefined = undefined;
        let var2: number | undefined = undefined;

        if (field_5359 === undefined) {
            return;
        }
        if (!field_5356 && !method_4580()) {
            return;
        }
        const var3 = field_5359.method_1904();
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = var3[var4];
            const var6 = var5.field_1981;
            const var7 = ((var6.method_1905() as number) << 8) | (var6.method_1906() as number);
            let var8 = false;
            if (field_5363[var7] !== undefined) {
                field_5362[field_5363[var7]].field_1412 = var6.method_1399();
            } else {
                const var9 = var6.method_1907();
                if (var9 === null) {
                    continue;
                }
                const var10 = var9.method_1935();
                if (var10 === null) {
                    continue;
                }
                method_4558(var7, var6.method_1399(), var5.field_1982, var5.field_1983);
                for (let var11 = 0; var11 < var10.length; var11++) {
                    const var12 = var10[var11];
                    let var13 = var5.field_1982 + var12.x * MapConstants.field_101;
                    let var14 = var5.field_1983 + var12.field_118 * MapConstants.field_101;
                    const var15 = (var12 as { field_2010: { method_1936: () => unknown } }).field_2010.method_1936();
                    if (var15 !== -1) {
                        field_5362[field_5363[var7]].field_2006++;
                        let var16 = 0;
                        if ((var12 as { field_2010: { method_1937: () => unknown } }).field_2010.method_1937()) {
                            var16 =
                                ((var12.angle as number) +
                                    ((var12 as { field_2010: { method_1938: () => unknown } }).field_2010.method_1938() as number)) &
                                3;
                        }
                        (
                            field_5361.push as ((arg0: {
                                field_2000: number;
                                field_2005: {
                                    field_1974: number;
                                    field_1975: number;
                                    field_1971: unknown;
                                    field_2003: number;
                                    field_2004: unknown;
                                    field_1994: { width: number; length: number };
                                };
                            }) => number) &
                                typeof field_5361.push
                        )({
                            field_2000: var7,
                            field_2005: {
                                field_1974: var13,
                                field_1975: var14,
                                field_1971: var15,
                                field_2003: var16,
                                field_2004: (var12 as { field_2010: { method_1939: () => unknown } }).field_2010.method_1939(),
                                field_1994: {
                                    width: (var12 as { field_2010: { method_1940: () => number } }).field_2010.method_1940(),
                                    length: (var12 as { field_2010: { method_1941: () => number } }).field_2010.method_1941()
                                }
                            }
                        });
                    } else {
                        let var17 = 0xffffffff;
                        if ((var12 as { field_2010: { method_1942: () => unknown } }).field_2010.method_1942()) {
                            var17 = 0xff0000ff;
                        }
                        if (var12.field_2011 === LocShape.field_1941 || var12.field_2011 === LocShape.field_1943) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14 + MapConstants.field_101;
                            } else if (var12.angle === 1) {
                                var1 = var13 + MapConstants.field_101;
                                var2 = var14 = var14 + MapConstants.field_101;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_101;
                                var2 = var14 + MapConstants.field_101;
                            } else if (var12.angle === 3) {
                                var1 = var13 + MapConstants.field_101;
                                var2 = var14;
                            }

                            (method_4559 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4559)(var7, field_5324, {
                                field_1985: var13,
                                field_1986: var14,
                                field_1987: var1,
                                field_1988: var2,
                                field_1984: var17,
                                field_1989: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2011 === LocShape.field_1944) {
                            if (var12.angle === 0) {
                                var1 = var13;
                                var2 = var14;
                            } else if (var12.angle === 1) {
                                var1 = var13 = var13 + MapConstants.field_101;
                                var2 = var14;
                            } else if (var12.angle === 2) {
                                var1 = var13 = var13 + MapConstants.field_101;
                                var2 = var14 = var14 + MapConstants.field_101;
                            } else if (var12.angle === 3) {
                                var1 = var13;
                                var2 = var14 = var14 + MapConstants.field_101;
                            }

                            (method_4559 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4559)(var7, field_5324, {
                                field_1985: var13,
                                field_1986: var14,
                                field_1987: var1,
                                field_1988: var2,
                                field_1984: var17,
                                field_1989: var12.level
                            });
                            var8 = true;
                        }
                        if (var12.field_2011 === LocShape.field_1945) {
                            if (var12.angle === 0 || var12.angle == 2) {
                                var1 = var13 + MapConstants.field_101;
                                var2 = var14 + MapConstants.field_101;
                            } else {
                                var1 = var13 + MapConstants.field_101;
                                var2 = var14;
                                var14 += MapConstants.field_101;
                            }
                            (method_4559 as ((arg0: number, arg1: number, arg2: unknown) => void) & typeof method_4559)(var7, field_5324, {
                                field_1985: var13,
                                field_1986: var14,
                                field_1987: var1,
                                field_1988: var2,
                                field_1984: var17,
                                field_1989: var12.level
                            });
                            var8 = true;
                        }
                    }
                    const var18 = (var12 as { field_2010: { method_1943: () => unknown } }).field_2010.method_1943();
                    if (var18 !== -1) {
                        (field_5361.push as ((arg0: unknown) => number) & typeof field_5361.push)({
                            field_2000: var7,
                            field_2005: {
                                field_1974: var13,
                                field_1975: var14,
                                field_1968: var18
                            }
                        });
                    }
                }
            }
            var3.splice(var4, 1);
            var4--;
        }
        if (field_5361.length !== 0) {
            for (let var19 = 0; var19 < field_5361.length; var19++) {
                const var20 = field_5361[var19];
                let var21 = method_4561(var20.field_2005);
                if (var21 === null) {
                    continue;
                }
                field_5361.splice(var19, 1);
                var19--;
                if (var21 === -1) {
                    var21 = field_5323;
                }
                if (var21 !== undefined) {
                    (method_4559 as ((arg0: number | undefined, arg1: typeof var21, arg2: unknown) => void) & typeof method_4559)(
                        var20.field_2000,
                        var21,
                        var20.field_2005
                    );
                } else if (var20.field_2005.field_1971 !== undefined) {
                    const var22 = field_5363[var20.field_2000!];
                    if (--field_5362[var22].field_2006 === 0) {
                        const var23 = field_5362[var22].field_2001[field_5325];
                        const var24 = field_5362[var22].field_2002[var23];
                        if (var24 !== undefined) {
                            (method_4568 as ((arg0: typeof var24) => void) & typeof method_4568)(var24);
                        }
                    }
                }
            }
        }
        method_4564();
        if (field_5378 > 0) {
            field_5379--;
            if (field_5379 === 0) {
                field_5378--;
                field_5379 = field_5329;
            }
        } else {
            field_5377 = undefined;
            field_5376 = undefined;
        }
    }

    // 789 obf: bootstrap.gk._qdv
    static method_1925(arg0: number, arg1: number, arg2: number): { x: number; y: number } {
        field_5344[0] = arg0;
        field_5344[1] = arg1;
        field_5344[2] = arg2;
        (
            ScreenSpace.method_1835 as ((arg0: typeof field_5344, arg1: typeof field_5359) => ReturnType<typeof ScreenSpace.method_1835>) &
                typeof ScreenSpace.method_1835
        )(field_5344, field_5359);
        return {
            x: field_5349.x + ((field_5344[0] + 1) * field_5349.w) / 2,
            y: field_5349.y + ((field_5344[1] + 1) * field_5349.field_218) / 2
        };
    }

    // 789 obf: bootstrap.gk._qdx
    static method_1926(arg0: number, arg1: number, arg2?: unknown): CoordFine | undefined {
        arg1 = field_5349.field_218 - arg1;
        mat4.set(field_5351, field_5352);
        const var1 = mat4.inverse(field_5352);
        if (var1 === null) {
            return undefined;
        }
        field_5354[0] = field_5353[0] = (2 * arg0) / field_5349.w - 1;
        field_5354[1] = field_5353[1] = (2 * arg1) / field_5349.field_218 - 1;
        field_5354[3] = field_5353[3] = 1;
        field_5354[2] = 1;
        field_5353[2] = -1;
        mat4.method_382(field_5352, field_5353);
        mat4.method_382(field_5352, field_5354);
        field_5353[0] /= field_5353[3];
        field_5353[1] /= field_5353[3];
        field_5353[2] /= field_5353[3];
        field_5354[0] /= field_5354[3];
        field_5354[1] /= field_5354[3];
        field_5354[2] /= field_5354[3];
        vec3.normalize(
            (
                vec3.method_370 as ((arg0: typeof field_5353, arg1: typeof field_5354, arg2: typeof field_5344) => number[]) &
                    typeof vec3.method_370
            )(field_5353, field_5354, field_5344)
        );
        const var2 = field_5353[1] / field_5344[1];
        (vec3.scale as ((arg0: typeof field_5344, arg1: number) => number[]) & typeof vec3.scale)(field_5344, var2);
        (vec3.add as ((arg0: typeof field_5353, arg1: typeof field_5344) => unknown[]) & typeof vec3.add)(field_5353, field_5344);
        return CoordFine(0, field_5353[0], field_5353[1], field_5353[2]);
    }

    // 789 obf: bootstrap.gk._qeb
    static method_1927(arg0: number, arg1: number, arg2: unknown): unknown {
        const var1 = method_4582(arg0, arg1, arg2);
        if (var1 === undefined) {
            return undefined;
        }
        return (
            field_5359!.method_1903() as (
                { method_1862: (arg0: unknown) => { x: number; field_118: number } } | { method_1863: (arg0: CoordGrid) => unknown }
            ) & {
                method_1863: (arg0: CoordGrid) => unknown;
            }
        ).method_1863(new CoordGrid(var1));
    }

    // 789 obf: bootstrap.gk._qee
    static method_1928(arg0: unknown, arg1: unknown, arg2: number[]): boolean {
        for (let var1 = 0; var1 < field_5375.length; var1++) {
            const var2 = field_5375[var1];
            if (var2.field_1966 && var2.field_1965 !== undefined) {
                (arg2[arg2.length] as number | { method_1882: () => unknown }) = var2.field_1965;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.gk._qef
    static method_1929(arg0: number): void {
        field_5376 = arg0;
        field_5377 = undefined;
        field_5378 = field_5330;
        field_5379 = field_5329;
    }

    // 789 obf: bootstrap.gk._qeh
    static method_1930(arg0: number): void {
        field_5376 = undefined;
        field_5377 = arg0;
        field_5378 = field_5330;
        field_5379 = field_5329;
    }

    // 789 obf: bootstrap.gk._qej
    static method_1931(): undefined {
        field_5380 = 0;
        return MapOverlayManager.method_1932();
    }

    // 789 obf: bootstrap.gk._qek
    static method_1932(): undefined {
        return field_5381[field_5380++];
    }

    // 789 obf: bootstrap.gk._qel
    static method_1933(
        arg0: {
            // 789 obf: bootstrap._hj
            method_741: () => unknown;

            // 789 obf: bootstrap._kuf
            method_1882: () => unknown;
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): CoordGrid | undefined {
        let var1:
            | {
                  // 789 obf: bootstrap._qcb
                  field_1968: number;
                  // 789 obf: bootstrap._fuz
                  field_1974: number;
                  // 789 obf: bootstrap._fvb
                  field_1975: number;
              }
            | undefined = undefined;

        const var2 = arg0.method_741();
        const var3 = arg0.method_1882();
        let var4 = Number.MAX_VALUE;
        const var5 = (
            field_5359!.method_1903() as (
                { method_1862: (arg0: unknown) => { x: number; field_118: number } } | { method_1863: (arg0: CoordGrid) => unknown }
            ) & {
                method_1862: (arg0: unknown) => unknown;
            }
        ).method_1862(arg1);
        const var6 = (var5 as { x: number }).x * MapConstants.field_101;
        const var7 = (var5 as { field_118: number }).field_118 * MapConstants.field_101;
        let var8 = undefined;
        for (let var9 = 0; var9 < field_5362.length; var9++) {
            const var10 = field_5362[var9];
            const var11 = var10.field_2001[(globalThis as typeof globalThis & { field_2012: number }).field_2012];
            if (var11 !== undefined) {
                const var12 = (
                    var10.field_2002[var11] as {
                        field_1973: { method_135: () => unknown };
                        field_1969: unknown;
                        field_704: WebGLBuffer | null;
                        field_705: WebGLBuffer | null;
                        field_1972: { field_1979: { field_539: unknown } };
                    }[] & { field_1995: unknown }
                ).field_1995;
                for (let var13 = 0; var13 < (var12 as { length: number }).length; var13++) {
                    var1 = (
                        var12 as Array<
                            | {
                                  // 789 obf: bootstrap._qcb
                                  field_1968: number;
                                  // 789 obf: bootstrap._fuz
                                  field_1974: number;
                                  // 789 obf: bootstrap._fvb
                                  field_1975: number;
                              }
                            | undefined
                        >
                    )[var13];
                    if (var1!.field_1968 === arg0.id) {
                        const var14 =
                            (var6 - var1!.field_1974) * (var6 - var1!.field_1974) + (var7 - var1!.field_1975) * (var7 - var1!.field_1975);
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
            return new CoordGrid(0, var1!.field_1974 / MapConstants.field_101, var1!.field_1975 / MapConstants.field_101);
        }
    }
}

// 789 obf: bootstrap.gk.aj
const method_4571 = MapOverlayManager.method_1911;
// 789 obf: bootstrap.gk.aD
const field_5367: {
    [index: number]: boolean | undefined;
    // 789 obf: bootstrap.length
    length?: number;
} = {};

// 789 obf: bootstrap.gk.X
const method_4572 = MapOverlayManager.method_1913;
// 789 obf: bootstrap.gk.au
const field_5368: Record<number, boolean> = {};

// 789 obf: bootstrap.gk.S
const method_4573 = (arg0: number | null | undefined): boolean => {
    if (field_5368[arg0!] === undefined || field_5368[arg0!] === false) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.gk.V
const field_5369 = new Array<{ priority: number; type: number | null | undefined }>(0);
// 789 obf: bootstrap.gk.aL
const field_5370: Record<number, number> = {};
// 789 obf: bootstrap.gk.d
let field_5371 = false;

// 789 obf: bootstrap.gk.K
let field_5372: unknown = undefined;
// 789 obf: bootstrap.gk.aC
let field_5373: unknown = undefined;
// 789 obf: bootstrap.gk.aw
let field_5374: unknown = undefined;

// 789 obf: bootstrap.gk.a
const field_5375 = new Array<{ field_1967: boolean; field_1966: boolean; field_1968: number; field_1965: { method_1882: () => unknown } }>(
    0
);
// 789 obf: bootstrap.gk.aB
let field_5376: number | undefined = undefined;
// 789 obf: bootstrap.gk.e
let field_5377: number | undefined = undefined;
// 789 obf: bootstrap.gk.aH
let field_5378 = 0;
// 789 obf: bootstrap.gk.H
let field_5379 = 0;
// 789 obf: bootstrap.gk.aa
let field_5380 = 0;
// 789 obf: bootstrap.gk.G
const field_5381 = new Array<undefined>(0);
// 789 obf: bootstrap.gk.aP
let field_5382 = false;
// 789 obf: bootstrap.gk.i
let field_5383 = false;
// 789 obf: bootstrap.gk.y
let field_5384 = false;

// 789 obf: bootstrap.gk.aE
const method_4574 = () => {
    if (field_5359 === undefined) {
        return true;
    } else {
        return false;
    }
};

// 789 obf: bootstrap.gk.ah
const method_4575 = MapOverlayManager.method_27;

// 789 obf: bootstrap.gk.Q
method_4556 = MapOverlayManager.method_1924;

// 789 obf: bootstrap.gk.F
const method_4576 = MapOverlayManager.mainDraw;

// 789 obf: bootstrap.gk.x
method_4557 = (
    arg0: number | null | undefined,
    arg1: {
        field_1968: number;
        field_1965: {
            method_1890: () => boolean;
            method_931: () => unknown;
            method_1875: () => number;
            method_1883: () => unknown;
            method_1876: () => number;
            method_1877: () => number;
            method_1878: () => unknown;
            method_1879: () => unknown;
            method_1873: () => number;
            method_1874: () => number;
            method_1882: () => unknown;
        };
        field_1966: boolean;
        field_1969: boolean;
        field_1970: boolean;
        field_1971: number;
        field_1972: boolean;
        field_1973: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        field_1974: number;
        field_1975: number;
        field_1967: boolean;
        field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        field_1921: { x: number | undefined; y: number; field_118: number | undefined; materialRgba: number }[] | undefined;
        field_704: WebGLBuffer | null;
        field_705: WebGLBuffer | null;
        field_1977: number[] | undefined;
        field_1978: number;
        field_1979: { texture: { method_178: () => unknown } };
    }[],
    arg2: boolean,
    arg3: boolean
) => {
    if (!arg2 && !method_4572(arg0)) {
        arg2 = true;
    }
    if (!arg2 && !field_5364 && !(arg0 === field_5324 || arg0 === field_5325)) {
        arg2 = true;
    }
    if (arg2 && !method_4573(arg0)) {
        return;
    }
    for (let var1 = 0; var1 < arg1.length; var1++) {
        const var2 = arg1[var1];
        const var3 = method_4577(var2);
        if (arg2 || !var3) {
            method_4578(var2);
        } else if (var3) {
            if (!arg3 && field_5376 !== undefined && field_5376 === var2.field_1968) {
                arg3 = true;
            }
            method_4579(var2, arg3);
        }
    }
};

// 789 obf: bootstrap.gk.P
const method_4577 = (arg0: {
    // 789 obf: bootstrap._qdo
    field_1965: {
        method_1890: () => boolean;
        method_931: () => unknown;
        method_1875: () => number;
        method_1883: () => unknown;
        method_1876: () => number;
        method_1877: () => number;
        method_1878: () => unknown;
        method_1879: () => unknown;
        method_1873: () => number;
        method_1874: () => number;
        method_1882: () => unknown;
    };
}): boolean => {
    if (arg0.field_1965 !== undefined) {
        if (!(method_4571 as ((arg0: { method_1890: () => boolean; method_931: () => unknown; method_1875: () => number; method_1883: () => unknown; method_1876: () => number; method_1877: () => number; method_1878: () => unknown; method_1879: () => unknown; method_1873: () => number; method_1874: () => number; method_1882: () => unknown; }) => boolean) & typeof method_4571)(arg0.field_1965)) {
            return false;
        }
        if (arg0.field_1965.method_1890() === true) {
            if (arg0.field_1965.method_931() !== undefined) {
                if (arg0.field_1965.method_1875() === MapOverlayManager.field_1996 && field_5382) {
                    return false;
                } else if (arg0.field_1965.method_1875() === MapOverlayManager.field_1997 && field_5383) {
                    return false;
                } else if (arg0.field_1965.method_1875() === MapOverlayManager.field_1998 && field_5384) {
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

// 789 obf: bootstrap.gk.n
const method_4578 = (arg0: {
    // 789 obf: bootstrap._qec
    field_1966: boolean;
    // 789 obf: bootstrap._qbt
    field_1967: boolean;
    // 789 obf: bootstrap._qcb
    field_1968: number;
    // 789 obf: bootstrap._qdo
    field_1965: { method_1882: () => unknown };
}): void => {
    if (arg0.field_1966) {
        field_5375[field_5375.length] = arg0;
    }
};

// 789 obf: bootstrap.gk.Z
const method_4579 = (
    arg0: {
        // 789 obf: bootstrap._qdj
        field_1969: boolean;
        // 789 obf: bootstrap._qdl
        field_1970: boolean;
        // 789 obf: bootstrap._qcn
        field_1971: number;
        // 789 obf: bootstrap._qes
        field_1972: boolean;
        // 789 obf: bootstrap._pic
        field_1973: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap._qcb
        field_1968: number;
        // 789 obf: bootstrap._fuz
        field_1974: number;
        // 789 obf: bootstrap._fvb
        field_1975: number;
        // 789 obf: bootstrap._qbt
        field_1967: boolean;
        // 789 obf: bootstrap._qdq
        field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
        // 789 obf: bootstrap._qdo
        field_1965: {
            method_931: () => unknown;
            method_1883: () => unknown;
            method_1876: () => number;
            method_1877: () => number;
            method_1875: () => number;
            method_1878: () => unknown;
            method_1879: () => unknown;
            method_1873: () => number;
            method_1874: () => number;
            method_1882: () => unknown;
        };
        // 789 obf: bootstrap._qec
        field_1966: boolean;
        // 789 obf: bootstrap._qdg
        field_1921: { x: number | undefined; y: number; field_118: number | undefined; materialRgba: number }[] | undefined;
        // 789 obf: bootstrap._gfy
        field_704: WebGLBuffer | null;
        // 789 obf: bootstrap._gfz
        field_705: WebGLBuffer | null;
        // 789 obf: bootstrap._qdh
        field_1977: number[] | undefined;
        // 789 obf: bootstrap._qen
        field_1978: number;
        // 789 obf: bootstrap._qeu
        field_1979: { texture: { method_178: () => unknown } };
    },
    arg1: boolean
) => {
    if (arg0.field_1969 !== undefined) {
        if (!arg0.field_1970) {
            method_4566(arg0);
        }
        method_4567(arg0);
        return;
    }
    if (arg0.field_1971 !== undefined) {
        return;
    }
    if (arg0.field_1972 !== undefined) {
        method_4569(arg0);
        return;
    }
    let var1 = 0;
    if (arg0.field_1973 !== undefined && arg0.field_1973.method_856()) {
        if (arg0.field_1968 !== undefined) {
            method_4562(arg0.field_1974, 0, arg0.field_1975);
            let var2 = arg0.field_1973.method_824();
            let var3 = (var2 as { method_237: (arg0: unknown) => unknown }).method_237(arg0.field_1973.method_249());
            const var4 =
                field_5342.x - (var3 as { field_317: number }).field_317 / 2 + (var3 as { field_313: { left: number } }).field_313.left;
            const var5 =
                field_5342.y - (var3 as { field_318: number }).field_318 / 2 + (var3 as { field_313: { top: number } }).field_313.top;
            const var6 = var4 + ((var3 as { field_317: unknown }).field_317 as number);
            const var7 = var5 + ((var3 as { field_318: unknown }).field_318 as number);
            var1 = (var3 as { field_318: number }).field_318;
            field_5375[field_5375.length] = arg0;
            if (var6 < 0 || var7 < 0 || var4 > field_5349.w || var5 > field_5349.field_218) {
                arg0.field_1967 = false;
                return;
            }
            if (field_5343.x < var4 || field_5343.x > var6 || field_5343.y < var5 || field_5343.y > var7) {
                arg0.field_1967 = false;
            } else {
                arg0.field_1967 = true;
                if (arg0.field_1976 !== undefined && arg0.field_1976.method_856()) {
                    var2 = arg0.field_1976.method_824();
                    var3 = (var2 as { method_237: (arg0: unknown) => unknown }).method_237(arg0.field_1976.method_249());
                }
            }
            if (arg1) {
                let var8: number;
                if (field_5379 > field_5329 / 2) {
                    var8 = ((field_5329 - field_5379) * 2) / field_5329;
                } else {
                    var8 = (field_5379 * 2) / field_5329;
                }
                const var9 = field_5333 + (field_5334 - field_5333) * var8;
                const var10 = (field_5332 << 8) | (var9 & 255);
                for (let var11 = 0; var11 < field_5335; var11++) {
                    const var12 = field_5336 + (var11 / (field_5335 - 1)) * (field_5337 - field_5336);
                    const var13 = var1 * var12 * 0.5;
                    field_5322.field_928.method_1193(field_5342.x, field_5342.y, var13, field_5331, var10, false);
                }
            }
            field_5322.field_928.method_812(
                var4,
                var5,
                var6,
                var7,
                0xffffffff,
                (var3 as { field_319: unknown }).field_319,
                (var3 as { field_321: unknown }).field_321,
                (var3 as { field_320: unknown }).field_320,
                (var3 as { field_322: unknown }).field_322,
                (var2 as { method_195: () => unknown }).method_195(),
                false
            );
        }
    }
    if (arg0.field_1965 !== undefined && arg0.field_1965.method_931() !== undefined) {
        const var14: typeof arg0.field_1965 = arg0.field_1965;
        method_4562(arg0.field_1974 + var14.method_1876(), 0, arg0.field_1975 + var14.method_1877());
        let var15: unknown = undefined;
        if (var14.method_1875() === MapOverlayManager.field_1996) {
            var15 = field_5372;
        } else if (var14.method_1875() === MapOverlayManager.field_1997) {
            var15 = field_5373;
        } else if (var14.method_1875() === MapOverlayManager.field_1998) {
            var15 = field_5374;
        }

        if (var15 !== undefined) {
            var15 = (
                field_5318.field_1964.method_924 as ((arg0: typeof var15) => ReturnType<typeof field_5318.field_1964.method_924>) &
                    typeof field_5318.field_1964.method_924
            )(var15);
            if (var15 === null) {
                var15 = undefined;
            }
        }
        if (var15 === undefined) {
            return;
        }
        const var16 = (
            FontRenderer.method_829 as ((arg0: string, arg1: undefined, arg2: number, arg3: typeof var15, arg4: null) => number) &
                typeof FontRenderer.method_829
        )(var14.method_931() as string, undefined, 0, var15, null);
        const var17 = (
            FontRenderer.method_830 as ((arg0: string, arg1: undefined, arg2: typeof var15, arg3: null) => number) &
                typeof FontRenderer.method_830
        )(var14.method_931() as string, undefined, var15, null);
        if (var1 === 0) {
            field_5342.y += var16 / 2;
        } else {
            field_5342.y -= var1 / 2;
        }
        const var18 = field_5342.x - var17 / 2 - 5;
        const var19 = field_5342.y - var16 - 2;
        if (var14.method_1878() !== 0) {
            field_5322.field_928.method_1191(var18, var19, var17 + 10, var16 + 1, var14.method_1878(), false);
        }
        if (var14.method_1879() !== 0) {
            field_5322.field_928.method_1195(var18, var19, var17 + 10, var16 + 1, 1, var14.method_1879(), false);
        }
        let var20 = var14.method_1873();
        if (arg0.field_1967 && var14.method_1874() !== -1) {
            var20 = var14.method_1874();
        }
        (
            FontRenderer.method_825 as ((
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
                typeof FontRenderer.method_825
        )(
            var14.method_931() as string,
            field_5342.x,
            field_5342.y,
            var15,
            -1,
            -1,
            TextAlignment.field_579,
            TextAlignment.field_580,
            0,
            0,
            var20,
            255,
            null,
            null
        );
    }
    if (arg0.field_1965 !== undefined && arg0.field_1965.method_1883() !== undefined) {
        const var21: typeof arg0.field_1965 = arg0.field_1965;
        const var22 = var21.method_1883();
        field_5355.length = (var22 as { field_1921: { length: number } }).field_1921.length;
        for (let var23 = 0; var23 < field_5355.length; var23 += 2) {
            method_4562(
                (var22 as { field_1921: number[] }).field_1921[var23] + arg0.field_1974,
                0,
                (var22 as { field_1921: number[] }).field_1921[var23 + 1] + arg0.field_1975
            );
            field_5355[var23] = field_5342.x;
            field_5355[var23 + 1] = field_5342.y;
        }
        field_5322.field_928.method_1192(
            field_5355,
            (var22 as { field_1925: unknown }).field_1925,
            (var22 as { field_1922: unknown }).field_1922,
            false
        );
        for (let var24 = 0; var24 < field_5355.length - 2; var24 += 2) {
            field_5322.field_928.method_1197(
                field_5355[var24],
                field_5355[var24 + 1],
                field_5355[var24 + 2],
                field_5355[var24 + 3],
                1,
                (var22 as { field_1923: unknown[] }).field_1923[(var22 as { field_1924: number[] }).field_1924[var24 / 2]],
                false
            );
        }
        field_5322.field_928.method_1197(
            field_5355[field_5355.length - 2],
            field_5355[field_5355.length - 1],
            field_5355[0],
            field_5355[1],
            1,
            (var22 as { field_1923: unknown[] }).field_1923[(var22 as { field_1924: number[] }).field_1924[field_5355.length / 2 - 1]],
            false
        );
    }
};

// 789 obf: bootstrap.gk.q
const method_4580 = (): boolean => {
    const var1 = field_5359!.method_1902();
    if (var1 === undefined || var1 === null) {
        return false;
    }
    field_5356 = true;
    if (var1.length === 0) {
        return true;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        if (var3 !== undefined) {
            const var4 = (
                field_5359!.method_1903() as (
                    { method_1862: (arg0: unknown) => { x: number; field_118: number } } | { method_1863: (arg0: CoordGrid) => unknown }
                ) & {
                    method_1862: (arg0: unknown) => unknown;
                }
            ).method_1862(var3.field_121);
            if (var4 !== undefined) {
                (
                    field_5361.push as ((arg0: {
                        field_2000: number | undefined;
                        field_2005: { field_1974: number; field_1975: number; field_1968: number };
                    }) => number) &
                        typeof field_5361.push
                )({
                    field_2000: field_5360,
                    field_2005: {
                        field_1974: (var4 as typeof var4 & { x: number }).x * MapConstants.field_101,
                        field_1975: (var4 as typeof var4 & { field_118: number }).field_118 * MapConstants.field_101,
                        field_1968: var3.field_1980
                    }
                });
            }
        }
    }
    return true;
};

// 789 obf: bootstrap.gk.z
method_4558 = (arg0: number | undefined, arg1: number, arg2?: number, arg3?: number): void => {
    field_5363[arg0!] = field_5362.length;
    (field_5362[field_5362.length++] as
        | {
              // 789 obf: bootstrap._fsa
              field_1412: number;
              // 789 obf: bootstrap._qcm
              field_2006: number;
              // 789 obf: bootstrap._qcj
              field_2001: number[];
              // 789 obf: bootstrap._qch
              field_2002: {
                  field_1973: { method_135: () => unknown };
                  field_1969: unknown;
                  field_704: WebGLBuffer | null;
                  field_705: WebGLBuffer | null;
                  field_1972: { field_1979: { field_539: unknown } };
              }[][];
              // 789 obf: bootstrap._qbv
              field_2000: number | undefined;
              // 789 obf: bootstrap._qcd
              field_2007: number;
              // 789 obf: bootstrap._qcf
              field_2008: number;
              // 789 obf: bootstrap._qcl
              field_2009: boolean;
              // 789 obf: bootstrap._qbr
              field_1999: boolean;
          }
        | {
              field_2000: number | undefined;
              field_2007: number | undefined;
              field_2008: number | undefined;
              field_1412: number;
              field_2002: {
                  field_1973: { method_135: () => void };
                  field_1969: unknown;
                  field_704: WebGLBuffer | null;
                  field_705: WebGLBuffer | null;
                  field_1972: { field_1979: { field_539: { method_135: unknown }[] } };
              }[][];
              field_2001: {};
              field_2009: false;
              field_2006: number;
          }) = {
        field_2000: arg0,
        field_2007: arg2,
        field_2008: arg3,
        field_1412: arg1,
        field_2002: new Array<
            {
                field_1973: { method_135: () => void };
                field_1969: unknown;
                field_704: WebGLBuffer | null;
                field_705: WebGLBuffer | null;
                field_1972: { field_1979: { field_539: { method_135: unknown }[] } };
            }[]
        >(0),
        field_2001: {},
        field_2009: false,
        field_2006: 0
    };
};

// 789 obf: bootstrap.gk.aO
method_4559 = (arg0: number | undefined, arg1: number | null | undefined, arg2): void => {
    const var1 = field_5363[arg0!];
    let var2 = field_5362[var1].field_2001[arg1!];
    if (var2 === undefined) {
        var2 = field_5362[var1].field_2002.length;
        field_5362[var1].field_2001[arg1!] = var2;
        (field_5362[var1].field_2002[var2] as
            | {
                  field_1973: { method_135: () => unknown };
                  field_1969: unknown;
                  field_704: WebGLBuffer | null;
                  field_705: WebGLBuffer | null;
                  field_1972: { field_1979: { field_539: unknown } };
              }[]
            | {
                  field_2012: number | null | undefined;
                  field_1995: {
                      // 789 obf: bootstrap._qdg
                      field_1921: {
                          field_1478: number;
                          x: number | undefined;
                          field_118: number | undefined;
                          y: number;
                          materialRgba: number;
                      }[];
                      // 789 obf: bootstrap._qdh
                      field_1977: number[];
                      // 789 obf: bootstrap._qdj
                      field_1969: boolean;
                      // 789 obf: bootstrap._qdl
                      field_1970: boolean;
                      // 789 obf: bootstrap._qcb
                      field_1968: number;
                      // 789 obf: bootstrap._qdb
                      field_1989: unknown;
                      // 789 obf: bootstrap._qcs
                      field_1985: number;
                      // 789 obf: bootstrap._qcu
                      field_1986: number;
                      // 789 obf: bootstrap._qds
                      field_1990: unknown;
                      // 789 obf: bootstrap._qcw
                      field_1987: number | undefined;
                      // 789 obf: bootstrap._qcy
                      field_1988: number | undefined;
                      // 789 obf: bootstrap._qdu
                      field_1991: unknown;
                      // 789 obf: bootstrap._qdo
                      field_1965: {
                          method_1890: () => boolean;
                          method_931: () => unknown;
                          method_1875: () => number;
                          method_1883: () => unknown;
                          method_1876: () => number;
                          method_1877: () => number;
                          method_1878: () => unknown;
                          method_1879: () => unknown;
                          method_1873: () => number;
                          method_1874: () => number;
                          method_1882: () => unknown;
                      };
                      // 789 obf: bootstrap._qec
                      field_1966: boolean;
                      // 789 obf: bootstrap._qcn
                      field_1971: number;
                      // 789 obf: bootstrap._qes
                      field_1972: boolean;
                      // 789 obf: bootstrap._pic
                      field_1973: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
                      // 789 obf: bootstrap._fuz
                      field_1974: number;
                      // 789 obf: bootstrap._fvb
                      field_1975: number;
                      // 789 obf: bootstrap._qbt
                      field_1967: boolean;
                      // 789 obf: bootstrap._qdq
                      field_1976: { method_856: () => boolean; method_824: () => unknown; method_249: () => unknown };
                      // 789 obf: bootstrap._gfy
                      field_704: WebGLBuffer | null;
                      // 789 obf: bootstrap._gfz
                      field_705: WebGLBuffer | null;
                      // 789 obf: bootstrap._qen
                      field_1978: number;
                      // 789 obf: bootstrap._qeu
                      field_1979: { texture: { method_178: () => unknown } };
                  }[];
              }) = {
            field_2012: arg1,
            field_1995: new Array<{
                // 789 obf: bootstrap._qdg
                field_1921: { field_1478: number; x: number | undefined; field_118: number | undefined; y: number; materialRgba: number }[];
                // 789 obf: bootstrap._qdh
                field_1977: number[];
                // 789 obf: bootstrap._qdj
                field_1969: boolean;
                // 789 obf: bootstrap._qdl
                field_1970: boolean;
                // 789 obf: bootstrap._qcb
                field_1968: number;
                // 789 obf: bootstrap._qdb
                field_1989: unknown;
                // 789 obf: bootstrap._qcs
                field_1985: number;
                // 789 obf: bootstrap._qcu
                field_1986: number;
                // 789 obf: bootstrap._qds
                field_1990: unknown;
                // 789 obf: bootstrap._qcw
                field_1987: number | undefined;
                // 789 obf: bootstrap._qcy
                field_1988: number | undefined;
                // 789 obf: bootstrap._qdu
                field_1991: unknown;
                // 789 obf: bootstrap._qdo
                field_1965: {
                    method_1890: () => boolean;
                    method_931: () => unknown;
                    method_1875: () => number;
                    method_1883: () => unknown;
                    method_1876: () => number;
                    method_1877: () => number;
                    method_1878: () => unknown;
                    method_1879: () => unknown;
                    method_1873: () => number;
                    method_1874: () => number;
                    method_1882: () => unknown;
                };
                // 789 obf: bootstrap._qec
                field_1966: boolean;
                // 789 obf: bootstrap._qcn
                field_1971: number;
                // 789 obf: bootstrap._qes
                field_1972: boolean;
                // 789 obf: bootstrap._pic
                field_1973: class_73;
                // 789 obf: bootstrap._fuz
                field_1974: number;
                // 789 obf: bootstrap._fvb
                field_1975: number;
                // 789 obf: bootstrap._qbt
                field_1967: boolean;
                // 789 obf: bootstrap._qdq
                field_1976: class_73;
                // 789 obf: bootstrap._gfy
                field_704: WebGLBuffer | null;
                // 789 obf: bootstrap._gfz
                field_705: WebGLBuffer | null;
                // 789 obf: bootstrap._qen
                field_1978: number;
                // 789 obf: bootstrap._qeu
                field_1979: { texture: { method_178: () => unknown } };
            }>(0)
        };
    }
    if (arg1 === field_5324) {
        if ((field_5362[var1].field_2002[var2] as { field_1973: { method_135: () => unknown }; field_1969: unknown; field_704: WebGLBuffer | null; field_705: WebGLBuffer | null; field_1972: { field_1979: { field_539: unknown } }; }[] & { field_1995: { length: number } }).field_1995.length === 0) {
            (
                field_5362[var1].field_2002[var2] as {
                    field_1973: { method_135: () => unknown };
                    field_1969: unknown;
                    field_704: WebGLBuffer | null;
                    field_705: WebGLBuffer | null;
                    field_1972: { field_1979: { field_539: unknown } };
                }[] & {
                    field_1995: {
                        push: (arg0: {
                            field_1921: {
                                field_1478: number;
                                x: number | undefined;
                                field_118: number | undefined;
                                y: number;
                                materialRgba: number;
                            }[];
                            field_1977: number[];
                            field_1969: boolean;
                            field_1970: boolean;
                        }) => void;
                    };
                }
            ).field_1995.push({
                field_1921: new Array<{
                    field_1478: number;
                    x: number | undefined;
                    field_118: number | undefined;
                    y: number;
                    materialRgba: number;
                }>(0),
                field_1977: new Array<number>(0),
                field_1969: true,
                field_1970: false
            });
        }
        const var3 = (
            field_5362[var1].field_2002[var2] as {
                field_1973: { method_135: () => unknown };
                field_1969: unknown;
                field_704: WebGLBuffer | null;
                field_705: WebGLBuffer | null;
                field_1972: { field_1979: { field_539: unknown } };
            }[] & { field_1995: unknown[] }
        ).field_1995[0];
        (method_4565 as ((arg0: typeof var3, arg1: typeof arg2) => void) & typeof method_4565)(var3, arg2);
    } else {
        (
            field_5362[var1].field_2002[var2] as {
                field_1973: { method_135: () => unknown };
                field_1969: unknown;
                field_704: WebGLBuffer | null;
                field_705: WebGLBuffer | null;
                field_1972: { field_1979: { field_539: unknown } };
            }[] & {
                field_1995: {
                    push: (arg0: {
                        // 789 obf: bootstrap._qdm
                        field_1935: undefined;
                        // 789 obf: bootstrap._qdg
                        field_1921: {
                            field_1478: number;
                            x: number | undefined;
                            field_118: number | undefined;
                            y: number;
                            materialRgba: number;
                        }[];
                        // 789 obf: bootstrap._qdh
                        field_1977: number[];
                        // 789 obf: bootstrap._qdj
                        field_1969: boolean;
                        // 789 obf: bootstrap._qdl
                        field_1970: boolean;
                        // 789 obf: bootstrap._qcb
                        field_1968: number;
                        // 789 obf: bootstrap._qda
                        field_1984: number;
                        // 789 obf: bootstrap._qcs
                        field_1985: number;
                        // 789 obf: bootstrap._qcu
                        field_1986: number;
                        // 789 obf: bootstrap._qcw
                        field_1987: number | undefined;
                        // 789 obf: bootstrap._qcy
                        field_1988: number | undefined;
                        // 789 obf: bootstrap._qdb
                        field_1989: unknown;
                        // 789 obf: bootstrap._qds
                        field_1990: unknown;
                        // 789 obf: bootstrap._qdu
                        field_1991: unknown;
                        // 789 obf: bootstrap._qdo
                        field_1965: {
                            method_1890: () => boolean;
                            method_931: () => unknown;
                            method_1875: () => number;
                            method_1883: () => unknown;
                            method_1876: () => number;
                            method_1877: () => number;
                            method_1878: () => unknown;
                            method_1879: () => unknown;
                            method_1873: () => number;
                            method_1874: () => number;
                            method_1882: () => unknown;
                        };
                        // 789 obf: bootstrap._qec
                        field_1966: boolean;
                        // 789 obf: bootstrap._qcn
                        field_1971: number;
                        // 789 obf: bootstrap._qes
                        field_1972: boolean;
                        // 789 obf: bootstrap._pic
                        field_1973: class_73;
                        // 789 obf: bootstrap._fuz
                        field_1974: number;
                        // 789 obf: bootstrap._fvb
                        field_1975: number;
                        // 789 obf: bootstrap._qbt
                        field_1967: boolean;
                        // 789 obf: bootstrap._qdq
                        field_1976: class_73;
                        // 789 obf: bootstrap._gfy
                        field_704: WebGLBuffer | null;
                        // 789 obf: bootstrap._gfz
                        field_705: WebGLBuffer | null;
                        // 789 obf: bootstrap._qen
                        field_1978: number;
                        // 789 obf: bootstrap._qeu
                        field_1979: { texture: { method_178: () => unknown } };
                    }) => void;
                };
            }
        ).field_1995.push(arg2);
        if (arg1 === field_5325 && --field_5362[var1].field_2006 === 0) {
            (
                method_4568 as ((
                    arg0: {
                        field_1973: { method_135: () => unknown };
                        field_1969: unknown;
                        field_704: WebGLBuffer | null;
                        field_705: WebGLBuffer | null;
                        field_1972: { field_1979: { field_539: unknown } };
                    }[]
                ) => void) &
                    typeof method_4568
            )(field_5362[var1].field_2002[var2]);
        }
    }
    if (field_5370[arg1!] === undefined) {
        method_4560(arg1, 0);
    }
    if (arg2.field_1935 !== undefined) {
        field_5381.push(arg2.field_1935);
        arg2.field_1935 = undefined;
    }
};

// 789 obf: bootstrap.gk.j
method_4560 = (arg0: number | null | undefined, arg1: number): void => {
    field_5370[arg0!] = field_5369.length;
    field_5369.push({
        type: arg0,
        priority: arg1
    });
    field_5371 = true;
};

// 789 obf: bootstrap.gk.t
method_4561 = (arg0) => {
    if (arg0.field_1968 !== undefined) {
        const var1 = field_5320.method_1493(Js5ConfigGroup_.field_506.field_480, arg0.field_1968);
        if (var1 === null) {
            return null;
        }
        if (!(var1 as typeof var1 & { method_1881: () => unknown }).method_1881()) {
            return undefined;
        }
        (arg0.field_1965 as
            | {
                  method_1890: () => boolean;
                  method_931: () => unknown;
                  method_1875: () => number;
                  method_1883: () => unknown;
                  method_1876: () => number;
                  method_1877: () => number;
                  method_1878: () => unknown;
                  method_1879: () => unknown;
                  method_1873: () => number;
                  method_1874: () => number;
                  method_1882: () => unknown;
              }
            | {
                  method_1881: () => unknown;
                  method_1871: () => unknown;
                  method_1872: () => unknown;
                  method_1870: () => unknown;
                  method_1882: () => unknown;
                  method_1890: () => boolean;
                  method_931: () => unknown;
                  method_1875: () => number;
                  method_1883: () => unknown;
                  method_1876: () => number;
                  method_1877: () => number;
                  method_1878: () => unknown;
                  method_1879: () => unknown;
                  method_1873: () => number;
                  method_1874: () => number;
              }
            | { method_1871: () => number; method_1897: () => unknown }) = var1;
        if (var1.method_1871() !== -1) {
            arg0.field_1973 = RGBAImage.method_256(var1.method_1871() as number) as {
                method_856: () => unknown;
                method_824: () => unknown;
                method_249: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_1872: () => number }).method_1872() !== -1) {
            arg0.field_1976 = (
                RGBAImage.method_256 as ((arg0: unknown) => ReturnType<typeof RGBAImage.method_256>) & typeof RGBAImage.method_256
            )((var1 as typeof var1 & { method_1872: () => number }).method_1872()) as {
                method_856: () => boolean;
                method_824: () => unknown;
                method_249: () => unknown;
            };
        }
        if ((var1 as typeof var1 & { method_1870: () => unknown }).method_1870()) {
            const var2 = new CoordGrid(0, arg0.field_1974 / MapConstants.field_101, arg0.field_1975 / MapConstants.field_101);
            arg0.field_1935 = {
                field_1992: arg0.field_1968,
                field_1993: var2.pack()
            };
        }
        field_5368[(var1 as typeof var1 & { method_1882: number }).method_1882] = true;
        return (var1 as typeof var1 & { method_1882: () => unknown }).method_1882();
    } else if (arg0.field_1971 !== undefined) {
        const var3 = field_5320.method_1493(Js5ConfigGroup_.field_504.field_480, arg0.field_1971);
        if (var3 === null) {
            return null;
        }
        const var4 = var3.method_1871();
        if (var4 === undefined || var4 === -1) {
            console.log('MapOverlayManager.loadMapElement - Cannot load MSI type element, invalid sprite ID');
            return undefined;
        }
        if (arg0.field_1994 !== undefined) {
            if (!(var3 as typeof var3 & { method_1897: () => unknown }).method_1897() || (arg0.field_1994.width === 1 && arg0.field_1994.length === 1)) {
                arg0.field_1994 = undefined;
            }
        }
        if (arg0.field_1973 === undefined) {
            arg0.field_1973 = RGBAImage.method_256(var4 as number) as {
                method_856: () => unknown;
                method_824: () => unknown;
                method_249: () => unknown;
            };
        }
        if (!arg0.field_1973.method_856()) {
            return null;
        }
        return field_5325;
    } else {
        throw new Error('1163 ');
    }
};

// 789 obf: bootstrap.gk.v
const method_4581 = (arg0: number) => {
    const var1 = (arg0 >> 8) & 255;
    const var2 = arg0 & 255;
    const var3 = field_5363[arg0];
    const var4 = field_5362[var3].field_2001[field_5324];
    const var5 = (
        field_5362[var3].field_2002[var4] as {
            field_1973: { method_135: () => unknown };
            field_1969: unknown;
            field_704: WebGLBuffer | null;
            field_705: WebGLBuffer | null;
            field_1972: { field_1979: { field_539: unknown } };
        }[] & { field_1995: unknown }
    ).field_1995;
    const var6 = field_5359!.method_1899(var1, var2);
    if (var6 === undefined) {
        return;
    }
    for (let var7 = 0; var7 < (var5 as { length: number }).length; var7++) {
        const var8 = (var5 as unknown[])[var7];
        let var9 = field_5359!
            .method_1438()
            .method_1439(
                (var8 as { field_1989: unknown }).field_1989,
                (var8 as { field_1985: number }).field_1985,
                (var8 as { field_1986: number }).field_1986,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_1990: unknown }).field_1990 = (var8 as { field_1989: unknown }).field_1989;
        var9 = field_5359!
            .method_1438()
            .method_1439(
                (var8 as { field_1989: unknown }).field_1989,
                (var8 as { field_1987: number }).field_1987,
                (var8 as { field_1988: number }).field_1988,
                false,
                false
            );
        if (var9 === -1) {
            return;
        }
        (var8 as { field_1991: unknown }).field_1991 = (var8 as { field_1989: unknown }).field_1989;
    }
};

// 789 obf: bootstrap.gk.aq
method_4562 = (arg0: number, arg1: number, arg2: number): void => {
    field_5346[0] = field_5351[0] * arg0 + field_5351[4] * arg1 + field_5351[8] * arg2 + field_5351[12];
    field_5346[1] = field_5351[1] * arg0 + field_5351[5] * arg1 + field_5351[9] * arg2 + field_5351[13];
    field_5346[3] = field_5351[3] * arg0 + field_5351[7] * arg1 + field_5351[11] * arg2 + field_5351[15];
    field_5342.x = field_5349.x + ((field_5346[0] / field_5346[3] + 1) * field_5349.w) / 2;
    field_5342.y = field_5349.y + ((-field_5346[1] / field_5346[3] + 1) * field_5349.field_218) / 2;
};

// 789 obf: bootstrap.gk.f
const method_4582 = MapOverlayManager.method_1926;

// 789 obf: bootstrap.gk.ax
const method_4583 = (
    arg0: {
        // 789 obf: bootstrap.priority
        priority: number;
    },
    arg1: {
        // 789 obf: bootstrap.priority
        priority: number;
    }
): number => {
    return arg0.priority - arg1.priority;
};

// 789 obf: bootstrap.gk.u
method_4563 = (): void => {
    field_5369.sort(method_4583);
    for (let var1 = 0; var1 < field_5369.length; var1++) {
        field_5370[field_5369[var1].type!] = var1;
    }
};

// 789 obf: bootstrap.gk.b
method_4564 = (): void => {
    const var1 = field_5343.x - field_5349.x;
    const var2 = field_5343.y - field_5349.y;
    for (let var3 = 0; var3 < field_5375.length; var3++) {
        const var4 = field_5375[var3];
        if (var4.field_1967) {
            if (!var4.field_1966) {
                var4.field_1966 = true;
                field_5318.field_1707.method_1898(ClientTriggerType.field_1884, var4.field_1968, var4.field_1965.method_1882(), var1, var2);
            }
            if (var4.field_1966) {
                field_5318.field_1707.method_1898(ClientTriggerType.field_1886, var4.field_1968, var4.field_1965.method_1882(), var1, var2);
            }
        } else if (var4.field_1966) {
            var4.field_1966 = false;
            field_5318.field_1707.method_1898(ClientTriggerType.field_1885, var4.field_1965, var4.field_1965.method_1882(), var1, var2);
        }
    }
};

// 789 obf: bootstrap.gk.aU
method_4565 = (arg0, arg1): void => {
    let var1: number | undefined;
    let var2: number | undefined;
    for (let var3 = 0; var3 < arg0.field_1921.length; var3++) {
        if (arg1.field_1984 !== arg0.field_1921[var3].field_1478) {
            continue;
        }
        const var4 = arg0.field_1921[var3].x;
        const var5 = arg0.field_1921[var3].field_118;
        if (var1 === undefined) {
            if (arg1.field_1985 === var4 && arg1.field_1986 === var5) {
                var1 = var3;
            }
        }
        if (var2 === undefined) {
            if (arg1.field_1987 === var4 && arg1.field_1988 === var5 && var1 !== var3) {
                var2 = var3;
            }
        } else {
            break;
        }
    }
    if (var1 === undefined) {
        var1 = arg0.field_1921.length;
        (
            arg0.field_1921.push as ((arg0: { x: number; y: number; field_118: number; materialRgba: number }) => number) &
                typeof arg0.field_1921.push
        )({
            x: arg1.field_1985,
            y: 0,
            field_118: arg1.field_1986,
            materialRgba: arg1.field_1984
        });
    }
    if (var2 === undefined) {
        var2 = arg0.field_1921.length;
        (
            arg0.field_1921.push as ((arg0: {
                x: number | undefined;
                y: number;
                field_118: number | undefined;
                materialRgba: number;
            }) => number) &
                typeof arg0.field_1921.push
        )({
            x: arg1.field_1987,
            y: 0,
            field_118: arg1.field_1988,
            materialRgba: arg1.field_1984
        });
    }
    arg0.field_1977.push(var1);
    arg0.field_1977.push(var2);
};

// 789 obf: bootstrap.gk.A
method_4566 = (arg0) => {
    arg0.field_1970 = true;
    if (arg0.field_1921!.length === 0) {
        return;
    }
    arg0.field_704 = field_5322.gl.createBuffer();
    let var1: ArrayBuffer | undefined = new ArrayBuffer(field_5338 * arg0.field_1921!.length);
    let var2: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(var1);
    let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(var1);
    arg0.field_705 = field_5322.gl.createBuffer();
    let var4: ArrayBuffer | undefined = new ArrayBuffer(arg0.field_1977!.length * 2);
    let var5: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(var4);
    let var6 = 0;
    for (let var7 = 0; var7 < arg0.field_1921!.length; var7++) {
        const var8 = arg0.field_1921![var7];
        var3[var6++] = var8.x!;
        var3[var6++] = var8.y;
        var3[var6++] = var8.field_118!;
        var2[var6 * 4] = (var8.materialRgba >> 24) & 255;
        var2[var6 * 4 + 1] = (var8.materialRgba >> 16) & 255;
        var2[var6 * 4 + 2] = (var8.materialRgba >> 8) & 255;
        var2[var6 * 4 + 3] = var8.materialRgba & 255;
        var6++;
    }
    field_5322.gl.bindBuffer(field_5322.gl.ARRAY_BUFFER, arg0.field_704);
    field_5322.gl.bufferData(field_5322.gl.ARRAY_BUFFER, var1, field_5322.gl.STATIC_DRAW);
    arg0.field_1978 = 0;
    for (let var9 = 0; var9 < arg0.field_1977!.length; var9++) {
        var5[arg0.field_1978++] = arg0.field_1977![var9];
    }
    field_5322.gl.bindBuffer(field_5322.gl.ELEMENT_ARRAY_BUFFER, arg0.field_705);
    field_5322.gl.bufferData(field_5322.gl.ELEMENT_ARRAY_BUFFER, var4, field_5322.gl.STATIC_DRAW);
    var1 = undefined;
    var2 = undefined;
    var3 = undefined;
    var4 = undefined;
    var5 = undefined;
    arg0.field_1921 = undefined;
    arg0.field_1977 = undefined;
};

// 789 obf: bootstrap.gk.W
method_4567 = (arg0): void => {
    field_5322.field_928.method_870();
    const var1 = ShaderManager.getShader(ShaderType.field_679.id, new EffectList([EffectType.field_610]));
    ShaderManager.method_507(var1, true);
    field_5322.gl.lineWidth(1);
    field_5322.gl.bindBuffer(field_5322.gl.ARRAY_BUFFER, arg0.field_704);
    field_5322.gl.bindBuffer(field_5322.gl.ELEMENT_ARRAY_BUFFER, arg0.field_705);
    field_5322.gl.uniformMatrix4fv(var1.method_488(ShaderElement.field_340.id)!, false, field_5351);
    field_5322.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_459.id), 3, field_5322.gl.FLOAT, false, field_5338, 0);
    field_5322.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_461.id), 4, field_5322.gl.UNSIGNED_BYTE, false, field_5338, 12);
    field_5322.gl.drawElements(field_5322.gl.LINES, arg0.field_1978, field_5322.gl.UNSIGNED_SHORT, 0);
    field_5322.method_865();
    field_5322.method_511();
};

// 789 obf: bootstrap.gk.ag
method_4568 = (arg0) => {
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
              // 789 obf: bootstrap._bse
              field_539: {
                  field_318: number;
                  field_317: number;
                  field_320: number;
                  field_319: number;
                  field_322: number;
                  field_321: number;
                  field_855: unknown;
              }[];
              // 789 obf: bootstrap._qde
              field_1995: unknown[] | undefined;
          }
        | undefined;

    if (arg0.field_1995.length === 0) {
        return;
    }
    const var10 = {
        field_2013: new Array<{
            texture: unknown;
            field_539: {
                field_318: number;
                field_317: number;
                field_320: number;
                field_319: number;
                field_322: number;
                field_321: number;
                field_855: unknown;
            }[];
            field_1995: unknown[];
        }>(0),
        field_2014: new Array<WebGLBuffer | null>(0),
        field_2015: new Array<unknown>(0),
        field_1977: new Array<number>(0)
    };
    for (let var11 = 0; var11 < arg0.field_1995.length; var11++) {
        const var12:
            | {
                  // 789 obf: bootstrap._pic
                  field_1973: {
                      method_249: () => number;
                      method_824: () => SpriteAtlasManager;
                      method_135: () => void;
                  };
                  // 789 obf: bootstrap._qco
                  field_2003: number;
                  // 789 obf: bootstrap._fuz
                  field_1974: number;
                  // 789 obf: bootstrap._fvb
                  field_1975: number;
                  // 789 obf: bootstrap._qcp
                  field_2004: unknown;
              }
            | { field_1972: boolean; field_1979: unknown; field_704: WebGLBuffer | null; field_1978: number } = arg0.field_1995[var11];
        const var13 = (var12 as typeof var12 & { field_1973: { method_249: () => number } }).field_1973.method_249();
        const var14 = (var12 as typeof var12 & { field_1973: { method_824: () => SpriteAtlasManager } }).field_1973.method_824();
        const var15 = var14.method_195();

        for (let var16 = 0; var16 < var10.field_2013.length; var16++) {
            if (var10.field_2013[var16].texture === var15) {
                var9 = var10.field_2013[var16];
            }
        }
        if (var9 === undefined) {
            (
                var10.field_2013.push as ((arg0: { texture: unknown; field_539: {}; field_1995: unknown[] }) => number) &
                    typeof var10.field_2013.push
            )({
                texture: var15,
                field_539: {},
                field_1995: new Array<unknown>(0)
            });
            var9 = var10.field_2013[var10.field_2013.length - 1];
        }
        if (var9.field_539[var13] === undefined) {
            const var17 = var14.method_237(var13);
            (var9.field_539[var13] as
                | {
                      field_318: number;
                      field_317: number;
                      field_320: number;
                      field_319: number;
                      field_322: number;
                      field_321: number;
                      field_855: unknown;
                  }
                | {
                      field_855: {
                          method_249: () => number;
                          method_824: () => SpriteAtlasManager;
                          method_135: () => void;
                      };
                      field_319: number;
                      field_321: number;
                      field_320: number;
                      field_322: number;
                      field_317: unknown;
                      field_318: unknown;
                  }) = {
                field_855: (
                    var12 as typeof var12 & {
                        field_1973:
                            | unknown
                            | {
                                  method_249: () => number;
                                  method_824: () => SpriteAtlasManager;
                                  method_135: () => void;
                              };
                    }
                ).field_1973,
                field_319: var17.field_319 * field_5322.field_928.field_1299,
                field_321: var17.field_321 * field_5322.field_928.field_1299,
                field_320: var17.field_320 * field_5322.field_928.field_1299,
                field_322: var17.field_322 * field_5322.field_928.field_1299,
                field_317: var17.field_317,
                field_318: var17.field_318
            };
        } else {
            (var12 as typeof var12 & { field_1973: { method_135: () => void } }).field_1973.method_135();
        }
        var9.field_1995!.push(var12);
    }
    for (let var18 = 0; var18 < var10.field_2013.length; var18++) {
        var9 = var10.field_2013[var18];
        const var19 = new ArrayBuffer(field_5339 * var9.field_1995!.length * 4);
        const var20 = new Uint16Array(var19);
        const var21 = new Float32Array(var19);
        const var22 = 5;
        let var23 = 0;
        for (let var24 = 0; var24 < var9.field_1995!.length; var24++) {
            const var25:
                | {
                      // 789 obf: bootstrap._pic
                      field_1973: {
                          method_249: () => number;
                          method_824: () => SpriteAtlasManager;
                          method_135: () => void;
                      };
                      // 789 obf: bootstrap._qco
                      field_2003: number;
                      // 789 obf: bootstrap._fuz
                      field_1974: number;
                      // 789 obf: bootstrap._fvb
                      field_1975: number;
                      // 789 obf: bootstrap._qcp
                      field_2004: unknown;
                  }
                | { field_1972: boolean; field_1979: unknown; field_704: WebGLBuffer | null; field_1978: number } = var9.field_1995![
                var24
            ] as {
                // 789 obf: bootstrap._pic
                field_1973: {
                    method_249: () => number;
                    method_824: () => SpriteAtlasManager;
                    method_135: () => void;
                };
                // 789 obf: bootstrap._qco
                field_2003: number;
                // 789 obf: bootstrap._fuz
                field_1974: number;
                // 789 obf: bootstrap._fvb
                field_1975: number;
                // 789 obf: bootstrap._qcp
                field_2004: unknown;
            };
            const var26 = var25.field_1973.method_249();
            const var27 = (var25.field_2003 & 1) === 1 ? var9.field_539[var26].field_318 : var9.field_539[var26].field_317;
            const var28 = (var25.field_2003 & 1) === 1 ? var9.field_539[var26].field_317 : var9.field_539[var26].field_318;
            const var29 = var25.field_1974;
            const var30 = var25.field_1975 + MapConstants.field_101 * 2;
            const var31 = var30 - (MapConstants.field_101 * var28) / 5;
            const var32 = var29 + (MapConstants.field_101 * var27) / 5;
            const var33 = var25.field_2004 ? var9.field_539[var26].field_320 : var9.field_539[var26].field_319;
            const var34 = var25.field_2004 ? var9.field_539[var26].field_319 : var9.field_539[var26].field_320;

            if (var25.field_2003 === 0) {
                var1 = var7 = var33;
                var2 = var4 = var9.field_539[var26].field_322;
                var3 = var5 = var34;
                var8 = var6 = var9.field_539[var26].field_321;
            } else if (var25.field_2003 === 1) {
                var1 = var3 = var33;
                var4 = var6 = var9.field_539[var26].field_322;
                var7 = var5 = var34;
                var8 = var2 = var9.field_539[var26].field_321;
            } else if (var25.field_2003 === 2) {
                var3 = var5 = var33;
                var8 = var6 = var9.field_539[var26].field_322;
                var1 = var7 = var34;
                var2 = var4 = var9.field_539[var26].field_321;
            } else {
                var5 = var7 = var33;
                var8 = var2 = var9.field_539[var26].field_322;
                var1 = var3 = var34;
                var4 = var6 = var9.field_539[var26].field_321;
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
        const var35 = field_5322.gl.createBuffer();
        field_5322.gl.bindBuffer(field_5322.gl.ARRAY_BUFFER, var35);
        field_5322.gl.bufferData(field_5322.gl.ARRAY_BUFFER, var19, field_5322.gl.STATIC_DRAW);
        let var36 = var9.field_1995!.length * 6;
        if (var36 > field_5340) {
            if (field_5341 !== undefined) {
                field_5322.gl.deleteBuffer(field_5341);
            }
            const var37 = new ArrayBuffer(var36 * 2);
            const var38 = new Uint16Array(var37);
            var36 = 0;
            for (let var39 = 0; var39 < var9.field_1995!.length; var39++) {
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 2;
                var38[var36++] = var39 * 4 + 1;
                var38[var36++] = var39 * 4 + 0;
                var38[var36++] = var39 * 4 + 3;
                var38[var36++] = var39 * 4 + 2;
            }
            field_5340 = var36;
            field_5341 = field_5322.gl.createBuffer();
            field_5322.gl.bindBuffer(field_5322.gl.ELEMENT_ARRAY_BUFFER, field_5341);
            field_5322.gl.bufferData(field_5322.gl.ELEMENT_ARRAY_BUFFER, var37, field_5322.gl.STATIC_DRAW);
        }
        var10.field_1977.push(var36);
        var10.field_2014.push(var35);
        var9.field_1995 = undefined;
    }
    arg0.field_1995.length = 0;
    for (let var40 = 0; var40 < var10.field_2013.length; var40++) {
        arg0.field_1995.push({
            field_1972: true,
            field_1979: var10.field_2013[var40],
            field_704: var10.field_2014[var40],
            field_1978: var10.field_1977[var40]
        });
    }
};

// 789 obf: bootstrap.gk.aN
method_4569 = (arg0): void => {
    field_5322.field_928.method_870();
    field_5322.setBlendState(true);
    const var1 = ShaderManager.getShader(ShaderType.field_680.id, new EffectList([EffectType.field_597]));
    ShaderManager.method_507(var1, true);
    field_5322.gl.bindBuffer(field_5322.gl.ARRAY_BUFFER, arg0.field_704);
    field_5322.gl.bindBuffer(field_5322.gl.ELEMENT_ARRAY_BUFFER, field_5341!);
    const var2 = field_5322.bindTexture(TextureUnits.field_246, arg0.field_1979.texture.method_178(), field_5322.gl.TEXTURE_2D);
    field_5322.gl.uniform1i(var1.method_488(ShaderElement.field_357.id)!, var2);
    field_5322.gl.uniformMatrix4fv(var1.method_488(ShaderElement.field_340.id)!, false, field_5351);
    field_5322.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_459.id), 3, field_5322.gl.FLOAT, false, field_5339, 0);
    field_5322.gl.vertexAttribPointer(var1.method_490(ShaderElement.field_466.id), 2, field_5322.gl.SHORT, false, field_5339, 12);
    field_5322.gl.drawElements(field_5322.gl.TRIANGLES, arg0.field_1978, field_5322.gl.UNSIGNED_SHORT, 0);
    field_5322.method_865();
    field_5322.method_511();
};

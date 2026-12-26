import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { SoundInstance } from '../../../audio/SoundInstance';
import type { CoordFine } from '../../shared/movement/CoordFine';
import type { ClientOptions } from '../clientoptions/ClientOptions';
import type { SoundBounds } from './SoundBounds';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { SoundManager } from '../../../audio/SoundManager';
import { MapConstants } from '../../../constants/MapConstants';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { LRUCache } from '../../../datastructure/LRUCache';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AudioChannelSettings } from '../../../hal/audio/AudioChannelSettings';
import { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../config/Js5Archive';
import { BussType } from './BussType';
import { SoundShape } from './SoundShape';
import { SoundType } from './SoundType';
import { SubBussType } from './SubBussType';

// 854 obf: bootstrap.bld.Z

// 854 obf: bootstrap.bld.Z

// 854 obf: bootstrap.bld.c

// 854 obf: bootstrap.bld.c

// 854 obf: bootstrap.bld.Z
let method_4598: {
    // 854 obf: bootstrap.bld.Z.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 854 obf: bootstrap.bld.Z._kor
        field_1474: unknown;
        // 854 obf: bootstrap.bld.Z._koy
        field_1469: number;
        // 854 obf: bootstrap.bld.Z._kpa
        field_1471: number;
        // 854 obf: bootstrap.bld.Z._kpb
        field_1470: number;
        // 854 obf: bootstrap.bld.Z.level
        level: number;
        // 854 obf: bootstrap.bld.Z.width
        width: number;
        // 854 obf: bootstrap.bld.Z.length
        length: number;
        // 854 obf: bootstrap.bld.Z._kb
        field_1377: number;
        // 854 obf: bootstrap.bld.Z.maxDistance
        maxDistance: number;
        // 854 obf: bootstrap.bld.Z._kpd
        field_1127: boolean;
        // 854 obf: bootstrap.bld.Z._kpf
        field_1473: unknown[];
        // 854 obf: bootstrap.bld.Z._kph
        field_1479: boolean;
    };

    // 854 obf: bootstrap.bld.Z.<init>
    (
        this: {
            // 854 obf: bootstrap.bld.Z._kor
            field_1474: unknown;
            // 854 obf: bootstrap.bld.Z._koy
            field_1469: number;
            // 854 obf: bootstrap.bld.Z._kpa
            field_1471: number;
            // 854 obf: bootstrap.bld.Z._kpb
            field_1470: number;
            // 854 obf: bootstrap.bld.Z.level
            level: number;
            // 854 obf: bootstrap.bld.Z.width
            width: number;
            // 854 obf: bootstrap.bld.Z.length
            length: number;
            // 854 obf: bootstrap.bld.Z._kb
            field_1377: number;
            // 854 obf: bootstrap.bld.Z.maxDistance
            maxDistance: number;
            // 854 obf: bootstrap.bld.Z._kpd
            field_1127: boolean;
            // 854 obf: bootstrap.bld.Z._kpf
            field_1473: unknown[];
            // 854 obf: bootstrap.bld.Z._kph
            field_1479: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 854 mapped synthetic member
    prototype: object;
};
// 854 obf: bootstrap.bld.g
let method_4599: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._uuu
        field_1122: unknown;

        // 854 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 854 obf: bootstrap._koy
        field_1469: number;
        // 854 obf: bootstrap._kpb
        field_1470: number;
        // 854 obf: bootstrap._kpa
        field_1471: unknown;
        // 854 obf: bootstrap._kb
        field_1377: number;
        // 854 obf: bootstrap.maxDistance
        maxDistance: number;
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.length
        length: number;

        // 854 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 854 obf: bootstrap._kag
        method_1087: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 854 obf: bootstrap._jyz
        field_1448: number;
        // 854 obf: bootstrap._kpo
        field_1472: Float32Array;
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._uuv
        field_1123: boolean;
        // 854 obf: bootstrap._uux
        field_1124: number;
        // 854 obf: bootstrap._uuz
        field_1125: number;

        // 854 obf: bootstrap._jzu
        method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 854 obf: bootstrap._uvb
        field_1126: unknown;
        // 854 obf: bootstrap._kpf
        field_1473: number[];
    }
) => void;
// 854 obf: bootstrap.bld.a
let method_4600: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._kor
        field_1474: { method_1035: () => { type: number } };
        // 854 obf: bootstrap._uuu
        field_1122: unknown;

        // 854 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 854 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 854 obf: bootstrap._kag
        method_1087: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 854 obf: bootstrap._kb
        field_1377: unknown;
        // 854 obf: bootstrap.maxDistance
        maxDistance: number;
        // 854 obf: bootstrap._jyz
        field_1448: number;
        // 854 obf: bootstrap._kpp
        field_1475: Float32Array;
        // 854 obf: bootstrap._kpr
        field_1476: Float32Array;
        // 854 obf: bootstrap._kpt
        field_1477: Float32Array;
        // 854 obf: bootstrap._kpv
        field_1478: Float32Array;
        // 854 obf: bootstrap.level
        level: unknown;
        // 854 obf: bootstrap._uuv
        field_1123: boolean;
        // 854 obf: bootstrap._uux
        field_1124: number;
        // 854 obf: bootstrap._uuz
        field_1125: number;

        // 854 obf: bootstrap._jzu
        method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 854 obf: bootstrap._uvb
        field_1126: unknown;
        // 854 obf: bootstrap._kph
        field_1479: boolean;

        // 854 obf: bootstrap._jzt
        method_1088: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 854 obf: bootstrap._kpf
        field_1473: number[];
    }
) => void;
// 854 obf: bootstrap.bld.Y
let method_4601: (
    arg0:
        | {
              // 854 obf: bootstrap._qia
              method_1038: (arg0: {
                  method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1412: (
                      arg0: unknown,
                      arg1: {
                          field_1467: unknown;
                          method_1050: (arg0: unknown, arg1: unknown) => unknown;
                          method_1038: unknown;
                          method_1035: () => unknown;
                          method_1027: () => unknown;
                          method_1051: () => unknown;
                          start: () => unknown;
                          method_1025: () => unknown;
                          method_1043: () => unknown;
                          method_1045: () => unknown;
                          method_1052: () => unknown;
                          method_1053: () => unknown;
                          method_1047: () => unknown;
                          method_1046: () => unknown;
                          method_1041: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1413: (arg0: unknown) => undefined;
                  method_1414: (arg0: unknown) => undefined;
                  method_1415: (arg0: unknown) => undefined;
                  method_1416: () => void;
                  method_1417: (arg0: boolean) => void;
                  method_1418: () => void;
                  method_1419: () => void;
                  method_1420: () => void;
                  method_1421: () => void;
                  method_1422: () => void;
                  method_1423: () => void;
                  method_1424: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1425: (arg0: unknown, arg1: number) => void;
                  method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1395: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1239: (arg0: unknown) => unknown;
                          method_1238: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1427: (arg0: number, arg1?: boolean) => void;
                  method_1428: (arg0?: SoundInstance) => undefined;
                  method_1429: (arg0?: {
                      method_1035: () => unknown;
                      method_828: () => unknown;
                      field_1467: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1430: (arg0: number) => void;
                  method_1431: (arg0: boolean) => void;
                  method_1432: (arg0: boolean) => undefined;
                  method_1433: (arg0?: number[]) => undefined;
                  method_1434: (arg0: number) => undefined;
                  method_1435: (
                      arg0: number,
                      arg1: boolean,
                      arg2: number,
                      arg3: boolean,
                      arg4: number,
                      arg5: number,
                      arg6: number,
                      arg7: number,
                      arg8: number
                  ) => undefined;
                  method_1436: (arg0: number, arg1: number) => undefined;
                  method_1437: (arg0: number, arg1?: number) => undefined;
                  method_1438: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5: unknown,
                      arg6: number,
                      arg7: SoundBounds,
                      arg8: number[],
                      arg9: number,
                      arg10?: number
                  ) => undefined;
                  method_1439: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: SoundBounds,
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number,
                      arg10?: number
                  ) => undefined;
                  method_1440: (arg0: unknown) => undefined;
                  method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 854 obf: bootstrap._qhu
              method_1035: () => { type: number };

              // 854 obf: bootstrap._qhg
              method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };
              // 854 obf: bootstrap._kmw
              field_1467: unknown;

              // 854 obf: bootstrap._qir
              method_1051: () => unknown;

              // 854 obf: bootstrap.start
              start: () => void;

              // 854 obf: bootstrap._buk
              method_1025: () => number;

              // 854 obf: bootstrap._qih
              method_1043: () => void;

              // 854 obf: bootstrap._qij
              method_1045: () => void;

              // 854 obf: bootstrap._qit
              method_1052: () => void;

              // 854 obf: bootstrap._qiv
              method_1053: () => void;

              // 854 obf: bootstrap._bur
              method_1047: () => void;

              // 854 obf: bootstrap._qil
              method_1046: () => void;

              // 854 obf: bootstrap._qie
              method_1041: () => unknown;
          }
        | undefined
) => void;

// Candidate method: _bg = init
// Candidate method: _kmy = startGroup
// Candidate method: _kmz = stopGroup
// Candidate method: _knq = setMixBussLevel
// Candidate method: _kot = preloadSong
// Candidate method: _kov = stopSong
// Candidate method: _kox = playJingle
// Candidate method: _kpj = createSound
// Candidate method: _kpm = playSound

// 854 obf: bootstrap.bld.M
let field_5296 = false;
// 854 obf: bootstrap.bld.Q
let field_5297 = true;
// 854 obf: bootstrap.bld.E
let field_5298 = false;
// 854 obf: bootstrap.bld.H
let field_5299 = false;
// 854 obf: bootstrap.bld.z
let field_5300 = false;
// 854 obf: bootstrap.bld.k
let field_5301 = false;
// 854 obf: bootstrap.bld.m
let field_5302 = false;
// 854 obf: bootstrap.bld.h
let field_5303 = false;
// 854 obf: bootstrap.bld.ab
let field_5304 = false;
// 854 obf: bootstrap.bld.ai
let field_5305 = false;
// 854 obf: bootstrap.bld.O
let field_5306 = false;
// 854 obf: bootstrap.bld.o
let method_4602: (arg0: unknown) => unknown;
// 854 obf: bootstrap.bld.q
let method_4603: (arg0: unknown) => unknown;
// 854 obf: bootstrap.bld.T
const field_5307: unknown[] = [];
// 854 obf: bootstrap.bld.j
let field_5308 = false;
// 854 obf: bootstrap.bld.n
let field_5309: { method_1025: () => number } | undefined;
// 854 obf: bootstrap.bld.S
let field_5310: number;
// 854 obf: bootstrap.bld.ac
let field_5311: number;
// 854 obf: bootstrap.bld.D
let field_5312 = 4e3;
// 854 obf: bootstrap.bld.b
let field_5313 = 2;
// 854 obf: bootstrap.bld.v
let field_5314 = 7 * MapConstants.field_982;
// 854 obf: bootstrap.bld.af
let field_5315 = 15 * MapConstants.field_982;
// 854 obf: bootstrap.bld.W
let field_5316 = false;
// 854 obf: bootstrap.bld.N
let field_5317:
    | {
          method_1025: () => number;
          method_1027: () => { method_1064: () => unknown } | { method_1064: () => number };
          start: () => void;
          method_1043: () => void;
      }
    | null
    | undefined = null;
// 854 obf: bootstrap.bld.F
let field_5318 = false;

// 854 obf: bootstrap.bld.V
const field_5319 = new Float32Array(3);
// 854 obf: bootstrap.bld.ad
let field_5320 = 32;
// 854 obf: bootstrap.bld.K
let field_5321 = 0;
// 854 obf: bootstrap.bld.i
const field_5322: (
    | {
          method_1035: () => { type: number };
          method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };
          field_1467: unknown;
          method_1051: () => unknown;
          start: () => void;
          method_1025: () => number;
          method_1043: () => void;
          method_1045: () => void;
          method_1052: () => void;
          method_1053: () => void;
          method_1047: () => void;
          method_1046: () => void;
          method_1041: () => unknown;
      }
    | undefined
)[] = [];
// 854 obf: bootstrap.bld.C
const field_5323: { method_1025: () => number; method_1042: (arg0: { method_1063: () => { method_1025: unknown } }) => void }[] = [];
// 854 obf: bootstrap.bld.e
const field_5324: ({ field_1481: { method_1047: () => void; method_1064: () => number } | undefined; field_1482: boolean } | undefined)[] =
    [];
// 854 obf: bootstrap.bld.P
let field_5325: Float32Array | undefined = undefined;
// 854 obf: bootstrap.bld.X
let field_5326: ClientOptions;
// 854 obf: bootstrap.bld.B
let field_5327: Float32Array;
// 854 obf: bootstrap.bld.ae
let field_5328:
    | {
          // 854 obf: bootstrap._gxi
          field_1468: unknown;
          // 854 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 854 obf: bootstrap.bld.u
let field_5329: Float32Array;
// 854 obf: bootstrap.bld.R
let field_5330: Float32Array;
// 854 obf: bootstrap.bld.G
let field_5331: LRUCache;
// 854 obf: bootstrap.bld.s
let field_5332 = -1;
// 854 obf: bootstrap.bld.I
let field_5333 = true;

// 854 obf: bootstrap.bld.r
const method_4604 = (): void => {
    SoundManager.addBuss(BussType.field_1462, undefined, 0.5, {
        field_1445: field_5326.field_1428,
        method_1372: field_5326.field_1428.getValue,
        field_1446: 255
    });
    SoundManager.addBuss(BussType.field_1463, undefined, 1, {
        field_1445: field_5326.field_1431,
        method_1372: field_5326.field_1431.getValue,
        field_1446: 255
    });
    SoundManager.addBuss(BussType.field_1464, undefined, 1, {
        field_1445: field_5326.field_1432,
        method_1372: field_5326.field_1432.getValue,
        field_1446: 255
    });
    SoundManager.addBuss(BussType.field_1465, undefined, 0.8, {
        field_1445: field_5326.field_1429,
        method_1372: field_5326.field_1429.getValue,
        field_1446: 255
    });
    SoundManager.addBuss(BussType.field_1466, undefined, 1, {
        field_1445: field_5326.field_1430,
        method_1372: field_5326.field_1430.getValue,
        field_1446: 255
    });
    SoundManager.addBuss(SubBussType.field_1134, BussType.field_1463, 1);
    SoundManager.addBuss(SubBussType.field_1135, BussType.field_1466, 1);
    SoundManager.addBuss(SubBussType.field_1133, BussType.field_1462, 1);
    SoundManager.addBuss(SubBussType.field_1136, BussType.field_1462, 1);
    SoundManager.addBuss(SubBussType.field_1137, BussType.field_1462, 1);
    SoundManager.addBuss(SubBussType.field_1138, BussType.field_1462, 1);
    SoundManager.addBuss(SubBussType.field_1139, BussType.field_1462, 1);
    SoundManager.addBuss(SubBussType.field_1140, BussType.field_1465, 1);
    SoundManager.addBuss(SubBussType.field_1142, SubBussType.field_1140, 1);
    SoundManager.addBuss(SubBussType.field_1141, SubBussType.field_1140, 1);
    (SoundManager.method_1059(SubBussType.field_1134) as { method_1377: (arg0: number) => void }).method_1377(0.75);
    (SoundManager.method_1059(SubBussType.field_1135) as { method_1377: (arg0: number) => void }).method_1377(0.5);
};

// 854 obf: bootstrap.bld.t
const method_4605 = (
    arg0:
        | {
              // 854 obf: bootstrap._gxi
              field_1468: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5319) => number[]) & typeof vec3.method_23)(
        arg0!.field_1468 as number[],
        arg1,
        field_5319
    );
    const var1 = arg2 * MapConstants.field_982;
    if ((vec3.length as ((arg0: typeof field_5319) => number) & typeof vec3.length)(field_5319) > var1) {
        return false;
    }
    return true;
};

// 854 obf: bootstrap.bld.x
const method_4606 = (arg0: { method_1063: () => { method_1025: () => number } }) => {
    for (let var1 = 0; var1 < field_5323.length; var1++) {
        const var2 = field_5323[var1];
        if (var2.method_1025() === SoundInstanceState.field_1102) {
            var2.method_1042(arg0);
            return var2;
        }
    }
    if (field_5323.length >= field_5320) {
        return undefined;
    }
    const var3 = arg0.method_1063();
    field_5323.push(var3 as { method_1025: () => number; method_1042: (arg0: { method_1063: () => { method_1025: unknown } }) => void });
    return var3;
};

// 854 obf: bootstrap.bld.L
const method_4607 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1059(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1386: () => number }).method_1386() > 0.01;
    }
    return false;
};

// 854 obf: bootstrap.bld.J
const method_4608 = (arg0: number, arg1: boolean) => {
    const var1 = field_5331.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5324.length; var2++) {
            if (field_5324[var2]!.field_1481!.method_1064() === arg0 && field_5324[var2]!.field_1482 === arg1) {
                return field_5324[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 854 obf: bootstrap.bld.y
const method_4610 = (arg0: number) => {
    if (!field_5306) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4611(arg0, false);
};

// 854 obf: bootstrap.bld.ah
const method_4611 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5333) {
        return undefined;
    }
    let var1 = method_4608(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_680;
        } else {
            var2 = Js5Archive.field_659;
        }
        var1 = SoundManager.method_1409(Js5ResourceProvider, var2, arg0, method_4612, arg1) as
            { field_1481: { method_1047: () => void; method_1064: () => number } | undefined; field_1482: boolean } | undefined;
        var1 = {
            field_1481: var1,
            field_1482: arg1
        };
        (field_5324.push as ((arg0: typeof var1) => number) & typeof field_5324.push)(var1);
    }
    return var1;
};

// 854 obf: bootstrap.bld.ag
const method_4612 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5324.length; var1++) {
        if (field_5324[var1]!.field_1481 === arg0) {
            field_5324.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5331.put as ((arg0: { field_1481: unknown; field_1482: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5331.put
        )(
            {
                field_1481: arg0,
                field_1482: arg3
            },
            arg1,
            arg2
        );
    }
};

// 854 obf: bootstrap.bld.d
const method_4613 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5322.length; var1++) {
        if ((field_5322[var1]!.method_1027() as ({ method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean }) & { method_1064: () => number }).method_1064() === arg0 && (field_5322[var1]!.method_1027() as ({ method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean }) & { method_1026: () => boolean }).method_1026() === arg1 && field_5322[var1] !== field_5317) {
            return true;
        }
    }
    return false;
};

// 854 obf: bootstrap.bld.U
const method_4614 = (arg0: number) => {
    const var1: (
        | { method_1043: (arg0: number) => void; method_1027: () => { method_1064: () => unknown }; method_1044: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5322.length; var2++) {
        const var3 = field_5322[var2]!.method_1035();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5322[var2]);
        }
    }
    return var1;
};

// 854 obf: bootstrap.bld.Z
method_4598 = function initializeSoundSystemZInstance(
    this: {
        // 854 obf: bootstrap.bld.Z._kor
        field_1474: unknown;
        // 854 obf: bootstrap.bld.Z._koy
        field_1469: number;
        // 854 obf: bootstrap.bld.Z._kpa
        field_1471: number;
        // 854 obf: bootstrap.bld.Z._kpb
        field_1470: number;
        // 854 obf: bootstrap.bld.Z.level
        level: number;
        // 854 obf: bootstrap.bld.Z.width
        width: number;
        // 854 obf: bootstrap.bld.Z.length
        length: number;
        // 854 obf: bootstrap.bld.Z._kb
        field_1377: number;
        // 854 obf: bootstrap.bld.Z.maxDistance
        maxDistance: number;
        // 854 obf: bootstrap.bld.Z._kpd
        field_1127: boolean;
        // 854 obf: bootstrap.bld.Z._kpf
        field_1473: unknown[];
        // 854 obf: bootstrap.bld.Z._kph
        field_1479: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1474 = arg0;
    this.field_1469 = arg1[0];
    this.field_1471 = arg1[1];
    this.field_1470 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1374 : 0;
    this.length = arg3 !== undefined ? arg3.field_1376 : 0;
    this.field_1377 = arg3 !== undefined ? arg3.field_1377 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1127 = true;
    this.field_1473 = [];
    this.field_1479 = true;
} as {
    // 854 obf: bootstrap.bld.Z.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 854 obf: bootstrap.bld.Z._kor
        field_1474: unknown;
        // 854 obf: bootstrap.bld.Z._koy
        field_1469: number;
        // 854 obf: bootstrap.bld.Z._kpa
        field_1471: number;
        // 854 obf: bootstrap.bld.Z._kpb
        field_1470: number;
        // 854 obf: bootstrap.bld.Z.level
        level: number;
        // 854 obf: bootstrap.bld.Z.width
        width: number;
        // 854 obf: bootstrap.bld.Z.length
        length: number;
        // 854 obf: bootstrap.bld.Z._kb
        field_1377: number;
        // 854 obf: bootstrap.bld.Z.maxDistance
        maxDistance: number;
        // 854 obf: bootstrap.bld.Z._kpd
        field_1127: boolean;
        // 854 obf: bootstrap.bld.Z._kpf
        field_1473: unknown[];
        // 854 obf: bootstrap.bld.Z._kph
        field_1479: boolean;
    };

    // 854 obf: bootstrap.bld.Z.<init>
    (
        this: {
            // 854 obf: bootstrap.bld.Z._kor
            field_1474: unknown;
            // 854 obf: bootstrap.bld.Z._koy
            field_1469: number;
            // 854 obf: bootstrap.bld.Z._kpa
            field_1471: number;
            // 854 obf: bootstrap.bld.Z._kpb
            field_1470: number;
            // 854 obf: bootstrap.bld.Z.level
            level: number;
            // 854 obf: bootstrap.bld.Z.width
            width: number;
            // 854 obf: bootstrap.bld.Z.length
            length: number;
            // 854 obf: bootstrap.bld.Z._kb
            field_1377: number;
            // 854 obf: bootstrap.bld.Z.maxDistance
            maxDistance: number;
            // 854 obf: bootstrap.bld.Z._kpd
            field_1127: boolean;
            // 854 obf: bootstrap.bld.Z._kpf
            field_1473: unknown[];
            // 854 obf: bootstrap.bld.Z._kph
            field_1479: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 854 mapped synthetic member
    prototype: object;
};

// 854 obf: bootstrap.bld.c
const method_4615 = function initializeSoundSystemCInstance(
    this: {
        // 854 obf: bootstrap.bld.c._kor
        field_1474: unknown;
        // 854 obf: bootstrap.bld.c._kos
        field_1480: typeof SoundSystem;
        // 854 obf: bootstrap.bld.c.type
        type: unknown;
        // 854 obf: bootstrap.bld.c._kb
        field_1377: number;
        // 854 obf: bootstrap.bld.c.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1474 = arg0;
    this.field_1480 = SoundSystem;
    this.type = arg1;
    this.field_1377 = arg2 !== undefined ? arg2.field_1377 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 854 obf: bootstrap.bld.c.<init>
    new (
        arg0:
            | {
                  method_1040: (arg0: unknown) => void;
                  method_1038: (arg0: {
                      method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1413: (arg0: unknown) => unknown;
                      method_1414: (arg0: unknown) => unknown;
                      method_1415: (arg0: unknown) => unknown;
                      method_1416: () => unknown;
                      method_1417: (arg0: unknown) => unknown;
                      method_1418: () => unknown;
                      method_1419: () => unknown;
                      method_1420: () => unknown;
                      method_1421: () => unknown;
                      method_1422: () => unknown;
                      method_1423: () => unknown;
                      method_1424: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1425: (arg0: unknown, arg1: unknown) => unknown;
                      method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1395: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1428: (arg0?: unknown) => unknown;
                      method_1429: (arg0?: unknown) => unknown;
                      method_1430: (arg0: unknown) => unknown;
                      method_1431: (arg0: unknown) => unknown;
                      method_1432: (arg0: unknown) => unknown;
                      method_1433: (arg0?: unknown) => unknown;
                      method_1434: (arg0: unknown) => unknown;
                      method_1435: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: unknown,
                          arg7: unknown,
                          arg8: unknown
                      ) => unknown;
                      method_1436: (arg0: unknown, arg1: unknown) => unknown;
                      method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1438: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: unknown,
                          arg7: unknown,
                          arg8: unknown,
                          arg9: unknown,
                          arg10?: unknown
                      ) => unknown;
                      method_1439: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5?: unknown,
                          arg6?: unknown,
                          arg7?: unknown,
                          arg8?: unknown,
                          arg9?: unknown,
                          arg10?: unknown
                      ) => unknown;
                      method_1440: (arg0: unknown) => unknown;
                      method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1029: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1036: (arg0: number, arg1: number) => void;
                  method_1033: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1474: { method_1035: unknown };
                                    field_1122: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1087: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1377: unknown;
                                    maxDistance: number;
                                    field_1448: number;
                                    field_1475: Float32Array;
                                    field_1476: Float32Array;
                                    field_1477: Float32Array;
                                    field_1478: Float32Array;
                                    level: unknown;
                                    field_1123: boolean;
                                    field_1124: number;
                                    field_1125: number;
                                    method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1126: unknown;
                                    field_1479: boolean;
                                    method_1088: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1473: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1122: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1469: number;
                                    field_1470: number;
                                    field_1471: unknown;
                                    field_1377: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1087: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1448: number;
                                    field_1472: Float32Array;
                                    level: unknown;
                                    field_1123: boolean;
                                    field_1124: number;
                                    field_1125: number;
                                    method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1126: unknown;
                                    field_1473: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 854 obf: bootstrap.bld.Z._kor
                          field_1474: unknown;
                          // 854 obf: bootstrap.bld.Z._koy
                          field_1469: number;
                          // 854 obf: bootstrap.bld.Z._kpa
                          field_1471: number;
                          // 854 obf: bootstrap.bld.Z._kpb
                          field_1470: number;
                          // 854 obf: bootstrap.bld.Z.level
                          level: number;
                          // 854 obf: bootstrap.bld.Z.width
                          width: number;
                          // 854 obf: bootstrap.bld.Z.length
                          length: number;
                          // 854 obf: bootstrap.bld.Z._kb
                          field_1377: number;
                          // 854 obf: bootstrap.bld.Z.maxDistance
                          maxDistance: number;
                          // 854 obf: bootstrap.bld.Z._kpd
                          field_1127: boolean;
                          // 854 obf: bootstrap.bld.Z._kpf
                          field_1473: unknown[];
                          // 854 obf: bootstrap.bld.Z._kph
                          field_1479: boolean;
                      }
                  ) => void;
                  method_1028: (arg0: number) => void;
                  method_1037: (arg0: number) => void;
                  method_1031: (arg0: boolean, arg1: number) => void;
                  method_1034: (arg0: {
                      // 854 obf: bootstrap.bld.c._kor
                      field_1474: unknown;
                      // 854 obf: bootstrap.bld.c._kos
                      field_1480: {
                          method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1412: (
                              arg0: unknown,
                              arg1: {
                                  field_1467: unknown;
                                  method_1050: (arg0: number, arg1: boolean) => void;
                                  method_1038: (arg0: {
                                      method_1411: unknown;
                                      method_1412: unknown;
                                      method_1413: unknown;
                                      method_1414: unknown;
                                      method_1415: unknown;
                                      method_1416: unknown;
                                      method_1417: unknown;
                                      method_1418: unknown;
                                      method_1419: unknown;
                                      method_1420: unknown;
                                      method_1421: unknown;
                                      method_1422: unknown;
                                      method_1423: unknown;
                                      method_1424: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1425: unknown;
                                      method_1426: unknown;
                                      method_1395: unknown;
                                      service: unknown;
                                      method_1427: unknown;
                                      method_1428: unknown;
                                      method_1429: unknown;
                                      method_1430: unknown;
                                      method_1431: unknown;
                                      method_1432: unknown;
                                      method_1433: unknown;
                                      method_1434: unknown;
                                      method_1435: unknown;
                                      method_1436: unknown;
                                      method_1437: unknown;
                                      method_1438: unknown;
                                      method_1439: unknown;
                                      method_1440: unknown;
                                      method_1441: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1035: () => { type: unknown };
                                  method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                  method_1051: () => unknown;
                                  start: () => void;
                                  method_1025: () => number;
                                  method_1043: () => void;
                                  method_1045: () => void;
                                  method_1052: () => void;
                                  method_1053: () => void;
                                  method_1047: () => void;
                                  method_1046: () => void;
                                  method_1041: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1413: (arg0: unknown) => undefined;
                          method_1414: (arg0: unknown) => undefined;
                          method_1415: (arg0: unknown) => undefined;
                          method_1416: () => void;
                          method_1417: (arg0: boolean) => void;
                          method_1418: () => void;
                          method_1419: () => void;
                          method_1420: () => void;
                          method_1421: () => void;
                          method_1422: () => void;
                          method_1423: () => void;
                          method_1424: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1425: (arg0: unknown, arg1: number) => void;
                          method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1395: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 854 obf: bootstrap._kd
                                  ready: () => unknown;

                                  // 854 obf: bootstrap._ksz
                                  method_1239: (arg0: Float32Array) => void;

                                  // 854 obf: bootstrap._ksx
                                  method_1238: (arg0: Float32Array) => void;

                                  // 854 obf: bootstrap._ktk
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1427: (arg0: number, arg1?: boolean) => void;
                          method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
                          method_1429: (arg0?: {
                              method_1035: () => { is3D: unknown; maxDistance: unknown };
                              method_828: () => unknown;
                              field_1467: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1430: (arg0: number) => void;
                          method_1431: (arg0: boolean) => void;
                          method_1432: (arg0: boolean) => undefined;
                          method_1433: (arg0?: number[]) => undefined;
                          method_1434: (arg0: number) => undefined;
                          method_1435: (
                              arg0: number,
                              arg1: boolean,
                              arg2: number,
                              arg3: boolean,
                              arg4: number,
                              arg5: number,
                              arg6: number,
                              arg7: number,
                              arg8: number
                          ) => undefined;
                          method_1436: (arg0: number, arg1: number) => undefined;
                          method_1437: (arg0: number, arg1?: number) => undefined;
                          method_1438: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1413: (arg0: unknown) => unknown;
                                  method_1414: (arg0: unknown) => unknown;
                                  method_1415: (arg0: unknown) => unknown;
                                  method_1416: () => unknown;
                                  method_1417: (arg0: unknown) => unknown;
                                  method_1418: () => unknown;
                                  method_1419: () => unknown;
                                  method_1420: () => unknown;
                                  method_1421: () => unknown;
                                  method_1422: () => unknown;
                                  method_1423: () => unknown;
                                  method_1424: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1425: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1395: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1428: (arg0?: unknown) => unknown;
                                  method_1429: (arg0?: unknown) => unknown;
                                  method_1430: (arg0: unknown) => unknown;
                                  method_1431: (arg0: unknown) => unknown;
                                  method_1432: (arg0: unknown) => unknown;
                                  method_1433: (arg0?: unknown) => unknown;
                                  method_1434: (arg0: unknown) => unknown;
                                  method_1435: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: unknown,
                                      arg6: unknown,
                                      arg7: unknown,
                                      arg8: unknown
                                  ) => unknown;
                                  method_1436: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1438: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: unknown,
                                      arg6: unknown,
                                      arg7: unknown,
                                      arg8: unknown,
                                      arg9: unknown,
                                      arg10?: unknown
                                  ) => unknown;
                                  method_1439: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5?: unknown,
                                      arg6?: unknown,
                                      arg7?: unknown,
                                      arg8?: unknown,
                                      arg9?: unknown,
                                      arg10?: unknown
                                  ) => unknown;
                                  method_1440: (arg0: unknown) => unknown;
                                  method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1439: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5?: number,
                              arg6?: SoundBounds,
                              arg7?: number[],
                              arg8?: number,
                              arg9?: number,
                              arg10?: number
                          ) => undefined;
                          method_1440: (
                              arg0:
                                  | {
                                        method_1038: (arg0: {
                                            method_1411: unknown;
                                            method_1412: unknown;
                                            method_1413: unknown;
                                            method_1414: unknown;
                                            method_1415: unknown;
                                            method_1416: unknown;
                                            method_1417: unknown;
                                            method_1418: unknown;
                                            method_1419: unknown;
                                            method_1420: unknown;
                                            method_1421: unknown;
                                            method_1422: unknown;
                                            method_1423: unknown;
                                            method_1424: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1425: unknown;
                                            method_1426: unknown;
                                            method_1395: unknown;
                                            service: unknown;
                                            method_1427: unknown;
                                            method_1428: unknown;
                                            method_1429: unknown;
                                            method_1430: unknown;
                                            method_1431: unknown;
                                            method_1432: unknown;
                                            method_1433: unknown;
                                            method_1434: unknown;
                                            method_1435: unknown;
                                            method_1436: unknown;
                                            method_1437: unknown;
                                            method_1438: unknown;
                                            method_1439: unknown;
                                            method_1440: unknown;
                                            method_1441: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1035: () => { type: unknown };
                                        method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                        field_1467: unknown;
                                        method_1051: () => unknown;
                                        start: () => void;
                                        method_1025: () => number;
                                        method_1043: () => void;
                                        method_1045: () => void;
                                        method_1052: () => void;
                                        method_1053: () => void;
                                        method_1047: () => void;
                                        method_1046: () => void;
                                        method_1041: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 854 obf: bootstrap.bld.c.type
                      type: unknown;
                      // 854 obf: bootstrap.bld.c._kb
                      field_1377: number;
                      // 854 obf: bootstrap.bld.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 854 obf: bootstrap.bld.c._kor
        field_1474: unknown;
        // 854 obf: bootstrap.bld.c._kos
        field_1480: {
            method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1412: (
                arg0: unknown,
                arg1: {
                    field_1467: unknown;
                    method_1050: (arg0: number, arg1: boolean) => void;
                    method_1038: (arg0: {
                        method_1411: unknown;
                        method_1412: unknown;
                        method_1413: unknown;
                        method_1414: unknown;
                        method_1415: unknown;
                        method_1416: unknown;
                        method_1417: unknown;
                        method_1418: unknown;
                        method_1419: unknown;
                        method_1420: unknown;
                        method_1421: unknown;
                        method_1422: unknown;
                        method_1423: unknown;
                        method_1424: unknown;
                        method_1: unknown;
                        addBuss: unknown;
                        method_1425: unknown;
                        method_1426: unknown;
                        method_1395: unknown;
                        service: unknown;
                        method_1427: unknown;
                        method_1428: unknown;
                        method_1429: unknown;
                        method_1430: unknown;
                        method_1431: unknown;
                        method_1432: unknown;
                        method_1433: unknown;
                        method_1434: unknown;
                        method_1435: unknown;
                        method_1436: unknown;
                        method_1437: unknown;
                        method_1438: unknown;
                        method_1439: unknown;
                        method_1440: unknown;
                        method_1441: unknown;
                        mainDraw: unknown;
                    }) => void;
                    method_1035: () => { type: unknown };
                    method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                    method_1051: () => unknown;
                    start: () => void;
                    method_1025: () => number;
                    method_1043: () => void;
                    method_1045: () => void;
                    method_1052: () => void;
                    method_1053: () => void;
                    method_1047: () => void;
                    method_1046: () => void;
                    method_1041: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1413: (arg0: unknown) => undefined;
            method_1414: (arg0: unknown) => undefined;
            method_1415: (arg0: unknown) => undefined;
            method_1416: () => void;
            method_1417: (arg0: boolean) => void;
            method_1418: () => void;
            method_1419: () => void;
            method_1420: () => void;
            method_1421: () => void;
            method_1422: () => void;
            method_1423: () => void;
            method_1424: () => void;
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1425: (arg0: unknown, arg1: number) => void;
            method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1395: (arg0?: unknown) => void;
            service: (
                arg0: {
                    // 854 obf: bootstrap._kd
                    ready: () => unknown;

                    // 854 obf: bootstrap._ksz
                    method_1239: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ksx
                    method_1238: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ktk
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1427: (arg0: number, arg1?: boolean) => void;
            method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
            method_1429: (arg0?: {
                method_1035: () => { is3D: unknown; maxDistance: unknown };
                method_828: () => unknown;
                field_1467: unknown;
                start: () => void;
            }) => undefined;
            method_1430: (arg0: number) => void;
            method_1431: (arg0: boolean) => void;
            method_1432: (arg0: boolean) => undefined;
            method_1433: (arg0?: number[]) => undefined;
            method_1434: (arg0: number) => undefined;
            method_1435: (
                arg0: number,
                arg1: boolean,
                arg2: number,
                arg3: boolean,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number
            ) => undefined;
            method_1436: (arg0: number, arg1: number) => undefined;
            method_1437: (arg0: number, arg1?: number) => undefined;
            method_1438: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1413: (arg0: unknown) => unknown;
                    method_1414: (arg0: unknown) => unknown;
                    method_1415: (arg0: unknown) => unknown;
                    method_1416: () => unknown;
                    method_1417: (arg0: unknown) => unknown;
                    method_1418: () => unknown;
                    method_1419: () => unknown;
                    method_1420: () => unknown;
                    method_1421: () => unknown;
                    method_1422: () => unknown;
                    method_1423: () => unknown;
                    method_1424: () => unknown;
                    method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1425: (arg0: unknown, arg1: unknown) => unknown;
                    method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1395: (arg0?: unknown) => unknown;
                    service: (arg0: unknown, arg1: unknown) => unknown;
                    method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1428: (arg0?: unknown) => unknown;
                    method_1429: (arg0?: unknown) => unknown;
                    method_1430: (arg0: unknown) => unknown;
                    method_1431: (arg0: unknown) => unknown;
                    method_1432: (arg0: unknown) => unknown;
                    method_1433: (arg0?: unknown) => unknown;
                    method_1434: (arg0: unknown) => unknown;
                    method_1435: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: unknown,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: unknown
                    ) => unknown;
                    method_1436: (arg0: unknown, arg1: unknown) => unknown;
                    method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1438: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: unknown,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10?: unknown
                    ) => unknown;
                    method_1439: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5?: unknown,
                        arg6?: unknown,
                        arg7?: unknown,
                        arg8?: unknown,
                        arg9?: unknown,
                        arg10?: unknown
                    ) => unknown;
                    method_1440: (arg0: unknown) => unknown;
                    method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1439: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5?: number,
                arg6?: SoundBounds,
                arg7?: number[],
                arg8?: number,
                arg9?: number,
                arg10?: number
            ) => undefined;
            method_1440: (
                arg0:
                    | {
                          method_1038: (arg0: {
                              method_1411: unknown;
                              method_1412: unknown;
                              method_1413: unknown;
                              method_1414: unknown;
                              method_1415: unknown;
                              method_1416: unknown;
                              method_1417: unknown;
                              method_1418: unknown;
                              method_1419: unknown;
                              method_1420: unknown;
                              method_1421: unknown;
                              method_1422: unknown;
                              method_1423: unknown;
                              method_1424: unknown;
                              method_1: unknown;
                              addBuss: unknown;
                              method_1425: unknown;
                              method_1426: unknown;
                              method_1395: unknown;
                              service: unknown;
                              method_1427: unknown;
                              method_1428: unknown;
                              method_1429: unknown;
                              method_1430: unknown;
                              method_1431: unknown;
                              method_1432: unknown;
                              method_1433: unknown;
                              method_1434: unknown;
                              method_1435: unknown;
                              method_1436: unknown;
                              method_1437: unknown;
                              method_1438: unknown;
                              method_1439: unknown;
                              method_1440: unknown;
                              method_1441: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1035: () => { type: unknown };
                          method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                          field_1467: unknown;
                          method_1051: () => unknown;
                          start: () => void;
                          method_1025: () => number;
                          method_1043: () => void;
                          method_1045: () => void;
                          method_1052: () => void;
                          method_1053: () => void;
                          method_1047: () => void;
                          method_1046: () => void;
                          method_1041: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1441: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        };
        // 854 obf: bootstrap.bld.c.type
        type: unknown;
        // 854 obf: bootstrap.bld.c._kb
        field_1377: number;
        // 854 obf: bootstrap.bld.c.maxDistance
        maxDistance: number;
    };

    // 854 obf: bootstrap.bld.c.<init>
    (
        this: {
            // 854 obf: bootstrap.bld.c._kor
            field_1474: unknown;
            // 854 obf: bootstrap.bld.c._kos
            field_1480: {
                method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1412: (
                    arg0: unknown,
                    arg1: {
                        field_1467: unknown;
                        method_1050: (arg0: number, arg1: boolean) => void;
                        method_1038: (arg0: {
                            method_1411: unknown;
                            method_1412: unknown;
                            method_1413: unknown;
                            method_1414: unknown;
                            method_1415: unknown;
                            method_1416: unknown;
                            method_1417: unknown;
                            method_1418: unknown;
                            method_1419: unknown;
                            method_1420: unknown;
                            method_1421: unknown;
                            method_1422: unknown;
                            method_1423: unknown;
                            method_1424: unknown;
                            method_1: unknown;
                            addBuss: unknown;
                            method_1425: unknown;
                            method_1426: unknown;
                            method_1395: unknown;
                            service: unknown;
                            method_1427: unknown;
                            method_1428: unknown;
                            method_1429: unknown;
                            method_1430: unknown;
                            method_1431: unknown;
                            method_1432: unknown;
                            method_1433: unknown;
                            method_1434: unknown;
                            method_1435: unknown;
                            method_1436: unknown;
                            method_1437: unknown;
                            method_1438: unknown;
                            method_1439: unknown;
                            method_1440: unknown;
                            method_1441: unknown;
                            mainDraw: unknown;
                        }) => void;
                        method_1035: () => { type: unknown };
                        method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                        method_1051: () => unknown;
                        start: () => void;
                        method_1025: () => number;
                        method_1043: () => void;
                        method_1045: () => void;
                        method_1052: () => void;
                        method_1053: () => void;
                        method_1047: () => void;
                        method_1046: () => void;
                        method_1041: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1413: (arg0: unknown) => undefined;
                method_1414: (arg0: unknown) => undefined;
                method_1415: (arg0: unknown) => undefined;
                method_1416: () => void;
                method_1417: (arg0: boolean) => void;
                method_1418: () => void;
                method_1419: () => void;
                method_1420: () => void;
                method_1421: () => void;
                method_1422: () => void;
                method_1423: () => void;
                method_1424: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1425: (arg0: unknown, arg1: number) => void;
                method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1395: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        // 854 obf: bootstrap._kd
                        ready: () => unknown;

                        // 854 obf: bootstrap._ksz
                        method_1239: (arg0: Float32Array) => void;

                        // 854 obf: bootstrap._ksx
                        method_1238: (arg0: Float32Array) => void;

                        // 854 obf: bootstrap._ktk
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1427: (arg0: number, arg1?: boolean) => void;
                method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
                method_1429: (arg0?: {
                    method_1035: () => { is3D: unknown; maxDistance: unknown };
                    method_828: () => unknown;
                    field_1467: unknown;
                    start: () => void;
                }) => undefined;
                method_1430: (arg0: number) => void;
                method_1431: (arg0: boolean) => void;
                method_1432: (arg0: boolean) => undefined;
                method_1433: (arg0?: number[]) => undefined;
                method_1434: (arg0: number) => undefined;
                method_1435: (
                    arg0: number,
                    arg1: boolean,
                    arg2: number,
                    arg3: boolean,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number
                ) => undefined;
                method_1436: (arg0: number, arg1: number) => undefined;
                method_1437: (arg0: number, arg1?: number) => undefined;
                method_1438: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1413: (arg0: unknown) => unknown;
                        method_1414: (arg0: unknown) => unknown;
                        method_1415: (arg0: unknown) => unknown;
                        method_1416: () => unknown;
                        method_1417: (arg0: unknown) => unknown;
                        method_1418: () => unknown;
                        method_1419: () => unknown;
                        method_1420: () => unknown;
                        method_1421: () => unknown;
                        method_1422: () => unknown;
                        method_1423: () => unknown;
                        method_1424: () => unknown;
                        method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1425: (arg0: unknown, arg1: unknown) => unknown;
                        method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1395: (arg0?: unknown) => unknown;
                        service: (arg0: unknown, arg1: unknown) => unknown;
                        method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1428: (arg0?: unknown) => unknown;
                        method_1429: (arg0?: unknown) => unknown;
                        method_1430: (arg0: unknown) => unknown;
                        method_1431: (arg0: unknown) => unknown;
                        method_1432: (arg0: unknown) => unknown;
                        method_1433: (arg0?: unknown) => unknown;
                        method_1434: (arg0: unknown) => unknown;
                        method_1435: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: unknown,
                            arg6: unknown,
                            arg7: unknown,
                            arg8: unknown
                        ) => unknown;
                        method_1436: (arg0: unknown, arg1: unknown) => unknown;
                        method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1438: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: unknown,
                            arg6: unknown,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10?: unknown
                        ) => unknown;
                        method_1439: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: unknown,
                            arg5?: unknown,
                            arg6?: unknown,
                            arg7?: unknown,
                            arg8?: unknown,
                            arg9?: unknown,
                            arg10?: unknown
                        ) => unknown;
                        method_1440: (arg0: unknown) => unknown;
                        method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1439: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5?: number,
                    arg6?: SoundBounds,
                    arg7?: number[],
                    arg8?: number,
                    arg9?: number,
                    arg10?: number
                ) => undefined;
                method_1440: (
                    arg0:
                        | {
                              method_1038: (arg0: {
                                  method_1411: unknown;
                                  method_1412: unknown;
                                  method_1413: unknown;
                                  method_1414: unknown;
                                  method_1415: unknown;
                                  method_1416: unknown;
                                  method_1417: unknown;
                                  method_1418: unknown;
                                  method_1419: unknown;
                                  method_1420: unknown;
                                  method_1421: unknown;
                                  method_1422: unknown;
                                  method_1423: unknown;
                                  method_1424: unknown;
                                  method_1: unknown;
                                  addBuss: unknown;
                                  method_1425: unknown;
                                  method_1426: unknown;
                                  method_1395: unknown;
                                  service: unknown;
                                  method_1427: unknown;
                                  method_1428: unknown;
                                  method_1429: unknown;
                                  method_1430: unknown;
                                  method_1431: unknown;
                                  method_1432: unknown;
                                  method_1433: unknown;
                                  method_1434: unknown;
                                  method_1435: unknown;
                                  method_1436: unknown;
                                  method_1437: unknown;
                                  method_1438: unknown;
                                  method_1439: unknown;
                                  method_1440: unknown;
                                  method_1441: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1035: () => { type: unknown };
                              method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                              field_1467: unknown;
                              method_1051: () => unknown;
                              start: () => void;
                              method_1025: () => number;
                              method_1043: () => void;
                              method_1045: () => void;
                              method_1052: () => void;
                              method_1053: () => void;
                              method_1047: () => void;
                              method_1046: () => void;
                              method_1041: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            };
            // 854 obf: bootstrap.bld.c.type
            type: unknown;
            // 854 obf: bootstrap.bld.c._kb
            field_1377: number;
            // 854 obf: bootstrap.bld.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1040: (arg0: unknown) => void;
                  method_1038: (arg0: {
                      method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1413: (arg0: unknown) => unknown;
                      method_1414: (arg0: unknown) => unknown;
                      method_1415: (arg0: unknown) => unknown;
                      method_1416: () => unknown;
                      method_1417: (arg0: unknown) => unknown;
                      method_1418: () => unknown;
                      method_1419: () => unknown;
                      method_1420: () => unknown;
                      method_1421: () => unknown;
                      method_1422: () => unknown;
                      method_1423: () => unknown;
                      method_1424: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1425: (arg0: unknown, arg1: unknown) => unknown;
                      method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1395: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1428: (arg0?: unknown) => unknown;
                      method_1429: (arg0?: unknown) => unknown;
                      method_1430: (arg0: unknown) => unknown;
                      method_1431: (arg0: unknown) => unknown;
                      method_1432: (arg0: unknown) => unknown;
                      method_1433: (arg0?: unknown) => unknown;
                      method_1434: (arg0: unknown) => unknown;
                      method_1435: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: unknown,
                          arg7: unknown,
                          arg8: unknown
                      ) => unknown;
                      method_1436: (arg0: unknown, arg1: unknown) => unknown;
                      method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1438: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: unknown,
                          arg7: unknown,
                          arg8: unknown,
                          arg9: unknown,
                          arg10?: unknown
                      ) => unknown;
                      method_1439: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5?: unknown,
                          arg6?: unknown,
                          arg7?: unknown,
                          arg8?: unknown,
                          arg9?: unknown,
                          arg10?: unknown
                      ) => unknown;
                      method_1440: (arg0: unknown) => unknown;
                      method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1029: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1036: (arg0: number, arg1: number) => void;
                  method_1033: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1474: { method_1035: unknown };
                                    field_1122: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1087: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1377: unknown;
                                    maxDistance: number;
                                    field_1448: number;
                                    field_1475: Float32Array;
                                    field_1476: Float32Array;
                                    field_1477: Float32Array;
                                    field_1478: Float32Array;
                                    level: unknown;
                                    field_1123: boolean;
                                    field_1124: number;
                                    field_1125: number;
                                    method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1126: unknown;
                                    field_1479: boolean;
                                    method_1088: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1473: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1122: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1469: number;
                                    field_1470: number;
                                    field_1471: unknown;
                                    field_1377: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1087: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1448: number;
                                    field_1472: Float32Array;
                                    level: unknown;
                                    field_1123: boolean;
                                    field_1124: number;
                                    field_1125: number;
                                    method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1126: unknown;
                                    field_1473: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 854 obf: bootstrap.bld.Z._kor
                          field_1474: unknown;
                          // 854 obf: bootstrap.bld.Z._koy
                          field_1469: number;
                          // 854 obf: bootstrap.bld.Z._kpa
                          field_1471: number;
                          // 854 obf: bootstrap.bld.Z._kpb
                          field_1470: number;
                          // 854 obf: bootstrap.bld.Z.level
                          level: number;
                          // 854 obf: bootstrap.bld.Z.width
                          width: number;
                          // 854 obf: bootstrap.bld.Z.length
                          length: number;
                          // 854 obf: bootstrap.bld.Z._kb
                          field_1377: number;
                          // 854 obf: bootstrap.bld.Z.maxDistance
                          maxDistance: number;
                          // 854 obf: bootstrap.bld.Z._kpd
                          field_1127: boolean;
                          // 854 obf: bootstrap.bld.Z._kpf
                          field_1473: unknown[];
                          // 854 obf: bootstrap.bld.Z._kph
                          field_1479: boolean;
                      }
                  ) => void;
                  method_1028: (arg0: number) => void;
                  method_1037: (arg0: number) => void;
                  method_1031: (arg0: boolean, arg1: number) => void;
                  method_1034: (arg0: {
                      // 854 obf: bootstrap.bld.c._kor
                      field_1474: unknown;
                      // 854 obf: bootstrap.bld.c._kos
                      field_1480: {
                          method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1412: (
                              arg0: unknown,
                              arg1: {
                                  field_1467: unknown;
                                  method_1050: (arg0: number, arg1: boolean) => void;
                                  method_1038: (arg0: {
                                      method_1411: unknown;
                                      method_1412: unknown;
                                      method_1413: unknown;
                                      method_1414: unknown;
                                      method_1415: unknown;
                                      method_1416: unknown;
                                      method_1417: unknown;
                                      method_1418: unknown;
                                      method_1419: unknown;
                                      method_1420: unknown;
                                      method_1421: unknown;
                                      method_1422: unknown;
                                      method_1423: unknown;
                                      method_1424: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1425: unknown;
                                      method_1426: unknown;
                                      method_1395: unknown;
                                      service: unknown;
                                      method_1427: unknown;
                                      method_1428: unknown;
                                      method_1429: unknown;
                                      method_1430: unknown;
                                      method_1431: unknown;
                                      method_1432: unknown;
                                      method_1433: unknown;
                                      method_1434: unknown;
                                      method_1435: unknown;
                                      method_1436: unknown;
                                      method_1437: unknown;
                                      method_1438: unknown;
                                      method_1439: unknown;
                                      method_1440: unknown;
                                      method_1441: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1035: () => { type: unknown };
                                  method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                  method_1051: () => unknown;
                                  start: () => void;
                                  method_1025: () => number;
                                  method_1043: () => void;
                                  method_1045: () => void;
                                  method_1052: () => void;
                                  method_1053: () => void;
                                  method_1047: () => void;
                                  method_1046: () => void;
                                  method_1041: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1413: (arg0: unknown) => undefined;
                          method_1414: (arg0: unknown) => undefined;
                          method_1415: (arg0: unknown) => undefined;
                          method_1416: () => void;
                          method_1417: (arg0: boolean) => void;
                          method_1418: () => void;
                          method_1419: () => void;
                          method_1420: () => void;
                          method_1421: () => void;
                          method_1422: () => void;
                          method_1423: () => void;
                          method_1424: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1425: (arg0: unknown, arg1: number) => void;
                          method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1395: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 854 obf: bootstrap._kd
                                  ready: () => unknown;

                                  // 854 obf: bootstrap._ksz
                                  method_1239: (arg0: Float32Array) => void;

                                  // 854 obf: bootstrap._ksx
                                  method_1238: (arg0: Float32Array) => void;

                                  // 854 obf: bootstrap._ktk
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1427: (arg0: number, arg1?: boolean) => void;
                          method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
                          method_1429: (arg0?: {
                              method_1035: () => { is3D: unknown; maxDistance: unknown };
                              method_828: () => unknown;
                              field_1467: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1430: (arg0: number) => void;
                          method_1431: (arg0: boolean) => void;
                          method_1432: (arg0: boolean) => undefined;
                          method_1433: (arg0?: number[]) => undefined;
                          method_1434: (arg0: number) => undefined;
                          method_1435: (
                              arg0: number,
                              arg1: boolean,
                              arg2: number,
                              arg3: boolean,
                              arg4: number,
                              arg5: number,
                              arg6: number,
                              arg7: number,
                              arg8: number
                          ) => undefined;
                          method_1436: (arg0: number, arg1: number) => undefined;
                          method_1437: (arg0: number, arg1?: number) => undefined;
                          method_1438: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1413: (arg0: unknown) => unknown;
                                  method_1414: (arg0: unknown) => unknown;
                                  method_1415: (arg0: unknown) => unknown;
                                  method_1416: () => unknown;
                                  method_1417: (arg0: unknown) => unknown;
                                  method_1418: () => unknown;
                                  method_1419: () => unknown;
                                  method_1420: () => unknown;
                                  method_1421: () => unknown;
                                  method_1422: () => unknown;
                                  method_1423: () => unknown;
                                  method_1424: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1425: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1395: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1428: (arg0?: unknown) => unknown;
                                  method_1429: (arg0?: unknown) => unknown;
                                  method_1430: (arg0: unknown) => unknown;
                                  method_1431: (arg0: unknown) => unknown;
                                  method_1432: (arg0: unknown) => unknown;
                                  method_1433: (arg0?: unknown) => unknown;
                                  method_1434: (arg0: unknown) => unknown;
                                  method_1435: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: unknown,
                                      arg6: unknown,
                                      arg7: unknown,
                                      arg8: unknown
                                  ) => unknown;
                                  method_1436: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1438: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5: unknown,
                                      arg6: unknown,
                                      arg7: unknown,
                                      arg8: unknown,
                                      arg9: unknown,
                                      arg10?: unknown
                                  ) => unknown;
                                  method_1439: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5?: unknown,
                                      arg6?: unknown,
                                      arg7?: unknown,
                                      arg8?: unknown,
                                      arg9?: unknown,
                                      arg10?: unknown
                                  ) => unknown;
                                  method_1440: (arg0: unknown) => unknown;
                                  method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1439: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5?: number,
                              arg6?: SoundBounds,
                              arg7?: number[],
                              arg8?: number,
                              arg9?: number,
                              arg10?: number
                          ) => undefined;
                          method_1440: (
                              arg0:
                                  | {
                                        method_1038: (arg0: {
                                            method_1411: unknown;
                                            method_1412: unknown;
                                            method_1413: unknown;
                                            method_1414: unknown;
                                            method_1415: unknown;
                                            method_1416: unknown;
                                            method_1417: unknown;
                                            method_1418: unknown;
                                            method_1419: unknown;
                                            method_1420: unknown;
                                            method_1421: unknown;
                                            method_1422: unknown;
                                            method_1423: unknown;
                                            method_1424: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1425: unknown;
                                            method_1426: unknown;
                                            method_1395: unknown;
                                            service: unknown;
                                            method_1427: unknown;
                                            method_1428: unknown;
                                            method_1429: unknown;
                                            method_1430: unknown;
                                            method_1431: unknown;
                                            method_1432: unknown;
                                            method_1433: unknown;
                                            method_1434: unknown;
                                            method_1435: unknown;
                                            method_1436: unknown;
                                            method_1437: unknown;
                                            method_1438: unknown;
                                            method_1439: unknown;
                                            method_1440: unknown;
                                            method_1441: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1035: () => { type: unknown };
                                        method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                        field_1467: unknown;
                                        method_1051: () => unknown;
                                        start: () => void;
                                        method_1025: () => number;
                                        method_1043: () => void;
                                        method_1045: () => void;
                                        method_1052: () => void;
                                        method_1053: () => void;
                                        method_1047: () => void;
                                        method_1046: () => void;
                                        method_1041: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 854 obf: bootstrap.bld.c.type
                      type: unknown;
                      // 854 obf: bootstrap.bld.c._kb
                      field_1377: number;
                      // 854 obf: bootstrap.bld.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 854 mapped synthetic member
    prototype: object;
};

// 854 obf: bootstrap.bld.g
method_4599 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1122 === undefined || arg2.setPosition === undefined || arg2.field_1469 === undefined || arg2.field_1470 === undefined || arg2.field_1471 === undefined || arg2.field_1377 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1087 === undefined || arg2.field_1448 === undefined) {
    }
    arg2.setPosition(arg2.field_1122, arg0);
    arg2.setVelocity(arg2.field_1122, arg1);
    const var1 = arg2.field_1469;
    const var2 = arg2.field_1470;
    const var3 = arg2.width * MapConstants.field_982;
    const var4 = arg2.length * MapConstants.field_982;
    const var5 = arg2.field_1377 * MapConstants.field_982;
    const var6 = arg2.maxDistance * MapConstants.field_982;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1472 === undefined) {
        arg2.field_1472 = vec3.create();
    }
    vec3.set(field_5328!.field_1468 as unknown[], arg2.field_1472);
    if (field_5328!.level === arg2.level) {
        if (arg2.field_1472[0] > var1 - var7 / 2 && arg2.field_1472[0] < var1 + var7 / 2) {
            if (arg2.field_1472[2] > var2 - var8 / 2 && arg2.field_1472[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1472[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1472[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1472[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1472[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1123 === true) {
                    const var19 = arg2.field_1124;
                    const var20 = arg2.field_1125;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1089(arg2.field_1122, var21, arg2.field_1126, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1473;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1448; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1087(arg2.field_1122, var22, arg2);
};

// 854 obf: bootstrap.bld.a
method_4600 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1474 === undefined || arg2.field_1122 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1087 === undefined || arg2.field_1377 === undefined || arg2.maxDistance === undefined || arg2.field_1448 === undefined) {
    }
    arg2.setPosition(arg2.field_1122, arg0);
    arg2.setVelocity(arg2.field_1122, arg1);
    if (arg2.field_1475 === undefined) {
        arg2.field_1475 = vec3.create();
    }
    if (arg2.field_1476 === undefined) {
        arg2.field_1476 = vec3.create();
    }
    if (arg2.field_1477 === undefined) {
        arg2.field_1477 = vec3.create();
    }
    if (arg2.field_1478 === undefined) {
        arg2.field_1478 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5328!.level === arg2.level) {
        vec3.set(field_5328!.field_1468 as unknown[], arg2.field_1476);
        (vec3.set as ((arg0: typeof field_5325, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5325,
            arg2.field_1477
        );
        vec3.set(arg0 as unknown[], arg2.field_1478);
        arg2.field_1476[1] = 0;
        arg2.field_1477[1] = 0;
        arg2.field_1478[1] = 0;
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_23
        )(arg2.field_1476, arg2.field_1478, arg2.field_1475);
        const var3 = arg2.maxDistance * MapConstants.field_982;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1475);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1123 === true) {
            const var5 = arg2.field_1124;
            const var6 = arg2.field_1125;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_982));
            arg2.method_1089(arg2.field_1122, var7, arg2.field_1126, 0);
        }
        if (field_5316 === true && arg2.field_1479 === true) {
            if ((var4 as number) > field_5314) {
                let var8 = field_5312;
                const var9 = field_5313;
                const var10 = field_5315;
                if ((var4 as number) < field_5314 + var10) {
                    const var11 = (var4 as number) - field_5314;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1088(arg2.field_1122, var8, var9, 0);
            } else {
                arg2.method_1088(arg2.field_1122, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1089(arg2.field_1122, 0, 0, 0);
    }
    const var13 = arg2.field_1473;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1448; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1474.method_1035();
    arg2.method_1087(arg2.field_1122, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1451 ? 0.25 : undefined);
};

// 854 obf: bootstrap.bld.Y
method_4601 = (
    arg0:
        | {
              // 854 obf: bootstrap._qia
              method_1038: (arg0: {
                  method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1412: (
                      arg0: unknown,
                      arg1: {
                          field_1467: unknown;
                          method_1050: (arg0: unknown, arg1: unknown) => unknown;
                          method_1038: unknown;
                          method_1035: () => unknown;
                          method_1027: () => unknown;
                          method_1051: () => unknown;
                          start: () => unknown;
                          method_1025: () => unknown;
                          method_1043: () => unknown;
                          method_1045: () => unknown;
                          method_1052: () => unknown;
                          method_1053: () => unknown;
                          method_1047: () => unknown;
                          method_1046: () => unknown;
                          method_1041: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1413: (arg0: unknown) => undefined;
                  method_1414: (arg0: unknown) => undefined;
                  method_1415: (arg0: unknown) => undefined;
                  method_1416: () => void;
                  method_1417: (arg0: boolean) => void;
                  method_1418: () => void;
                  method_1419: () => void;
                  method_1420: () => void;
                  method_1421: () => void;
                  method_1422: () => void;
                  method_1423: () => void;
                  method_1424: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1425: (arg0: unknown, arg1: number) => void;
                  method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1395: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1239: (arg0: unknown) => unknown;
                          method_1238: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1427: (arg0: number, arg1?: boolean) => void;
                  method_1428: (arg0?: SoundInstance) => undefined;
                  method_1429: (arg0?: {
                      method_1035: () => unknown;
                      method_828: () => unknown;
                      field_1467: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1430: (arg0: number) => void;
                  method_1431: (arg0: boolean) => void;
                  method_1432: (arg0: boolean) => undefined;
                  method_1433: (arg0?: number[]) => undefined;
                  method_1434: (arg0: number) => undefined;
                  method_1435: (
                      arg0: number,
                      arg1: boolean,
                      arg2: number,
                      arg3: boolean,
                      arg4: number,
                      arg5: number,
                      arg6: number,
                      arg7: number,
                      arg8: number
                  ) => undefined;
                  method_1436: (arg0: number, arg1: number) => undefined;
                  method_1437: (arg0: number, arg1?: number) => undefined;
                  method_1438: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5: unknown,
                      arg6: number,
                      arg7: SoundBounds,
                      arg8: number[],
                      arg9: number,
                      arg10?: number
                  ) => undefined;
                  method_1439: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: SoundBounds,
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number,
                      arg10?: number
                  ) => undefined;
                  method_1440: (arg0: unknown) => undefined;
                  method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 854 obf: bootstrap._qhu
              method_1035: () => { type: number };

              // 854 obf: bootstrap._qhg
              method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };
              // 854 obf: bootstrap._kmw
              field_1467: unknown;

              // 854 obf: bootstrap._qir
              method_1051: () => unknown;

              // 854 obf: bootstrap.start
              start: () => void;

              // 854 obf: bootstrap._buk
              method_1025: () => number;

              // 854 obf: bootstrap._qih
              method_1043: () => void;

              // 854 obf: bootstrap._qij
              method_1045: () => void;

              // 854 obf: bootstrap._qit
              method_1052: () => void;

              // 854 obf: bootstrap._qiv
              method_1053: () => void;

              // 854 obf: bootstrap._bur
              method_1047: () => void;

              // 854 obf: bootstrap._qil
              method_1046: () => void;

              // 854 obf: bootstrap._qie
              method_1041: () => unknown;
          }
        | undefined
) => {
    if (!field_5306) {
        return;
    }
    (arg0!.method_1038 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5322.push(arg0);
};

// 854 obf: bootstrap.bld.aa
// 854 obf: bootstrap.bld
export class SoundSystem {
    private constructor() {}

    // 854 obf: bootstrap.bld._kms
    static method_1411(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5316 = arg0;
        field_5312 = arg1;
        field_5313 = arg2;
        field_5314 = arg3;
        field_5315 = arg4;
    }

    // 854 obf: bootstrap.bld._kmu
    static method_1412(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._kmw
            field_1467: unknown;

            // 854 obf: bootstrap._qiq
            method_1050: (arg0: number, arg1: boolean) => void;

            // 854 obf: bootstrap._qia
            method_1038: (arg0: {
                method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1412: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1413: (arg0: unknown) => undefined;
                method_1414: (arg0: unknown) => undefined;
                method_1415: (arg0: unknown) => undefined;
                method_1416: () => void;
                method_1417: (arg0: boolean) => void;
                method_1418: () => void;
                method_1419: () => void;
                method_1420: () => void;
                method_1421: () => void;
                method_1422: () => void;
                method_1423: () => void;
                method_1424: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1425: (arg0: unknown, arg1: number) => void;
                method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1395: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        ready: () => unknown;
                        method_1239: (arg0: unknown) => unknown;
                        method_1238: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1427: (arg0: number, arg1?: boolean) => void;
                method_1428: (arg0?: SoundInstance) => undefined;
                method_1429: (arg0?: {
                    method_1035: () => unknown;
                    method_828: () => unknown;
                    field_1467: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1430: (arg0: number) => void;
                method_1431: (arg0: boolean) => void;
                method_1432: (arg0: boolean) => undefined;
                method_1433: (arg0?: number[]) => undefined;
                method_1434: (arg0: number) => undefined;
                method_1435: (
                    arg0: number,
                    arg1: boolean,
                    arg2: number,
                    arg3: boolean,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number
                ) => undefined;
                method_1436: (arg0: number, arg1: number) => undefined;
                method_1437: (arg0: number, arg1?: number) => undefined;
                method_1438: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1439: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5?: number,
                    arg6?: SoundBounds,
                    arg7?: number[],
                    arg8?: number,
                    arg9?: number,
                    arg10?: number
                ) => undefined;
                method_1440: (
                    arg0:
                        | {
                              method_1038: unknown;
                              method_1035: () => unknown;
                              method_1027: () => unknown;
                              field_1467: unknown;
                              method_1051: () => unknown;
                              start: () => unknown;
                              method_1025: () => unknown;
                              method_1043: () => unknown;
                              method_1045: () => unknown;
                              method_1052: () => unknown;
                              method_1053: () => unknown;
                              method_1047: () => unknown;
                              method_1046: () => unknown;
                              method_1041: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            }) => void;

            // 854 obf: bootstrap._qhu
            method_1035: () => { type: number };

            // 854 obf: bootstrap._qhg
            method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };

            // 854 obf: bootstrap._qir
            method_1051: () => unknown;

            // 854 obf: bootstrap.start
            start: () => void;

            // 854 obf: bootstrap._buk
            method_1025: () => number;

            // 854 obf: bootstrap._qih
            method_1043: () => void;

            // 854 obf: bootstrap._qij
            method_1045: () => void;

            // 854 obf: bootstrap._qit
            method_1052: () => void;

            // 854 obf: bootstrap._qiv
            method_1053: () => void;

            // 854 obf: bootstrap._bur
            method_1047: () => void;

            // 854 obf: bootstrap._qil
            method_1046: () => void;

            // 854 obf: bootstrap._qie
            method_1041: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5306) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1467 = arg0;
            if (arg2 !== 0) {
                arg1.method_1050(arg2, true);
            }
            (method_4601 as ((arg0: typeof arg1) => void) & typeof method_4601)(arg1);
        }
    }

    // 854 obf: bootstrap.bld._kmy
    static method_1413(arg0: unknown): undefined {
        if (!field_5306) {
            return;
        }
        for (let var1 = 0; var1 < field_5322.length; var1++) {
            const var2 = field_5322[var1];
            if (var2!.field_1467 !== undefined && var2!.field_1467 == arg0) {
                if (!var2!.method_1051()) {
                    var2!.start();
                }
            }
        }
    }

    // 854 obf: bootstrap.bld._kmz
    static method_1414(arg0: unknown): undefined {
        if (!field_5306) {
            return;
        }
        for (let var1 = 0; var1 < field_5322.length; var1++) {
            const var2 = field_5322[var1];
            if (var2!.field_1467 !== undefined && var2!.field_1467 == arg0 && var2!.method_1025() !== SoundInstanceState.field_940 && var2!.method_1025() !== SoundInstanceState.STOPPED) {
                var2!.method_1043();
            }
        }
    }

    // 854 obf: bootstrap.bld._knb
    static method_1415(arg0: unknown): undefined {
        if (!field_5306) {
            return;
        }
        for (let var1 = 0; var1 < field_5322.length; var1++) {
            const var2 = field_5322[var1];
            if (var2!.field_1467 !== undefined && var2!.field_1467 == arg0) {
                var2!.method_1045();
            }
        }
    }

    // 854 obf: bootstrap.bld._knc
    static method_1416(): void {
        field_5296 = !field_5296;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5296 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5296 ? 'green' : 'red';
    }

    // 854 obf: bootstrap.bld._kne
    static method_1417(arg0: boolean): void {
        field_5297 = arg0;
    }

    // 854 obf: bootstrap.bld._kng
    static method_1418(): void {
        field_5299 = !field_5299;
        field_5298 = !field_5298;
        field_5303 = !field_5303;
    }

    // 854 obf: bootstrap.bld._knh
    static method_1419(): void {
        field_5300 = !field_5300;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5300 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 854 obf: bootstrap.bld._knj
    static method_1420(): void {
        field_5302 = !field_5302;
    }

    // 854 obf: bootstrap.bld._knl
    static method_1421(): void {
        field_5301 = !field_5301;
    }

    // 854 obf: bootstrap.bld._knn
    static method_1422(): void {
        field_5303 = !field_5303;
    }

    // 854 obf: bootstrap.bld._kno
    static method_1423(): void {
        field_5304 = !field_5304;
    }

    // 854 obf: bootstrap.bld._knp
    static method_1424(): void {
        field_5305 = !field_5305;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5305 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 854 obf: bootstrap.bld._bg
    static method_1(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_17(document, 'audioContext');
        field_5320 = arg0;
        field_5326 = arg2;
        field_5321 = field_5320;
        field_5327 = vec3.create();
        field_5329 = vec3.create();
        field_5330 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1368();
        field_5306 = SoundManager.method_1406(var2);
        if (field_5306) {
            method_4604();
            field_5331 = new LRUCache({ cacheSize: arg1 });
        }
        method_4603 = arg3;
        method_4602 = arg4;
    }

    // 854 obf: bootstrap.bld._ehu
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1059(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 854 obf: bootstrap.bld._knq
    static method_1425(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1059(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1377: (arg0: number) => void }).method_1377(var2);
        }
    }

    // 854 obf: bootstrap.bld._kns
    static method_1426(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1059(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1383: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1383(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 854 obf: bootstrap.bld._knt
    static method_1395(arg0?: unknown): void {}

    // 854 obf: bootstrap.bld._pu
    static service(
        arg0: {
            // 854 obf: bootstrap._kd
            ready: () => unknown;

            // 854 obf: bootstrap._ksz
            method_1239: (arg0: Float32Array) => void;

            // 854 obf: bootstrap._ksx
            method_1238: (arg0: Float32Array) => void;

            // 854 obf: bootstrap._ktk
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5306) {
            return;
        }
        field_5328 = arg1;
        SoundManager.method_1402();
        if (arg0.ready()) {
            arg0.method_1239(field_5327);
            arg0.method_1238(field_5329);
            arg0.getViewMatrix(field_5330);
            field_5325 = field_5327;
            SoundManager.method_1404(field_5327, field_5329);
        }
        for (let var1 = 0; var1 < field_5324.length; var1++) {
            field_5324[var1]!.field_1481!.method_1047();
        }
        if (field_5317 !== null && field_5318 === false) {
            if (field_5317!.method_1025() === SoundInstanceState.field_939) {
                if (method_4603 !== undefined) {
                    method_4603(field_5317!.method_1027().method_1064());
                }
                field_5318 = true;
            }
        }
        for (let var2 = 0; var2 < field_5322.length; var2++) {
            const var3 = field_5322[var2];
            var3!.method_1052();
            var3!.method_1053();
            var3!.method_1047();
            if (var3!.method_1025() === SoundInstanceState.field_940 || var3!.method_1025() === SoundInstanceState.STOPPED) {
                if (var3 === field_5309) {
                    field_5309 = undefined;
                    field_5308 = false;
                    var3!.method_1046();
                    field_5322.splice(var2, 1);
                    --var2;
                    if (field_5311 >= 0) {
                        SoundSystem.method_1427(field_5311);
                        field_5311 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1041();
                    const var5 = method_4607(var4);
                    if (var4 === SubBussType.field_1134) {
                        if (var5) {
                            if (method_4602 !== undefined && (var3!.method_1027() as ({ method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean }) & { method_1064: () => number }).method_1064() === field_5310) {
                                const var6 = field_5322[var2]!.method_1035();
                                if (var6 !== undefined && var6.type === SoundType.field_1459) {
                                    method_4602(
                                        (
                                            field_5322[var2]!.method_1027() as (
                                                | { method_1064: () => unknown }
                                                | { method_1064: () => number }
                                                | { method_1026: () => boolean }
                                            ) & { method_1064: () => unknown }
                                        ).method_1064()
                                    );
                                }
                            }
                            var3!.method_1046();
                            field_5322.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1046();
                        field_5322.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1041();
                if (var7 === SubBussType.field_1134) {
                    const var8 = method_4607(var7);
                    if (var8 === false) {
                        (var3!.method_1043 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5320;
        for (let var10 = 0; var10 < field_5323.length; var10++) {
            const var11 = field_5323[var10].method_1025();
            if (var11 !== SoundInstanceState.field_1102) {
                --var9;
            }
        }
    }

    // 854 obf: bootstrap.bld._kob
    static method_1428(arg0?: {
        // 854 obf: bootstrap._qhu
        method_1035: () => { type: number };

        // 854 obf: bootstrap._qih
        method_1043: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1035();
        if (var1.type === SoundType.field_1451) {
            arg0.method_1043();
        } else {
            arg0.method_1043();
        }
    }

    // 854 obf: bootstrap.bld._koc
    static method_1429(arg0?: {
        // 854 obf: bootstrap._qhu
        method_1035: () => { is3D: unknown; maxDistance: number };

        // 854 obf: bootstrap._bdg
        method_828: () => unknown;
        // 854 obf: bootstrap._kmw
        field_1467: unknown;

        // 854 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1035();
        if (var1.is3D) {
            if (method_4605(field_5328, arg0.method_828() as number[], var1.maxDistance)) {
                if (arg0.field_1467 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 854 obf: bootstrap.bld._kod
    static method_1430(arg0: number): void {
        field_5332 = arg0;
    }

    // 854 obf: bootstrap.bld._kof
    static method_1431(arg0: boolean): void {
        field_5333 = arg0;
        if (!field_5333) {
            SoundSystem.method_1432(true);
        }
    }

    // 854 obf: bootstrap.bld._kog
    // 854 obf: bootstrap.bld.A
    static method_1433(arg0?: number[]): void {
        if (!field_5306) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4610(arg0[var1]);
        }
    }

    // 854 obf: bootstrap.bld._koh
    static readonly method_1434: (arg0: number) => void = method_4610;

    // 854 obf: bootstrap.bld._koo
    static method_1427(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1435(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 854 obf: bootstrap.bld._kop
    static method_1435(
        arg0: number,
        arg1: boolean,
        arg2: number,
        arg3: boolean,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number
    ): undefined {
        if (!field_5306) {
            return;
        }
        if (!field_5297) {
            return;
        }
        if (field_5308) {
            field_5311 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1432(false);
            return;
        }
        if (method_4613(arg0, true)) {
            return;
        }
        const var1 = method_4614(SoundType.field_1459);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5317) {
                var1[var2]!.method_1043(2);
            }
        }
        if (field_5317 != null && field_5317.method_1027().method_1064() === arg0) {
            field_5317.start();
            field_5317 = null;
            field_5310 = arg0;
            return;
        }
        const var3 = method_4611(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1481: unknown }).field_1481;
        const var5 = (method_4606 as ((arg0: typeof var4) => { method_1025: () => number } | undefined) & typeof method_4606)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1040: (arg0: number) => void }).method_1040(
            arg1 === undefined || arg1 === false ? SubBussType.field_1134 : BussType.field_1464
        );
        (var5 as typeof var5 & { method_1028: (arg0: number) => void }).method_1028(arg2 / 255);
        (var5 as typeof var5 & { method_1031: (arg0: boolean, arg1: number) => void }).method_1031(false, 0);
        const var6 = {
            field_1474: var5,
            field_1480: SoundSystem,
            type: SoundType.field_1459
        };
        (
            var5 as typeof var5 & {
                method_1034: (arg0: { field_1474: { method_1025: () => number }; field_1480: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1034(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1029: (arg0: boolean) => void }).method_1029(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_982;
            const var9 = arg8 * MapConstants.field_982;
            (var5 as typeof var5 & { method_1036: (arg0: number, arg1: number) => void }).method_1036(var8, var9);
            const var10 = new method_4598(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1033: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 854 obf: bootstrap._kor
                                field_1474: { method_1035: () => { type: number } };
                                // 854 obf: bootstrap._uuu
                                field_1122: unknown;

                                // 854 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 854 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 854 obf: bootstrap._kag
                                method_1087: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 854 obf: bootstrap._kb
                                field_1377: unknown;
                                // 854 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 854 obf: bootstrap._jyz
                                field_1448: number;
                                // 854 obf: bootstrap._kpp
                                field_1475: Float32Array;
                                // 854 obf: bootstrap._kpr
                                field_1476: Float32Array;
                                // 854 obf: bootstrap._kpt
                                field_1477: Float32Array;
                                // 854 obf: bootstrap._kpv
                                field_1478: Float32Array;
                                // 854 obf: bootstrap.level
                                level: unknown;
                                // 854 obf: bootstrap._uuv
                                field_1123: boolean;
                                // 854 obf: bootstrap._uux
                                field_1124: number;
                                // 854 obf: bootstrap._uuz
                                field_1125: number;

                                // 854 obf: bootstrap._jzu
                                method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 854 obf: bootstrap._uvb
                                field_1126: unknown;
                                // 854 obf: bootstrap._kph
                                field_1479: boolean;

                                // 854 obf: bootstrap._jzt
                                method_1088: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 854 obf: bootstrap._kpf
                                field_1473: number[];
                            }
                        ) => void,
                        arg1: {
                            // 854 obf: bootstrap.bld.Z._kor
                            field_1474: unknown;
                            // 854 obf: bootstrap.bld.Z._koy
                            field_1469: number;
                            // 854 obf: bootstrap.bld.Z._kpa
                            field_1471: number;
                            // 854 obf: bootstrap.bld.Z._kpb
                            field_1470: number;
                            // 854 obf: bootstrap.bld.Z.level
                            level: number;
                            // 854 obf: bootstrap.bld.Z.width
                            width: number;
                            // 854 obf: bootstrap.bld.Z.length
                            length: number;
                            // 854 obf: bootstrap.bld.Z._kb
                            field_1377: number;
                            // 854 obf: bootstrap.bld.Z.maxDistance
                            maxDistance: number;
                            // 854 obf: bootstrap.bld.Z._kpd
                            field_1127: boolean;
                            // 854 obf: bootstrap.bld.Z._kpf
                            field_1473: unknown[];
                            // 854 obf: bootstrap.bld.Z._kph
                            field_1479: boolean;
                        }
                    ) => void;
                }
            ).method_1033(method_4600, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5310 = arg0;
        (method_4601 as ((arg0: typeof var5) => void) & typeof method_4601)(var5);
        if (method_4603 !== undefined) {
            method_4603(field_5310);
        }
    }

    // 854 obf: bootstrap.bld._kot
    static method_1436(arg0: number, arg1: number): undefined {
        if (!field_5306) {
            return;
        }
        if (!field_5297) {
            return;
        }
        const var1 = method_4611(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1481: unknown }).field_1481;
        const var3 = (method_4606 as ((arg0: typeof var2) => { method_1025: () => number } | undefined) & typeof method_4606)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1040: (arg0: number) => void }).method_1040(SubBussType.field_1134);
        (var3 as typeof var3 & { method_1028: (arg0: number) => void }).method_1028(arg1 / 255);
        (var3 as typeof var3 & { method_1031: (arg0: boolean, arg1: number) => void }).method_1031(false, 0);
        const var4 = {
            field_1474: var3,
            field_1480: SoundSystem,
            type: SoundType.field_1459
        };
        (
            var3 as typeof var3 & {
                method_1034: (arg0: { field_1474: { method_1025: () => number }; field_1480: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1034(var4);
        (var3 as typeof var3 & { method_1045: () => void }).method_1045();
        if (field_5317 !== null) {
            field_5317!.method_1043();
        }
        (field_5317 as
            | {
                  method_1025: () => number;
                  method_1027: () => { method_1064: () => unknown } | { method_1064: () => number };
                  start: () => void;
                  method_1043: () => void;
              }
            | { method_1025: () => number }
            | null
            | undefined) = var3;
        field_5318 = false;
        (method_4601 as ((arg0: typeof var3) => void) & typeof method_4601)(var3);
    }

    // 854 obf: bootstrap.bld._kov
    static method_1432(arg0: boolean): undefined {
        if (!field_5306) {
            return;
        }
        if (!field_5297) {
            return;
        }
        const var1 = method_4614(SoundType.field_1459);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1027().method_1064();
            var1[var2]!.method_1043(2);
            if (method_4602 !== undefined && arg0) {
                method_4602(
                    (
                        field_5322[var2]!.method_1027() as (
                            { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean }
                        ) & {
                            method_1064: () => unknown;
                        }
                    ).method_1064()
                );
            }
        }
        field_5310 = -1;
        field_5311 = -1;
    }

    // 854 obf: bootstrap.bld._kox
    static method_1437(arg0: number, arg1?: number): undefined {
        if (!field_5306) {
            return;
        }
        if (field_5308) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4614(SoundType.field_1459);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1044(150);
                }
            }
            field_5311 = field_5310;
            field_5310 = -1;
            const var3 = method_4611(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1481: unknown }).field_1481;
            const var5 = (method_4606 as ((arg0: typeof var4) => { method_1025: () => number } | undefined) & typeof method_4606)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1040: (arg0: number) => void }).method_1040(SubBussType.field_1134);
            (var5 as typeof var5 & { method_1028: (arg0: number) => void }).method_1028(1);
            (var5 as typeof var5 & { method_1031: (arg0: boolean, arg1: number) => void }).method_1031(false, 0);
            const var6 = {
                field_1474: var5,
                field_1480: SoundSystem,
                type: SoundType.field_1459
            };
            (
                var5 as typeof var5 & {
                    method_1034: (arg0: { field_1474: { method_1025: () => number }; field_1480: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1034(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5308 = true;
            field_5309 = var5;
            (method_4601 as ((arg0: typeof var5) => void) & typeof method_4601)(var5);
        }
    }

    // 854 obf: bootstrap.bld._kpj
    static method_1438(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._kms
            method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 854 obf: bootstrap._kmu
            method_1412: (
                arg0: unknown,
                arg1: {
                    field_1467: unknown;
                    method_1050: (arg0: number, arg1: boolean) => void;
                    method_1038: (arg0: unknown) => void;
                    method_1035: () => { type: unknown };
                    method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                    method_1051: () => unknown;
                    start: () => void;
                    method_1025: () => number;
                    method_1043: () => void;
                    method_1045: () => void;
                    method_1052: () => void;
                    method_1053: () => void;
                    method_1047: () => void;
                    method_1046: () => void;
                    method_1041: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 854 obf: bootstrap._kmy
            method_1413: (arg0: unknown) => undefined;

            // 854 obf: bootstrap._kmz
            method_1414: (arg0: unknown) => undefined;

            // 854 obf: bootstrap._knb
            method_1415: (arg0: unknown) => undefined;

            // 854 obf: bootstrap._knc
            method_1416: () => void;

            // 854 obf: bootstrap._kne
            method_1417: (arg0: boolean) => void;

            // 854 obf: bootstrap._kng
            method_1418: () => void;

            // 854 obf: bootstrap._knh
            method_1419: () => void;

            // 854 obf: bootstrap._knj
            method_1420: () => void;

            // 854 obf: bootstrap._knl
            method_1421: () => void;

            // 854 obf: bootstrap._knn
            method_1422: () => void;

            // 854 obf: bootstrap._kno
            method_1423: () => void;

            // 854 obf: bootstrap._knp
            method_1424: () => void;

            // 854 obf: bootstrap._bg
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 854 obf: bootstrap._ehu
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 854 obf: bootstrap._knq
            method_1425: (arg0: unknown, arg1: number) => void;

            // 854 obf: bootstrap._kns
            method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 854 obf: bootstrap._knt
            method_1395: (arg0?: unknown) => void;

            // 854 obf: bootstrap._pu
            service: (
                arg0: {
                    // 854 obf: bootstrap._kd
                    ready: () => unknown;

                    // 854 obf: bootstrap._ksz
                    method_1239: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ksx
                    method_1238: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._ktk
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 854 obf: bootstrap._koo
            method_1427: (arg0: number, arg1?: boolean) => void;

            // 854 obf: bootstrap._kob
            method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;

            // 854 obf: bootstrap._koc
            method_1429: (arg0?: {
                method_1035: () => { is3D: unknown; maxDistance: unknown };
                method_828: () => unknown;
                field_1467: unknown;
                start: () => void;
            }) => undefined;

            // 854 obf: bootstrap._kod
            method_1430: (arg0: number) => void;

            // 854 obf: bootstrap._kof
            method_1431: (arg0: boolean) => void;

            // 854 obf: bootstrap._kov
            method_1432: (arg0: boolean) => undefined;

            // 854 obf: bootstrap._kog
            method_1433: (arg0?: number[]) => undefined;

            // 854 obf: bootstrap._koh
            method_1434: (arg0: number) => undefined;

            // 854 obf: bootstrap._kop
            method_1435: (
                arg0: number,
                arg1: boolean,
                arg2: number,
                arg3: boolean,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number
            ) => undefined;

            // 854 obf: bootstrap._kot
            method_1436: (arg0: number, arg1: number) => undefined;

            // 854 obf: bootstrap._kox
            method_1437: (arg0: number, arg1?: number) => undefined;

            // 854 obf: bootstrap._kpj
            method_1438: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: unknown,
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;

            // 854 obf: bootstrap._kpm
            method_1439: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5?: number,
                arg6?: SoundBounds,
                arg7?: number[],
                arg8?: number,
                arg9?: number,
                arg10?: number
            ) => undefined;

            // 854 obf: bootstrap._kpx
            method_1440: (
                arg0:
                    | {
                          method_1038: (arg0: unknown) => void;
                          method_1035: () => { type: unknown };
                          method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                          field_1467: unknown;
                          method_1051: () => unknown;
                          start: () => void;
                          method_1025: () => number;
                          method_1043: () => void;
                          method_1045: () => void;
                          method_1052: () => void;
                          method_1053: () => void;
                          method_1047: () => void;
                          method_1046: () => void;
                          method_1041: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 854 obf: bootstrap._kpz
            method_1441: (arg0: unknown, arg1?: boolean) => undefined;

            // 854 obf: bootstrap._jg
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1025: () => number } | undefined {
        if (!field_5306) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, arg10!);
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1444;
        }
        if (arg6 !== SoundShape.field_1444) {
            if (!method_4605(field_5328, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0 || isNaN(arg10)) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1133;
        }
        const var1 = method_4611(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1481: unknown }).field_1481;
        const var3 = (method_4606 as ((arg0: typeof var2) => { method_1025: () => number } | undefined) & typeof method_4606)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1040: (arg0: unknown) => void }).method_1040(arg4);
        (
            var3 as typeof var3 & {
                method_1038: (arg0: {
                    // 854 obf: bootstrap._kms
                    method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 854 obf: bootstrap._kmu
                    method_1412: (
                        arg0: unknown,
                        arg1: {
                            field_1467: unknown;
                            method_1050: (arg0: number, arg1: boolean) => void;
                            method_1038: (arg0: unknown) => void;
                            method_1035: () => { type: unknown };
                            method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                            method_1051: () => unknown;
                            start: () => void;
                            method_1025: () => number;
                            method_1043: () => void;
                            method_1045: () => void;
                            method_1052: () => void;
                            method_1053: () => void;
                            method_1047: () => void;
                            method_1046: () => void;
                            method_1041: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 854 obf: bootstrap._kmy
                    method_1413: (arg0: unknown) => undefined;

                    // 854 obf: bootstrap._kmz
                    method_1414: (arg0: unknown) => undefined;

                    // 854 obf: bootstrap._knb
                    method_1415: (arg0: unknown) => undefined;

                    // 854 obf: bootstrap._knc
                    method_1416: () => void;

                    // 854 obf: bootstrap._kne
                    method_1417: (arg0: boolean) => void;

                    // 854 obf: bootstrap._kng
                    method_1418: () => void;

                    // 854 obf: bootstrap._knh
                    method_1419: () => void;

                    // 854 obf: bootstrap._knj
                    method_1420: () => void;

                    // 854 obf: bootstrap._knl
                    method_1421: () => void;

                    // 854 obf: bootstrap._knn
                    method_1422: () => void;

                    // 854 obf: bootstrap._kno
                    method_1423: () => void;

                    // 854 obf: bootstrap._knp
                    method_1424: () => void;

                    // 854 obf: bootstrap._bg
                    method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 854 obf: bootstrap._ehu
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 854 obf: bootstrap._knq
                    method_1425: (arg0: unknown, arg1: number) => void;

                    // 854 obf: bootstrap._kns
                    method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 854 obf: bootstrap._knt
                    method_1395: (arg0?: unknown) => void;

                    // 854 obf: bootstrap._pu
                    service: (
                        arg0: {
                            // 854 obf: bootstrap._kd
                            ready: () => unknown;

                            // 854 obf: bootstrap._ksz
                            method_1239: (arg0: Float32Array) => void;

                            // 854 obf: bootstrap._ksx
                            method_1238: (arg0: Float32Array) => void;

                            // 854 obf: bootstrap._ktk
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 854 obf: bootstrap._koo
                    method_1427: (arg0: number, arg1?: boolean) => void;

                    // 854 obf: bootstrap._kob
                    method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;

                    // 854 obf: bootstrap._koc
                    method_1429: (arg0?: {
                        method_1035: () => { is3D: unknown; maxDistance: unknown };
                        method_828: () => unknown;
                        field_1467: unknown;
                        start: () => void;
                    }) => undefined;

                    // 854 obf: bootstrap._kod
                    method_1430: (arg0: number) => void;

                    // 854 obf: bootstrap._kof
                    method_1431: (arg0: boolean) => void;

                    // 854 obf: bootstrap._kov
                    method_1432: (arg0: boolean) => undefined;

                    // 854 obf: bootstrap._kog
                    method_1433: (arg0?: number[]) => undefined;

                    // 854 obf: bootstrap._koh
                    method_1434: (arg0: number) => undefined;

                    // 854 obf: bootstrap._kop
                    method_1435: (
                        arg0: number,
                        arg1: boolean,
                        arg2: number,
                        arg3: boolean,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number
                    ) => undefined;

                    // 854 obf: bootstrap._kot
                    method_1436: (arg0: number, arg1: number) => undefined;

                    // 854 obf: bootstrap._kox
                    method_1437: (arg0: number, arg1?: number) => undefined;

                    // 854 obf: bootstrap._kpj
                    method_1438: (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown,
                        arg6: number,
                        arg7: SoundBounds,
                        arg8: number[],
                        arg9: number,
                        arg10?: number
                    ) => undefined;

                    // 854 obf: bootstrap._kpm
                    method_1439: (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5?: number,
                        arg6?: SoundBounds,
                        arg7?: number[],
                        arg8?: number,
                        arg9?: number,
                        arg10?: number
                    ) => undefined;

                    // 854 obf: bootstrap._kpx
                    method_1440: (
                        arg0:
                            | {
                                  method_1038: (arg0: unknown) => void;
                                  method_1035: () => { type: unknown };
                                  method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                  field_1467: unknown;
                                  method_1051: () => unknown;
                                  start: () => void;
                                  method_1025: () => number;
                                  method_1043: () => void;
                                  method_1045: () => void;
                                  method_1052: () => void;
                                  method_1053: () => void;
                                  method_1047: () => void;
                                  method_1046: () => void;
                                  method_1041: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 854 obf: bootstrap._kpz
                    method_1441: (arg0: unknown, arg1?: boolean) => undefined;

                    // 854 obf: bootstrap._jg
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                }) => void;
            }
        ).method_1038(arg5);
        if (arg6 !== SoundShape.field_1444) {
            (var3 as typeof var3 & { method_1029: (arg0: boolean) => void }).method_1029(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1377 * MapConstants.field_982 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_982 : 0;
            (var3 as typeof var3 & { method_1036: (arg0: number, arg1: number) => void }).method_1036(var4, var5);
            if (arg6 === SoundShape.field_1440) {
                const var6: {
                    // 854 obf: bootstrap.bld.Z._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.Z._koy
                    field_1469: number;
                    // 854 obf: bootstrap.bld.Z._kpa
                    field_1471: number;
                    // 854 obf: bootstrap.bld.Z._kpb
                    field_1470: number;
                    // 854 obf: bootstrap.bld.Z.level
                    level: number;
                    // 854 obf: bootstrap.bld.Z.width
                    width: number;
                    // 854 obf: bootstrap.bld.Z.length
                    length: number;
                    // 854 obf: bootstrap.bld.Z._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.Z.maxDistance
                    maxDistance: number;
                    // 854 obf: bootstrap.bld.Z._kpd
                    field_1127: boolean;
                    // 854 obf: bootstrap.bld.Z._kpf
                    field_1473: unknown[];
                    // 854 obf: bootstrap.bld.Z._kph
                    field_1479: boolean;
                } = new (
                    method_4598 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 854 obf: bootstrap.bld.Z._kor
                        field_1474: unknown;
                        // 854 obf: bootstrap.bld.Z._koy
                        field_1469: number;
                        // 854 obf: bootstrap.bld.Z._kpa
                        field_1471: number;
                        // 854 obf: bootstrap.bld.Z._kpb
                        field_1470: number;
                        // 854 obf: bootstrap.bld.Z.level
                        level: number;
                        // 854 obf: bootstrap.bld.Z.width
                        width: number;
                        // 854 obf: bootstrap.bld.Z.length
                        length: number;
                        // 854 obf: bootstrap.bld.Z._kb
                        field_1377: number;
                        // 854 obf: bootstrap.bld.Z.maxDistance
                        maxDistance: number;
                        // 854 obf: bootstrap.bld.Z._kpd
                        field_1127: boolean;
                        // 854 obf: bootstrap.bld.Z._kpf
                        field_1473: unknown[];
                        // 854 obf: bootstrap.bld.Z._kph
                        field_1479: boolean;
                    }) &
                        typeof method_4598
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1033: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 854 obf: bootstrap._kor
                                    field_1474: { method_1035: () => { type: number } };
                                    // 854 obf: bootstrap._uuu
                                    field_1122: unknown;

                                    // 854 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap._kag
                                    method_1087: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 854 obf: bootstrap._kb
                                    field_1377: unknown;
                                    // 854 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 854 obf: bootstrap._jyz
                                    field_1448: number;
                                    // 854 obf: bootstrap._kpp
                                    field_1475: Float32Array;
                                    // 854 obf: bootstrap._kpr
                                    field_1476: Float32Array;
                                    // 854 obf: bootstrap._kpt
                                    field_1477: Float32Array;
                                    // 854 obf: bootstrap._kpv
                                    field_1478: Float32Array;
                                    // 854 obf: bootstrap.level
                                    level: unknown;
                                    // 854 obf: bootstrap._uuv
                                    field_1123: boolean;
                                    // 854 obf: bootstrap._uux
                                    field_1124: number;
                                    // 854 obf: bootstrap._uuz
                                    field_1125: number;

                                    // 854 obf: bootstrap._jzu
                                    method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 854 obf: bootstrap._uvb
                                    field_1126: unknown;
                                    // 854 obf: bootstrap._kph
                                    field_1479: boolean;

                                    // 854 obf: bootstrap._jzt
                                    method_1088: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 854 obf: bootstrap._kpf
                                    field_1473: number[];
                                }
                            ) => void,
                            arg1: {
                                // 854 obf: bootstrap.bld.Z._kor
                                field_1474: unknown;
                                // 854 obf: bootstrap.bld.Z._koy
                                field_1469: number;
                                // 854 obf: bootstrap.bld.Z._kpa
                                field_1471: number;
                                // 854 obf: bootstrap.bld.Z._kpb
                                field_1470: number;
                                // 854 obf: bootstrap.bld.Z.level
                                level: number;
                                // 854 obf: bootstrap.bld.Z.width
                                width: number;
                                // 854 obf: bootstrap.bld.Z.length
                                length: number;
                                // 854 obf: bootstrap.bld.Z._kb
                                field_1377: number;
                                // 854 obf: bootstrap.bld.Z.maxDistance
                                maxDistance: number;
                                // 854 obf: bootstrap.bld.Z._kpd
                                field_1127: boolean;
                                // 854 obf: bootstrap.bld.Z._kpf
                                field_1473: unknown[];
                                // 854 obf: bootstrap.bld.Z._kph
                                field_1479: boolean;
                            }
                        ) => void;
                    }
                ).method_1033(method_4600, var6);
            } else if (arg6 === SoundShape.field_1441) {
                const var7: {
                    // 854 obf: bootstrap.bld.Z._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.Z._koy
                    field_1469: number;
                    // 854 obf: bootstrap.bld.Z._kpa
                    field_1471: number;
                    // 854 obf: bootstrap.bld.Z._kpb
                    field_1470: number;
                    // 854 obf: bootstrap.bld.Z.level
                    level: number;
                    // 854 obf: bootstrap.bld.Z.width
                    width: number;
                    // 854 obf: bootstrap.bld.Z.length
                    length: number;
                    // 854 obf: bootstrap.bld.Z._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.Z.maxDistance
                    maxDistance: number;
                    // 854 obf: bootstrap.bld.Z._kpd
                    field_1127: boolean;
                    // 854 obf: bootstrap.bld.Z._kpf
                    field_1473: unknown[];
                    // 854 obf: bootstrap.bld.Z._kph
                    field_1479: boolean;
                } = new (
                    method_4598 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 854 obf: bootstrap.bld.Z._kor
                        field_1474: unknown;
                        // 854 obf: bootstrap.bld.Z._koy
                        field_1469: number;
                        // 854 obf: bootstrap.bld.Z._kpa
                        field_1471: number;
                        // 854 obf: bootstrap.bld.Z._kpb
                        field_1470: number;
                        // 854 obf: bootstrap.bld.Z.level
                        level: number;
                        // 854 obf: bootstrap.bld.Z.width
                        width: number;
                        // 854 obf: bootstrap.bld.Z.length
                        length: number;
                        // 854 obf: bootstrap.bld.Z._kb
                        field_1377: number;
                        // 854 obf: bootstrap.bld.Z.maxDistance
                        maxDistance: number;
                        // 854 obf: bootstrap.bld.Z._kpd
                        field_1127: boolean;
                        // 854 obf: bootstrap.bld.Z._kpf
                        field_1473: unknown[];
                        // 854 obf: bootstrap.bld.Z._kph
                        field_1479: boolean;
                    }) &
                        typeof method_4598
                )(var3, arg8, arg9, arg7);
                var7.field_1479 = false;
                (
                    var3 as typeof var3 & {
                        method_1033: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 854 obf: bootstrap._uuu
                                    field_1122: unknown;

                                    // 854 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 854 obf: bootstrap._koy
                                    field_1469: number;
                                    // 854 obf: bootstrap._kpb
                                    field_1470: number;
                                    // 854 obf: bootstrap._kpa
                                    field_1471: unknown;
                                    // 854 obf: bootstrap._kb
                                    field_1377: number;
                                    // 854 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 854 obf: bootstrap.width
                                    width: number;
                                    // 854 obf: bootstrap.length
                                    length: number;

                                    // 854 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap._kag
                                    method_1087: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 854 obf: bootstrap._jyz
                                    field_1448: number;
                                    // 854 obf: bootstrap._kpo
                                    field_1472: Float32Array;
                                    // 854 obf: bootstrap.level
                                    level: unknown;
                                    // 854 obf: bootstrap._uuv
                                    field_1123: boolean;
                                    // 854 obf: bootstrap._uux
                                    field_1124: number;
                                    // 854 obf: bootstrap._uuz
                                    field_1125: number;

                                    // 854 obf: bootstrap._jzu
                                    method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 854 obf: bootstrap._uvb
                                    field_1126: unknown;
                                    // 854 obf: bootstrap._kpf
                                    field_1473: number[];
                                }
                            ) => void,
                            arg1: {
                                // 854 obf: bootstrap.bld.Z._kor
                                field_1474: unknown;
                                // 854 obf: bootstrap.bld.Z._koy
                                field_1469: number;
                                // 854 obf: bootstrap.bld.Z._kpa
                                field_1471: number;
                                // 854 obf: bootstrap.bld.Z._kpb
                                field_1470: number;
                                // 854 obf: bootstrap.bld.Z.level
                                level: number;
                                // 854 obf: bootstrap.bld.Z.width
                                width: number;
                                // 854 obf: bootstrap.bld.Z.length
                                length: number;
                                // 854 obf: bootstrap.bld.Z._kb
                                field_1377: number;
                                // 854 obf: bootstrap.bld.Z.maxDistance
                                maxDistance: number;
                                // 854 obf: bootstrap.bld.Z._kpd
                                field_1127: boolean;
                                // 854 obf: bootstrap.bld.Z._kpf
                                field_1473: unknown[];
                                // 854 obf: bootstrap.bld.Z._kph
                                field_1479: boolean;
                            }
                        ) => void;
                    }
                ).method_1033(method_4599, var7);
            } else if (arg6 === SoundShape.field_1442) {
                const var8: {
                    // 854 obf: bootstrap.bld.Z._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.Z._koy
                    field_1469: number;
                    // 854 obf: bootstrap.bld.Z._kpa
                    field_1471: number;
                    // 854 obf: bootstrap.bld.Z._kpb
                    field_1470: number;
                    // 854 obf: bootstrap.bld.Z.level
                    level: number;
                    // 854 obf: bootstrap.bld.Z.width
                    width: number;
                    // 854 obf: bootstrap.bld.Z.length
                    length: number;
                    // 854 obf: bootstrap.bld.Z._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.Z.maxDistance
                    maxDistance: number;
                    // 854 obf: bootstrap.bld.Z._kpd
                    field_1127: boolean;
                    // 854 obf: bootstrap.bld.Z._kpf
                    field_1473: unknown[];
                    // 854 obf: bootstrap.bld.Z._kph
                    field_1479: boolean;
                } = new (
                    method_4598 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 854 obf: bootstrap.bld.Z._kor
                        field_1474: unknown;
                        // 854 obf: bootstrap.bld.Z._koy
                        field_1469: number;
                        // 854 obf: bootstrap.bld.Z._kpa
                        field_1471: number;
                        // 854 obf: bootstrap.bld.Z._kpb
                        field_1470: number;
                        // 854 obf: bootstrap.bld.Z.level
                        level: number;
                        // 854 obf: bootstrap.bld.Z.width
                        width: number;
                        // 854 obf: bootstrap.bld.Z.length
                        length: number;
                        // 854 obf: bootstrap.bld.Z._kb
                        field_1377: number;
                        // 854 obf: bootstrap.bld.Z.maxDistance
                        maxDistance: number;
                        // 854 obf: bootstrap.bld.Z._kpd
                        field_1127: boolean;
                        // 854 obf: bootstrap.bld.Z._kpf
                        field_1473: unknown[];
                        // 854 obf: bootstrap.bld.Z._kph
                        field_1479: boolean;
                    }) &
                        typeof method_4598
                )(var3, arg8, arg9, arg7);
                var8.field_1127 = false;
                (
                    var3 as typeof var3 & {
                        method_1033: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 854 obf: bootstrap._kor
                                    field_1474: { method_1035: () => { type: number } };
                                    // 854 obf: bootstrap._uuu
                                    field_1122: unknown;

                                    // 854 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap._kag
                                    method_1087: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 854 obf: bootstrap._kb
                                    field_1377: unknown;
                                    // 854 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 854 obf: bootstrap._jyz
                                    field_1448: number;
                                    // 854 obf: bootstrap._kpp
                                    field_1475: Float32Array;
                                    // 854 obf: bootstrap._kpr
                                    field_1476: Float32Array;
                                    // 854 obf: bootstrap._kpt
                                    field_1477: Float32Array;
                                    // 854 obf: bootstrap._kpv
                                    field_1478: Float32Array;
                                    // 854 obf: bootstrap.level
                                    level: unknown;
                                    // 854 obf: bootstrap._uuv
                                    field_1123: boolean;
                                    // 854 obf: bootstrap._uux
                                    field_1124: number;
                                    // 854 obf: bootstrap._uuz
                                    field_1125: number;

                                    // 854 obf: bootstrap._jzu
                                    method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 854 obf: bootstrap._uvb
                                    field_1126: unknown;
                                    // 854 obf: bootstrap._kph
                                    field_1479: boolean;

                                    // 854 obf: bootstrap._jzt
                                    method_1088: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 854 obf: bootstrap._kpf
                                    field_1473: number[];
                                }
                            ) => void,
                            arg1: {
                                // 854 obf: bootstrap.bld.Z._kor
                                field_1474: unknown;
                                // 854 obf: bootstrap.bld.Z._koy
                                field_1469: number;
                                // 854 obf: bootstrap.bld.Z._kpa
                                field_1471: number;
                                // 854 obf: bootstrap.bld.Z._kpb
                                field_1470: number;
                                // 854 obf: bootstrap.bld.Z.level
                                level: number;
                                // 854 obf: bootstrap.bld.Z.width
                                width: number;
                                // 854 obf: bootstrap.bld.Z.length
                                length: number;
                                // 854 obf: bootstrap.bld.Z._kb
                                field_1377: number;
                                // 854 obf: bootstrap.bld.Z.maxDistance
                                maxDistance: number;
                                // 854 obf: bootstrap.bld.Z._kpd
                                field_1127: boolean;
                                // 854 obf: bootstrap.bld.Z._kpf
                                field_1473: unknown[];
                                // 854 obf: bootstrap.bld.Z._kph
                                field_1479: boolean;
                            }
                        ) => void;
                    }
                ).method_1033(method_4600, var8);
            } else if (arg6 === SoundShape.field_1443) {
                const var9: {
                    // 854 obf: bootstrap.bld.Z._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.Z._koy
                    field_1469: number;
                    // 854 obf: bootstrap.bld.Z._kpa
                    field_1471: number;
                    // 854 obf: bootstrap.bld.Z._kpb
                    field_1470: number;
                    // 854 obf: bootstrap.bld.Z.level
                    level: number;
                    // 854 obf: bootstrap.bld.Z.width
                    width: number;
                    // 854 obf: bootstrap.bld.Z.length
                    length: number;
                    // 854 obf: bootstrap.bld.Z._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.Z.maxDistance
                    maxDistance: number;
                    // 854 obf: bootstrap.bld.Z._kpd
                    field_1127: boolean;
                    // 854 obf: bootstrap.bld.Z._kpf
                    field_1473: unknown[];
                    // 854 obf: bootstrap.bld.Z._kph
                    field_1479: boolean;
                } = new (
                    method_4598 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 854 obf: bootstrap.bld.Z._kor
                        field_1474: unknown;
                        // 854 obf: bootstrap.bld.Z._koy
                        field_1469: number;
                        // 854 obf: bootstrap.bld.Z._kpa
                        field_1471: number;
                        // 854 obf: bootstrap.bld.Z._kpb
                        field_1470: number;
                        // 854 obf: bootstrap.bld.Z.level
                        level: number;
                        // 854 obf: bootstrap.bld.Z.width
                        width: number;
                        // 854 obf: bootstrap.bld.Z.length
                        length: number;
                        // 854 obf: bootstrap.bld.Z._kb
                        field_1377: number;
                        // 854 obf: bootstrap.bld.Z.maxDistance
                        maxDistance: number;
                        // 854 obf: bootstrap.bld.Z._kpd
                        field_1127: boolean;
                        // 854 obf: bootstrap.bld.Z._kpf
                        field_1473: unknown[];
                        // 854 obf: bootstrap.bld.Z._kph
                        field_1479: boolean;
                    }) &
                        typeof method_4598
                )(var3, arg8, arg9, arg7);
                var9.field_1479 = false;
                var9.field_1127 = false;
                (
                    var3 as typeof var3 & {
                        method_1033: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 854 obf: bootstrap._uuu
                                    field_1122: unknown;

                                    // 854 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 854 obf: bootstrap._koy
                                    field_1469: number;
                                    // 854 obf: bootstrap._kpb
                                    field_1470: number;
                                    // 854 obf: bootstrap._kpa
                                    field_1471: unknown;
                                    // 854 obf: bootstrap._kb
                                    field_1377: number;
                                    // 854 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 854 obf: bootstrap.width
                                    width: number;
                                    // 854 obf: bootstrap.length
                                    length: number;

                                    // 854 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 854 obf: bootstrap._kag
                                    method_1087: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 854 obf: bootstrap._jyz
                                    field_1448: number;
                                    // 854 obf: bootstrap._kpo
                                    field_1472: Float32Array;
                                    // 854 obf: bootstrap.level
                                    level: unknown;
                                    // 854 obf: bootstrap._uuv
                                    field_1123: boolean;
                                    // 854 obf: bootstrap._uux
                                    field_1124: number;
                                    // 854 obf: bootstrap._uuz
                                    field_1125: number;

                                    // 854 obf: bootstrap._jzu
                                    method_1089: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 854 obf: bootstrap._uvb
                                    field_1126: unknown;
                                    // 854 obf: bootstrap._kpf
                                    field_1473: number[];
                                }
                            ) => void,
                            arg1: {
                                // 854 obf: bootstrap.bld.Z._kor
                                field_1474: unknown;
                                // 854 obf: bootstrap.bld.Z._koy
                                field_1469: number;
                                // 854 obf: bootstrap.bld.Z._kpa
                                field_1471: number;
                                // 854 obf: bootstrap.bld.Z._kpb
                                field_1470: number;
                                // 854 obf: bootstrap.bld.Z.level
                                level: number;
                                // 854 obf: bootstrap.bld.Z.width
                                width: number;
                                // 854 obf: bootstrap.bld.Z.length
                                length: number;
                                // 854 obf: bootstrap.bld.Z._kb
                                field_1377: number;
                                // 854 obf: bootstrap.bld.Z.maxDistance
                                maxDistance: number;
                                // 854 obf: bootstrap.bld.Z._kpd
                                field_1127: boolean;
                                // 854 obf: bootstrap.bld.Z._kpf
                                field_1473: unknown[];
                                // 854 obf: bootstrap.bld.Z._kph
                                field_1479: boolean;
                            }
                        ) => void;
                    }
                ).method_1033(method_4599, var9);
            }
        }
        (var3 as typeof var3 & { method_1028: (arg0: number) => void }).method_1028(arg3 / 255);
        (var3 as typeof var3 & { method_1037: (arg0: number) => void }).method_1037(arg10 / 255);
        (var3 as typeof var3 & { method_1031: (arg0: boolean, arg1: number) => void }).method_1031(
            arg2 > 1 || arg2 < 0,
            arg2 > 0 ? arg2 - 1 : arg2
        );
        (
            var3 as typeof var3 & {
                method_1034: (arg0: {
                    // 854 obf: bootstrap.bld.c._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.c._kos
                    field_1480: {
                        method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1412: (
                            arg0: unknown,
                            arg1: {
                                field_1467: unknown;
                                method_1050: (arg0: number, arg1: boolean) => void;
                                method_1038: (arg0: {
                                    method_1411: unknown;
                                    method_1412: unknown;
                                    method_1413: unknown;
                                    method_1414: unknown;
                                    method_1415: unknown;
                                    method_1416: unknown;
                                    method_1417: unknown;
                                    method_1418: unknown;
                                    method_1419: unknown;
                                    method_1420: unknown;
                                    method_1421: unknown;
                                    method_1422: unknown;
                                    method_1423: unknown;
                                    method_1424: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1425: unknown;
                                    method_1426: unknown;
                                    method_1395: unknown;
                                    service: unknown;
                                    method_1427: unknown;
                                    method_1428: unknown;
                                    method_1429: unknown;
                                    method_1430: unknown;
                                    method_1431: unknown;
                                    method_1432: unknown;
                                    method_1433: unknown;
                                    method_1434: unknown;
                                    method_1435: unknown;
                                    method_1436: unknown;
                                    method_1437: unknown;
                                    method_1438: unknown;
                                    method_1439: unknown;
                                    method_1440: unknown;
                                    method_1441: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1035: () => { type: unknown };
                                method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                method_1051: () => unknown;
                                start: () => void;
                                method_1025: () => number;
                                method_1043: () => void;
                                method_1045: () => void;
                                method_1052: () => void;
                                method_1053: () => void;
                                method_1047: () => void;
                                method_1046: () => void;
                                method_1041: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1413: (arg0: unknown) => undefined;
                        method_1414: (arg0: unknown) => undefined;
                        method_1415: (arg0: unknown) => undefined;
                        method_1416: () => void;
                        method_1417: (arg0: boolean) => void;
                        method_1418: () => void;
                        method_1419: () => void;
                        method_1420: () => void;
                        method_1421: () => void;
                        method_1422: () => void;
                        method_1423: () => void;
                        method_1424: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1425: (arg0: unknown, arg1: number) => void;
                        method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1395: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 854 obf: bootstrap._kd
                                ready: () => unknown;

                                // 854 obf: bootstrap._ksz
                                method_1239: (arg0: Float32Array) => void;

                                // 854 obf: bootstrap._ksx
                                method_1238: (arg0: Float32Array) => void;

                                // 854 obf: bootstrap._ktk
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1427: (arg0: number, arg1?: boolean) => void;
                        method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
                        method_1429: (arg0?: {
                            method_1035: () => { is3D: unknown; maxDistance: unknown };
                            method_828: () => unknown;
                            field_1467: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1430: (arg0: number) => void;
                        method_1431: (arg0: boolean) => void;
                        method_1432: (arg0: boolean) => undefined;
                        method_1433: (arg0?: number[]) => undefined;
                        method_1434: (arg0: number) => undefined;
                        method_1435: (
                            arg0: number,
                            arg1: boolean,
                            arg2: number,
                            arg3: boolean,
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: number
                        ) => undefined;
                        method_1436: (arg0: number, arg1: number) => undefined;
                        method_1437: (arg0: number, arg1?: number) => undefined;
                        method_1438: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1413: (arg0: unknown) => unknown;
                                method_1414: (arg0: unknown) => unknown;
                                method_1415: (arg0: unknown) => unknown;
                                method_1416: () => unknown;
                                method_1417: (arg0: unknown) => unknown;
                                method_1418: () => unknown;
                                method_1419: () => unknown;
                                method_1420: () => unknown;
                                method_1421: () => unknown;
                                method_1422: () => unknown;
                                method_1423: () => unknown;
                                method_1424: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1425: (arg0: unknown, arg1: unknown) => unknown;
                                method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1395: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1428: (arg0?: unknown) => unknown;
                                method_1429: (arg0?: unknown) => unknown;
                                method_1430: (arg0: unknown) => unknown;
                                method_1431: (arg0: unknown) => unknown;
                                method_1432: (arg0: unknown) => unknown;
                                method_1433: (arg0?: unknown) => unknown;
                                method_1434: (arg0: unknown) => unknown;
                                method_1435: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown
                                ) => unknown;
                                method_1436: (arg0: unknown, arg1: unknown) => unknown;
                                method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1438: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10?: unknown
                                ) => unknown;
                                method_1439: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5?: unknown,
                                    arg6?: unknown,
                                    arg7?: unknown,
                                    arg8?: unknown,
                                    arg9?: unknown,
                                    arg10?: unknown
                                ) => unknown;
                                method_1440: (arg0: unknown) => unknown;
                                method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1439: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5?: number,
                            arg6?: SoundBounds,
                            arg7?: number[],
                            arg8?: number,
                            arg9?: number,
                            arg10?: number
                        ) => undefined;
                        method_1440: (
                            arg0:
                                | {
                                      method_1038: (arg0: {
                                          method_1411: unknown;
                                          method_1412: unknown;
                                          method_1413: unknown;
                                          method_1414: unknown;
                                          method_1415: unknown;
                                          method_1416: unknown;
                                          method_1417: unknown;
                                          method_1418: unknown;
                                          method_1419: unknown;
                                          method_1420: unknown;
                                          method_1421: unknown;
                                          method_1422: unknown;
                                          method_1423: unknown;
                                          method_1424: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1425: unknown;
                                          method_1426: unknown;
                                          method_1395: unknown;
                                          service: unknown;
                                          method_1427: unknown;
                                          method_1428: unknown;
                                          method_1429: unknown;
                                          method_1430: unknown;
                                          method_1431: unknown;
                                          method_1432: unknown;
                                          method_1433: unknown;
                                          method_1434: unknown;
                                          method_1435: unknown;
                                          method_1436: unknown;
                                          method_1437: unknown;
                                          method_1438: unknown;
                                          method_1439: unknown;
                                          method_1440: unknown;
                                          method_1441: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1035: () => { type: unknown };
                                      method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                      field_1467: unknown;
                                      method_1051: () => unknown;
                                      start: () => void;
                                      method_1025: () => number;
                                      method_1043: () => void;
                                      method_1045: () => void;
                                      method_1052: () => void;
                                      method_1053: () => void;
                                      method_1047: () => void;
                                      method_1046: () => void;
                                      method_1041: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 854 obf: bootstrap.bld.c.type
                    type: unknown;
                    // 854 obf: bootstrap.bld.c._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1034(
            new (
                method_4615 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 854 obf: bootstrap.bld.c._kor
                    field_1474: unknown;
                    // 854 obf: bootstrap.bld.c._kos
                    field_1480: {
                        method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1412: (
                            arg0: unknown,
                            arg1: {
                                field_1467: unknown;
                                method_1050: (arg0: number, arg1: boolean) => void;
                                method_1038: (arg0: {
                                    method_1411: unknown;
                                    method_1412: unknown;
                                    method_1413: unknown;
                                    method_1414: unknown;
                                    method_1415: unknown;
                                    method_1416: unknown;
                                    method_1417: unknown;
                                    method_1418: unknown;
                                    method_1419: unknown;
                                    method_1420: unknown;
                                    method_1421: unknown;
                                    method_1422: unknown;
                                    method_1423: unknown;
                                    method_1424: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1425: unknown;
                                    method_1426: unknown;
                                    method_1395: unknown;
                                    service: unknown;
                                    method_1427: unknown;
                                    method_1428: unknown;
                                    method_1429: unknown;
                                    method_1430: unknown;
                                    method_1431: unknown;
                                    method_1432: unknown;
                                    method_1433: unknown;
                                    method_1434: unknown;
                                    method_1435: unknown;
                                    method_1436: unknown;
                                    method_1437: unknown;
                                    method_1438: unknown;
                                    method_1439: unknown;
                                    method_1440: unknown;
                                    method_1441: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1035: () => { type: unknown };
                                method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                method_1051: () => unknown;
                                start: () => void;
                                method_1025: () => number;
                                method_1043: () => void;
                                method_1045: () => void;
                                method_1052: () => void;
                                method_1053: () => void;
                                method_1047: () => void;
                                method_1046: () => void;
                                method_1041: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1413: (arg0: unknown) => undefined;
                        method_1414: (arg0: unknown) => undefined;
                        method_1415: (arg0: unknown) => undefined;
                        method_1416: () => void;
                        method_1417: (arg0: boolean) => void;
                        method_1418: () => void;
                        method_1419: () => void;
                        method_1420: () => void;
                        method_1421: () => void;
                        method_1422: () => void;
                        method_1423: () => void;
                        method_1424: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1425: (arg0: unknown, arg1: number) => void;
                        method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1395: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 854 obf: bootstrap._kd
                                ready: () => unknown;

                                // 854 obf: bootstrap._ksz
                                method_1239: (arg0: Float32Array) => void;

                                // 854 obf: bootstrap._ksx
                                method_1238: (arg0: Float32Array) => void;

                                // 854 obf: bootstrap._ktk
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1427: (arg0: number, arg1?: boolean) => void;
                        method_1428: (arg0?: { method_1035: () => { type: unknown }; method_1043: () => void }) => undefined;
                        method_1429: (arg0?: {
                            method_1035: () => { is3D: unknown; maxDistance: unknown };
                            method_828: () => unknown;
                            field_1467: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1430: (arg0: number) => void;
                        method_1431: (arg0: boolean) => void;
                        method_1432: (arg0: boolean) => undefined;
                        method_1433: (arg0?: number[]) => undefined;
                        method_1434: (arg0: number) => undefined;
                        method_1435: (
                            arg0: number,
                            arg1: boolean,
                            arg2: number,
                            arg3: boolean,
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: number
                        ) => undefined;
                        method_1436: (arg0: number, arg1: number) => undefined;
                        method_1437: (arg0: number, arg1?: number) => undefined;
                        method_1438: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1411: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1412: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1413: (arg0: unknown) => unknown;
                                method_1414: (arg0: unknown) => unknown;
                                method_1415: (arg0: unknown) => unknown;
                                method_1416: () => unknown;
                                method_1417: (arg0: unknown) => unknown;
                                method_1418: () => unknown;
                                method_1419: () => unknown;
                                method_1420: () => unknown;
                                method_1421: () => unknown;
                                method_1422: () => unknown;
                                method_1423: () => unknown;
                                method_1424: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1425: (arg0: unknown, arg1: unknown) => unknown;
                                method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1395: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1427: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1428: (arg0?: unknown) => unknown;
                                method_1429: (arg0?: unknown) => unknown;
                                method_1430: (arg0: unknown) => unknown;
                                method_1431: (arg0: unknown) => unknown;
                                method_1432: (arg0: unknown) => unknown;
                                method_1433: (arg0?: unknown) => unknown;
                                method_1434: (arg0: unknown) => unknown;
                                method_1435: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown
                                ) => unknown;
                                method_1436: (arg0: unknown, arg1: unknown) => unknown;
                                method_1437: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1438: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5: unknown,
                                    arg6: unknown,
                                    arg7: unknown,
                                    arg8: unknown,
                                    arg9: unknown,
                                    arg10?: unknown
                                ) => unknown;
                                method_1439: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5?: unknown,
                                    arg6?: unknown,
                                    arg7?: unknown,
                                    arg8?: unknown,
                                    arg9?: unknown,
                                    arg10?: unknown
                                ) => unknown;
                                method_1440: (arg0: unknown) => unknown;
                                method_1441: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1439: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5?: number,
                            arg6?: SoundBounds,
                            arg7?: number[],
                            arg8?: number,
                            arg9?: number,
                            arg10?: number
                        ) => undefined;
                        method_1440: (
                            arg0:
                                | {
                                      method_1038: (arg0: {
                                          method_1411: unknown;
                                          method_1412: unknown;
                                          method_1413: unknown;
                                          method_1414: unknown;
                                          method_1415: unknown;
                                          method_1416: unknown;
                                          method_1417: unknown;
                                          method_1418: unknown;
                                          method_1419: unknown;
                                          method_1420: unknown;
                                          method_1421: unknown;
                                          method_1422: unknown;
                                          method_1423: unknown;
                                          method_1424: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1425: unknown;
                                          method_1426: unknown;
                                          method_1395: unknown;
                                          service: unknown;
                                          method_1427: unknown;
                                          method_1428: unknown;
                                          method_1429: unknown;
                                          method_1430: unknown;
                                          method_1431: unknown;
                                          method_1432: unknown;
                                          method_1433: unknown;
                                          method_1434: unknown;
                                          method_1435: unknown;
                                          method_1436: unknown;
                                          method_1437: unknown;
                                          method_1438: unknown;
                                          method_1439: unknown;
                                          method_1440: unknown;
                                          method_1441: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1035: () => { type: unknown };
                                      method_1027: () => { method_1064: unknown } | { method_1026: unknown };
                                      field_1467: unknown;
                                      method_1051: () => unknown;
                                      start: () => void;
                                      method_1025: () => number;
                                      method_1043: () => void;
                                      method_1045: () => void;
                                      method_1052: () => void;
                                      method_1053: () => void;
                                      method_1047: () => void;
                                      method_1046: () => void;
                                      method_1041: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 854 obf: bootstrap.bld.c.type
                    type: unknown;
                    // 854 obf: bootstrap.bld.c._kb
                    field_1377: number;
                    // 854 obf: bootstrap.bld.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4615
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 854 obf: bootstrap.bld._kpm
    static method_1439(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5?: number,
        arg6?: SoundBounds,
        arg7?: number[],
        arg8?: number,
        arg9?: number,
        arg10?: number
    ): undefined {
        if (!field_5306) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1438 as ((
                arg0_2: typeof arg0,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4_2: typeof arg4,
                arg5: typeof SoundSystem,
                arg6_2: number,
                arg7_2: typeof arg6,
                arg8_2: typeof arg7,
                arg9_2: typeof arg8,
                arg10: typeof arg9
            ) => { method_1025: () => number } | undefined) &
                typeof SoundSystem.method_1438
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1050: (arg0: number | undefined, arg1: boolean) => void }).method_1050(arg10, false);
            }
            (method_4601 as ((arg0: typeof var1) => void) & typeof method_4601)(var1);
        }
    }

    // 854 obf: bootstrap.bld._kpx
    static readonly method_1440: (
        arg0:
            | {
                  // 854 obf: bootstrap._qia
                  method_1038: (arg0: {
                      method_1411: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1412: (
                          arg0: unknown,
                          arg1: {
                              field_1467: unknown;
                              method_1050: (arg0: unknown, arg1: unknown) => unknown;
                              method_1038: unknown;
                              method_1035: () => unknown;
                              method_1027: () => unknown;
                              method_1051: () => unknown;
                              start: () => unknown;
                              method_1025: () => unknown;
                              method_1043: () => unknown;
                              method_1045: () => unknown;
                              method_1052: () => unknown;
                              method_1053: () => unknown;
                              method_1047: () => unknown;
                              method_1046: () => unknown;
                              method_1041: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1413: (arg0: unknown) => undefined;
                      method_1414: (arg0: unknown) => undefined;
                      method_1415: (arg0: unknown) => undefined;
                      method_1416: () => void;
                      method_1417: (arg0: boolean) => void;
                      method_1418: () => void;
                      method_1419: () => void;
                      method_1420: () => void;
                      method_1421: () => void;
                      method_1422: () => void;
                      method_1423: () => void;
                      method_1424: () => void;
                      method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1425: (arg0: unknown, arg1: number) => void;
                      method_1426: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1395: (arg0?: unknown) => void;
                      service: (
                          arg0: {
                              ready: () => unknown;
                              method_1239: (arg0: unknown) => unknown;
                              method_1238: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1427: (arg0: number, arg1?: boolean) => void;
                      method_1428: (arg0?: SoundInstance) => undefined;
                      method_1429: (arg0?: {
                          method_1035: () => unknown;
                          method_828: () => unknown;
                          field_1467: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1430: (arg0: number) => void;
                      method_1431: (arg0: boolean) => void;
                      method_1432: (arg0: boolean) => undefined;
                      method_1433: (arg0?: number[]) => undefined;
                      method_1434: (arg0: number) => undefined;
                      method_1435: (
                          arg0: number,
                          arg1: boolean,
                          arg2: number,
                          arg3: boolean,
                          arg4: number,
                          arg5: number,
                          arg6: number,
                          arg7: number,
                          arg8: number
                      ) => undefined;
                      method_1436: (arg0: number, arg1: number) => undefined;
                      method_1437: (arg0: number, arg1?: number) => undefined;
                      method_1438: (
                          arg0: unknown,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: number,
                          arg7: SoundBounds,
                          arg8: number[],
                          arg9: number,
                          arg10?: number
                      ) => undefined;
                      method_1439: (
                          arg0: unknown,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5?: number,
                          arg6?: SoundBounds,
                          arg7?: number[],
                          arg8?: number,
                          arg9?: number,
                          arg10?: number
                      ) => undefined;
                      method_1440: (arg0: unknown) => undefined;
                      method_1441: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  }) => void;

                  // 854 obf: bootstrap._qhu
                  method_1035: () => { type: number };

                  // 854 obf: bootstrap._qhg
                  method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };
                  // 854 obf: bootstrap._kmw
                  field_1467: unknown;

                  // 854 obf: bootstrap._qir
                  method_1051: () => unknown;

                  // 854 obf: bootstrap.start
                  start: () => void;

                  // 854 obf: bootstrap._buk
                  method_1025: () => number;

                  // 854 obf: bootstrap._qih
                  method_1043: () => void;

                  // 854 obf: bootstrap._qij
                  method_1045: () => void;

                  // 854 obf: bootstrap._qit
                  method_1052: () => void;

                  // 854 obf: bootstrap._qiv
                  method_1053: () => void;

                  // 854 obf: bootstrap._bur
                  method_1047: () => void;

                  // 854 obf: bootstrap._qil
                  method_1046: () => void;

                  // 854 obf: bootstrap._qie
                  method_1041: () => unknown;
              }
            | undefined
    ) => void = method_4601;

    // 854 obf: bootstrap.bld._kpz
    static method_1441(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5306) {
            return;
        }
        let var1:
            | typeof field_5323
            | (
                  | {
                        method_1035: () => { type: number };
                        method_1027: () => { method_1064: () => unknown } | { method_1064: () => number } | { method_1026: () => boolean };
                        field_1467: unknown;
                        method_1051: () => unknown;
                        start: () => void;
                        method_1025: () => number;
                        method_1043: () => void;
                        method_1045: () => void;
                        method_1052: () => void;
                        method_1053: () => void;
                        method_1047: () => void;
                        method_1046: () => void;
                        method_1041: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5322;
        } else {
            var1 = field_5323;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1025();
            const var5 = (
                var3 as { method_1025: () => number; method_1042: (arg0: { method_1063: () => { method_1025: unknown } }) => void } & {
                    method_1041: () => unknown;
                }
            ).method_1041();
            const var6 = SoundManager.method_1410(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as { method_1025: () => number; method_1042: (arg0: { method_1063: () => { method_1025: unknown } }) => void } & {
                        method_1043: (arg0: number) => void;
                    }
                ).method_1043(0.15);
            }
        }
    }

    // 854 obf: bootstrap.bld._jg
    static mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}
}

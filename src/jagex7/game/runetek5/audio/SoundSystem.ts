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
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CreateCube } from '../../../graphics/graphicutils/createprimitive/CreateCube';
import { CreateCylinder } from '../../../graphics/graphicutils/createprimitive/CreateCylinder';
import { RT7Core } from '../../../graphics/runetek7/RT7Core';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AudioChannelSettings } from '../../../hal/audio/AudioChannelSettings';
import { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../config/Js5Archive';
import { BussType } from './BussType';
import { SoundShape } from './SoundShape';
import { SoundType } from './SoundType';
import { SubBussType } from './SubBussType';

// 783 obf: bootstrap.blu.ab

// 783 obf: bootstrap.blu.ab

// 783 obf: bootstrap.blu.c

// 783 obf: bootstrap.blu.c

// 783 obf: bootstrap.blu.K
let method_4409: (arg0: unknown) => boolean;
// 783 obf: bootstrap.blu.ab
let method_4410: {
    // 783 obf: bootstrap.blu.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 783 obf: bootstrap.blu.ab._kcx
        field_1638: unknown;
        // 783 obf: bootstrap.blu.ab._kde
        field_1633: number;
        // 783 obf: bootstrap.blu.ab._kdf
        field_1635: number;
        // 783 obf: bootstrap.blu.ab._kdg
        field_1634: number;
        // 783 obf: bootstrap.blu.ab.level
        level: number;
        // 783 obf: bootstrap.blu.ab.width
        width: number;
        // 783 obf: bootstrap.blu.ab.length
        length: number;
        // 783 obf: bootstrap.blu.ab._jl
        field_1489: number;
        // 783 obf: bootstrap.blu.ab.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap.blu.ab._kdi
        field_1438: boolean;
        // 783 obf: bootstrap.blu.ab._kdj
        field_1637: unknown[];
        // 783 obf: bootstrap.blu.ab._kdl
        field_1643: boolean;
    };

    // 783 obf: bootstrap.blu.ab.<init>
    (
        this: {
            // 783 obf: bootstrap.blu.ab._kcx
            field_1638: unknown;
            // 783 obf: bootstrap.blu.ab._kde
            field_1633: number;
            // 783 obf: bootstrap.blu.ab._kdf
            field_1635: number;
            // 783 obf: bootstrap.blu.ab._kdg
            field_1634: number;
            // 783 obf: bootstrap.blu.ab.level
            level: number;
            // 783 obf: bootstrap.blu.ab.width
            width: number;
            // 783 obf: bootstrap.blu.ab.length
            length: number;
            // 783 obf: bootstrap.blu.ab._jl
            field_1489: number;
            // 783 obf: bootstrap.blu.ab.maxDistance
            maxDistance: number;
            // 783 obf: bootstrap.blu.ab._kdi
            field_1438: boolean;
            // 783 obf: bootstrap.blu.ab._kdj
            field_1637: unknown[];
            // 783 obf: bootstrap.blu.ab._kdl
            field_1643: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 783 mapped synthetic member
    prototype: object;
};
// 783 obf: bootstrap.blu.f
let method_4411: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._thx
        field_1433: unknown;

        // 783 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 783 obf: bootstrap._kde
        field_1633: number;
        // 783 obf: bootstrap._kdg
        field_1634: number;
        // 783 obf: bootstrap._kdf
        field_1635: unknown;
        // 783 obf: bootstrap._jl
        field_1489: number;
        // 783 obf: bootstrap.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap.width
        width: number;
        // 783 obf: bootstrap.length
        length: number;

        // 783 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 783 obf: bootstrap._jpu
        method_1357: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 783 obf: bootstrap._jol
        field_1445: number;
        // 783 obf: bootstrap._kdr
        field_1636: Float32Array;
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._thy
        field_1434: boolean;
        // 783 obf: bootstrap._thz
        field_1435: number;
        // 783 obf: bootstrap._tia
        field_1436: number;

        // 783 obf: bootstrap._jpj
        method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 783 obf: bootstrap._tie
        field_1437: unknown;
        // 783 obf: bootstrap._kdj
        field_1637: number[];
    }
) => void;
// 783 obf: bootstrap.blu.a
let method_4412: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._kcx
        field_1638: { method_1403: () => { type: number } };
        // 783 obf: bootstrap._thx
        field_1433: unknown;

        // 783 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 783 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 783 obf: bootstrap._jpu
        method_1357: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 783 obf: bootstrap._jl
        field_1489: unknown;
        // 783 obf: bootstrap.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap._jol
        field_1445: number;
        // 783 obf: bootstrap._kdt
        field_1639: Float32Array;
        // 783 obf: bootstrap._kdu
        field_1640: Float32Array;
        // 783 obf: bootstrap._kdv
        field_1641: Float32Array;
        // 783 obf: bootstrap._kdw
        field_1642: Float32Array;
        // 783 obf: bootstrap.level
        level: unknown;
        // 783 obf: bootstrap._thy
        field_1434: boolean;
        // 783 obf: bootstrap._thz
        field_1435: number;
        // 783 obf: bootstrap._tia
        field_1436: number;

        // 783 obf: bootstrap._jpj
        method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 783 obf: bootstrap._tie
        field_1437: unknown;
        // 783 obf: bootstrap._kdl
        field_1643: boolean;

        // 783 obf: bootstrap._jpi
        method_1358: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 783 obf: bootstrap._kdj
        field_1637: number[];
    }
) => void;
// 783 obf: bootstrap.blu.T
let method_4413: (
    arg0:
        | {
              // 783 obf: bootstrap._piz
              method_1405: (arg0: {
                  method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1598: (
                      arg0: unknown,
                      arg1: {
                          field_1632: unknown;
                          method_1412: (arg0: unknown, arg1: unknown) => unknown;
                          method_1405: unknown;
                          method_1403: () => unknown;
                          method_1349: () => unknown;
                          method_1413: () => unknown;
                          start: () => unknown;
                          method_1396: () => unknown;
                          method_1347: () => unknown;
                          method_1410: () => unknown;
                          method_1414: () => unknown;
                          method_1415: () => unknown;
                          method_740: () => unknown;
                          method_1411: () => unknown;
                          method_1408: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1599: (arg0: unknown) => undefined;
                  method_1600: (arg0: unknown) => undefined;
                  method_1601: (arg0: unknown) => undefined;
                  method_1602: () => void;
                  method_1603: (arg0: boolean) => void;
                  method_1604: () => void;
                  method_1605: () => void;
                  method_1606: () => void;
                  method_1607: () => void;
                  method_1608: () => void;
                  method_1609: () => void;
                  method_1610: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1611: (arg0: unknown, arg1: number) => void;
                  method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1334: (arg0?: unknown) => void;
                  method_46: (
                      arg0: {
                          ready: () => unknown;
                          method_742: (arg0: unknown) => unknown;
                          method_741: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1613: (arg0: number, arg1?: boolean) => void;
                  method_1614: (arg0?: SoundInstance) => undefined;
                  method_1615: (arg0?: {
                      method_1403: () => unknown;
                      method_745: () => unknown;
                      field_1632: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1616: (arg0: number) => void;
                  method_1617: (arg0: boolean) => void;
                  method_1618: (arg0: boolean) => undefined;
                  method_1619: (arg0?: number[]) => undefined;
                  method_1620: (arg0: number) => undefined;
                  method_1621: (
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
                  method_1622: (arg0: number, arg1: number) => undefined;
                  method_1623: (arg0: number, arg1?: number) => undefined;
                  method_1624: (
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
                  method_1625: (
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
                  method_1626: (arg0: unknown) => undefined;
                  method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 783 obf: bootstrap._piw
              method_1403: () => { type: number };

              // 783 obf: bootstrap._pik
              method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };
              // 783 obf: bootstrap._kbo
              field_1632: unknown;

              // 783 obf: bootstrap._pjr
              method_1413: () => unknown;

              // 783 obf: bootstrap.start
              start: () => void;

              // 783 obf: bootstrap._btr
              method_1396: () => number;

              // 783 obf: bootstrap._pjg
              method_1347: () => void;

              // 783 obf: bootstrap._pjj
              method_1410: () => void;

              // 783 obf: bootstrap._pjt
              method_1414: () => void;

              // 783 obf: bootstrap._pjv
              method_1415: () => void;

              // 783 obf: bootstrap._bty
              method_740: () => void;

              // 783 obf: bootstrap._pjk
              method_1411: () => void;

              // 783 obf: bootstrap._pje
              method_1408: () => unknown;
          }
        | undefined
) => void;
// 783 obf: bootstrap.blu.I
let method_4414: (
    arg0: {
        // 783 obf: bootstrap._bda
        method_745: () => unknown;
    },
    arg1: number,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._jl
        field_1489: unknown;
        // 783 obf: bootstrap.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap._ked
        field_1644: ModelRT7;
        // 783 obf: bootstrap._kec
        field_1645: Float32Array;
        // 783 obf: bootstrap._bqf
        field_1248: Float32Array;
        // 783 obf: bootstrap._bqh
        field_1249: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;
// 783 obf: bootstrap.blu.N
let method_4415: (
    arg0: {
        // 783 obf: bootstrap._bda
        method_745: () => unknown;
    },
    arg1: number,
    arg2: Float32Array | number[],
    arg3: {
        // 783 obf: bootstrap.boxWidth
        boxWidth: number;
        // 783 obf: bootstrap.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap.boxLength
        boxLength: number;
        // 783 obf: bootstrap._kef
        field_1646: ModelRT7;
        // 783 obf: bootstrap._kee
        field_1647: Float32Array;
        // 783 obf: bootstrap._bqh
        field_1249: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;

// Candidate method: _bg = init
// Candidate method: _kbp = startGroup
// Candidate method: _kbq = stopGroup
// Candidate method: _kcc = setMixBussLevel
// Candidate method: _kda = preloadSong
// Candidate method: _kdb = stopSong
// Candidate method: _kdd = playJingle
// Candidate method: _kdp = playSound
// Candidate method: _pf = service

// 783 obf: bootstrap.blu.L
let field_5063 = false;
// 783 obf: bootstrap.blu.P
let field_5064 = true;
// 783 obf: bootstrap.blu.B
let field_5065 = false;
// 783 obf: bootstrap.blu.E
let field_5066 = false;
// 783 obf: bootstrap.blu.y
let field_5067 = false;
// 783 obf: bootstrap.blu.m
let field_5068 = false;
// 783 obf: bootstrap.blu.n
let field_5069 = false;
// 783 obf: bootstrap.blu.g
let field_5070 = false;
// 783 obf: bootstrap.blu.ad
let field_5071 = false;
// 783 obf: bootstrap.blu.aj
let field_5072 = false;
// 783 obf: bootstrap.blu.af
let field_5073 = false;
// 783 obf: bootstrap.blu.Y
let method_4416: (arg0: unknown) => unknown;
// 783 obf: bootstrap.blu.aa
let method_4417: (arg0: unknown) => unknown;
// 783 obf: bootstrap.blu.S
const field_5074: unknown[] = [];
// 783 obf: bootstrap.blu.k
let field_5075 = false;
// 783 obf: bootstrap.blu.o
let field_5076: { method_1396: () => number } | undefined;
// 783 obf: bootstrap.blu.R
let field_5077: number;
// 783 obf: bootstrap.blu.ae
let field_5078: number;
// 783 obf: bootstrap.blu.A
let field_5079 = 4e3;
// 783 obf: bootstrap.blu.b
let field_5080 = 2;
// 783 obf: bootstrap.blu.u
let field_5081 = 7 * MapConstants.field_1586;
// 783 obf: bootstrap.blu.ah
let field_5082 = 15 * MapConstants.field_1586;
// 783 obf: bootstrap.blu.W
let field_5083 = false;
// 783 obf: bootstrap.blu.M
let field_5084:
    | {
          method_1396: () => number;
          method_1349: () => { method_1418: () => unknown } | { method_1418: () => number };
          start: () => void;
          method_1347: () => void;
      }
    | null
    | undefined = null;
// 783 obf: bootstrap.blu.C
let field_5085 = false;

// 783 obf: bootstrap.blu.V
const field_5086 = new Float32Array(3);
// 783 obf: bootstrap.blu.ag
let field_5087 = 32;
// 783 obf: bootstrap.blu.H
let field_5088 = 0;
// 783 obf: bootstrap.blu.i
const field_5089: (
    | {
          method_1403: () => { type: number };
          method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };
          field_1632: unknown;
          method_1413: () => unknown;
          start: () => void;
          method_1396: () => number;
          method_1347: () => void;
          method_1410: () => void;
          method_1414: () => void;
          method_1415: () => void;
          method_740: () => void;
          method_1411: () => void;
          method_1408: () => unknown;
      }
    | undefined
)[] = [];
// 783 obf: bootstrap.blu.z
const field_5090: {
    method_1396: () => number;
    method_1348: (arg0: { method_1417: () => { method_1396: unknown } }) => void;
    method_1403: () => {
        type: number;
        field_1489: unknown;
        maxDistance: number;
        field_1644: ModelRT7;
        field_1645: Float32Array;
        field_1248: Float32Array;
        field_1249: Float32Array;
        boxWidth: number;
        boxLength: number;
        field_1646: ModelRT7;
        field_1647: Float32Array;
    };
    method_1341: () => unknown;
    method_1399: () => boolean;
    method_745: () => unknown;
}[] = [];
// 783 obf: bootstrap.blu.e
const field_5091: ({ field_1649: { method_740: () => void; method_1418: () => number } | undefined; field_1650: boolean } | undefined)[] =
    [];
// 783 obf: bootstrap.blu.O
let field_5092: Float32Array | undefined = undefined;
// 783 obf: bootstrap.blu.X
let field_5093: ClientOptions;
// 783 obf: bootstrap.blu.J
let field_5094: Float32Array;
// 783 obf: bootstrap.blu.Z
let field_5095:
    | {
          // 783 obf: bootstrap._gqk
          field_1452: unknown;
          // 783 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 783 obf: bootstrap.blu.t
let field_5096: Float32Array;
// 783 obf: bootstrap.blu.Q
let field_5097: Float32Array;
// 783 obf: bootstrap.blu.D
let field_5098: LRUCache;
// 783 obf: bootstrap.blu.r
let field_5099 = -1;
// 783 obf: bootstrap.blu.F
let field_5100 = true;

// 783 obf: bootstrap.blu.q
const method_4418 = (): void => {
    SoundManager.addBuss(BussType.field_1498, undefined, 0.5, {
        field_933: field_5093.field_1623,
        method_723: field_5093.field_1623.getValue,
        field_934: 255
    });
    SoundManager.addBuss(BussType.field_1499, undefined, 1, {
        field_933: field_5093.field_1626,
        method_723: field_5093.field_1626.getValue,
        field_934: 255
    });
    SoundManager.addBuss(BussType.field_1500, undefined, 1, {
        field_933: field_5093.field_1627,
        method_723: field_5093.field_1627.getValue,
        field_934: 255
    });
    SoundManager.addBuss(BussType.field_1501, undefined, 0.8, {
        field_933: field_5093.field_1624,
        method_723: field_5093.field_1624.getValue,
        field_934: 255
    });
    SoundManager.addBuss(BussType.field_1502, undefined, 1, {
        field_933: field_5093.field_1625,
        method_723: field_5093.field_1625.getValue,
        field_934: 255
    });
    SoundManager.addBuss(SubBussType.field_1455, BussType.field_1499, 1);
    SoundManager.addBuss(SubBussType.field_1456, BussType.field_1502, 1);
    SoundManager.addBuss(SubBussType.field_1454, BussType.field_1498, 1);
    SoundManager.addBuss(SubBussType.field_1457, BussType.field_1498, 1);
    SoundManager.addBuss(SubBussType.field_1458, BussType.field_1498, 1);
    SoundManager.addBuss(SubBussType.field_1459, BussType.field_1498, 1);
    SoundManager.addBuss(SubBussType.field_1460, BussType.field_1498, 1);
    SoundManager.addBuss(SubBussType.field_1461, BussType.field_1501, 1);
    SoundManager.addBuss(SubBussType.field_1463, SubBussType.field_1461, 1);
    SoundManager.addBuss(SubBussType.field_1462, SubBussType.field_1461, 1);
    (SoundManager.method_1335(SubBussType.field_1455) as { method_729: (arg0: number) => void }).method_729(0.75);
    (SoundManager.method_1335(SubBussType.field_1456) as { method_729: (arg0: number) => void }).method_729(0.5);
};

// 783 obf: bootstrap.blu.s
const method_4419 = (
    arg0:
        | {
              // 783 obf: bootstrap._gqk
              field_1452: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_597 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5086) => number[]) & typeof vec3.method_597)(
        arg0!.field_1452 as number[],
        arg1,
        field_5086
    );
    const var1 = arg2 * MapConstants.field_1586;
    if ((vec3.length as ((arg0: typeof field_5086) => number) & typeof vec3.length)(field_5086) > var1) {
        return false;
    }
    return true;
};

// 783 obf: bootstrap.blu.v
const method_4420 = (arg0: { method_1417: () => { method_1396: () => number } }) => {
    for (let var1 = 0; var1 < field_5090.length; var1++) {
        const var2 = field_5090[var1];
        if (var2.method_1396() === SoundInstanceState.field_1449) {
            var2.method_1348(arg0);
            return var2;
        }
    }
    if (field_5090.length >= field_5087) {
        return undefined;
    }
    const var3 = arg0.method_1417();
    field_5090.push(
        var3 as {
            method_1396: () => number;
            method_1348: (arg0: { method_1417: () => { method_1396: unknown } }) => void;
            method_1403: () => {
                type: number;
                field_1489: unknown;
                maxDistance: number;
                field_1644: ModelRT7;
                field_1645: Float32Array;
                field_1248: Float32Array;
                field_1249: Float32Array;
                boxWidth: number;
                boxLength: number;
                field_1646: ModelRT7;
                field_1647: Float32Array;
            };
            method_1341: () => unknown;
            method_1399: () => boolean;
            method_745: () => unknown;
        }
    );
    return var3;
};

// 783 obf: bootstrap.blu.K
method_4409 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1335(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_739: () => number }).method_739() > 0.01;
    }
    return false;
};

// 783 obf: bootstrap.blu.G
const method_4421 = (arg0: number, arg1: boolean) => {
    const var1 = field_5098.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5091.length; var2++) {
            if (field_5091[var2]!.field_1649!.method_1418() === arg0 && field_5091[var2]!.field_1650 === arg1) {
                return field_5091[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 783 obf: bootstrap.blu.h
const method_4423 = (arg0: number) => {
    if (!field_5073) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4424(arg0, false);
};

// 783 obf: bootstrap.blu.x
const method_4424 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5100) {
        return undefined;
    }
    let var1 = method_4421(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_1026;
        } else {
            var2 = Js5Archive.field_1001;
        }
        var1 = SoundManager.method_1425(Js5ResourceProvider, var2, arg0, method_4425, arg1) as
            { field_1649: { method_740: () => void; method_1418: () => number } | undefined; field_1650: boolean } | undefined;
        var1 = {
            field_1649: var1,
            field_1650: arg1
        };
        (field_5091.push as ((arg0: typeof var1) => number) & typeof field_5091.push)(var1);
    }
    return var1;
};

// 783 obf: bootstrap.blu.ai
const method_4425 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5091.length; var1++) {
        if (field_5091[var1]!.field_1649 === arg0) {
            field_5091.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5098.put as ((arg0: { field_1649: unknown; field_1650: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5098.put
        )(
            {
                field_1649: arg0,
                field_1650: arg3
            },
            arg1,
            arg2
        );
    }
};

// 783 obf: bootstrap.blu.d
const method_4426 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5089.length; var1++) {
        if ((field_5089[var1]!.method_1349() as ({ method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean }) & { method_1418: () => number }).method_1418() === arg0 && (field_5089[var1]!.method_1349() as ({ method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean }) & { method_1397: () => boolean }).method_1397() === arg1 && field_5089[var1] !== field_5084) {
            return true;
        }
    }
    return false;
};

// 783 obf: bootstrap.blu.U
const method_4427 = (arg0: number) => {
    const var1: (
        | { method_1347: (arg0: number) => void; method_1349: () => { method_1418: () => unknown }; method_1409: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5089.length; var2++) {
        const var3 = field_5089[var2]!.method_1403();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5089[var2]);
        }
    }
    return var1;
};

// 783 obf: bootstrap.blu.ab
method_4410 = function method_4429(
    this: {
        // 783 obf: bootstrap.blu.ab._kcx
        field_1638: unknown;
        // 783 obf: bootstrap.blu.ab._kde
        field_1633: number;
        // 783 obf: bootstrap.blu.ab._kdf
        field_1635: number;
        // 783 obf: bootstrap.blu.ab._kdg
        field_1634: number;
        // 783 obf: bootstrap.blu.ab.level
        level: number;
        // 783 obf: bootstrap.blu.ab.width
        width: number;
        // 783 obf: bootstrap.blu.ab.length
        length: number;
        // 783 obf: bootstrap.blu.ab._jl
        field_1489: number;
        // 783 obf: bootstrap.blu.ab.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap.blu.ab._kdi
        field_1438: boolean;
        // 783 obf: bootstrap.blu.ab._kdj
        field_1637: unknown[];
        // 783 obf: bootstrap.blu.ab._kdl
        field_1643: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1638 = arg0;
    this.field_1633 = arg1[0];
    this.field_1635 = arg1[1];
    this.field_1634 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1486 : 0;
    this.length = arg3 !== undefined ? arg3.field_1488 : 0;
    this.field_1489 = arg3 !== undefined ? arg3.field_1489 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1438 = true;
    this.field_1637 = [];
    this.field_1643 = true;
} as {
    // 783 obf: bootstrap.blu.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 783 obf: bootstrap.blu.ab._kcx
        field_1638: unknown;
        // 783 obf: bootstrap.blu.ab._kde
        field_1633: number;
        // 783 obf: bootstrap.blu.ab._kdf
        field_1635: number;
        // 783 obf: bootstrap.blu.ab._kdg
        field_1634: number;
        // 783 obf: bootstrap.blu.ab.level
        level: number;
        // 783 obf: bootstrap.blu.ab.width
        width: number;
        // 783 obf: bootstrap.blu.ab.length
        length: number;
        // 783 obf: bootstrap.blu.ab._jl
        field_1489: number;
        // 783 obf: bootstrap.blu.ab.maxDistance
        maxDistance: number;
        // 783 obf: bootstrap.blu.ab._kdi
        field_1438: boolean;
        // 783 obf: bootstrap.blu.ab._kdj
        field_1637: unknown[];
        // 783 obf: bootstrap.blu.ab._kdl
        field_1643: boolean;
    };

    // 783 obf: bootstrap.blu.ab.<init>
    (
        this: {
            // 783 obf: bootstrap.blu.ab._kcx
            field_1638: unknown;
            // 783 obf: bootstrap.blu.ab._kde
            field_1633: number;
            // 783 obf: bootstrap.blu.ab._kdf
            field_1635: number;
            // 783 obf: bootstrap.blu.ab._kdg
            field_1634: number;
            // 783 obf: bootstrap.blu.ab.level
            level: number;
            // 783 obf: bootstrap.blu.ab.width
            width: number;
            // 783 obf: bootstrap.blu.ab.length
            length: number;
            // 783 obf: bootstrap.blu.ab._jl
            field_1489: number;
            // 783 obf: bootstrap.blu.ab.maxDistance
            maxDistance: number;
            // 783 obf: bootstrap.blu.ab._kdi
            field_1438: boolean;
            // 783 obf: bootstrap.blu.ab._kdj
            field_1637: unknown[];
            // 783 obf: bootstrap.blu.ab._kdl
            field_1643: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 783 mapped synthetic member
    prototype: object;
};

// 783 obf: bootstrap.blu.c
const method_4428 = function initializeSoundSystemCInstance(
    this: {
        // 783 obf: bootstrap.blu.c._kcx
        field_1638: unknown;
        // 783 obf: bootstrap.blu.c._kcz
        field_1648: typeof SoundSystem;
        // 783 obf: bootstrap.blu.c.type
        type: unknown;
        // 783 obf: bootstrap.blu.c._jl
        field_1489: number;
        // 783 obf: bootstrap.blu.c.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1638 = arg0;
    this.field_1648 = SoundSystem;
    this.type = arg1;
    this.field_1489 = arg2 !== undefined ? arg2.field_1489 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 783 obf: bootstrap.blu.c.<init>
    new (
        arg0:
            | {
                  method_1407: (arg0: unknown) => void;
                  method_1405: (arg0: {
                      method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1599: (arg0: unknown) => unknown;
                      method_1600: (arg0: unknown) => unknown;
                      method_1601: (arg0: unknown) => unknown;
                      method_1602: () => unknown;
                      method_1603: (arg0: unknown) => unknown;
                      method_1604: () => unknown;
                      method_1605: () => unknown;
                      method_1606: () => unknown;
                      method_1607: () => unknown;
                      method_1608: () => unknown;
                      method_1609: () => unknown;
                      method_1610: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1611: (arg0: unknown, arg1: unknown) => unknown;
                      method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1334: (arg0?: unknown) => unknown;
                      method_46: (arg0: unknown, arg1: unknown) => unknown;
                      method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1614: (arg0?: unknown) => unknown;
                      method_1615: (arg0?: unknown) => unknown;
                      method_1616: (arg0: unknown) => unknown;
                      method_1617: (arg0: unknown) => unknown;
                      method_1618: (arg0: unknown) => unknown;
                      method_1619: (arg0?: unknown) => unknown;
                      method_1620: (arg0: unknown) => unknown;
                      method_1621: (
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
                      method_1622: (arg0: unknown, arg1: unknown) => unknown;
                      method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1624: (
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
                      method_1625: (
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
                      method_1626: (arg0: unknown) => unknown;
                      method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1398: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1362: (arg0: number, arg1: number) => void;
                  method_1356: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1638: { method_1403: unknown };
                                    field_1433: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1489: unknown;
                                    maxDistance: number;
                                    field_1445: number;
                                    field_1639: Float32Array;
                                    field_1640: Float32Array;
                                    field_1641: Float32Array;
                                    field_1642: Float32Array;
                                    level: unknown;
                                    field_1434: boolean;
                                    field_1435: number;
                                    field_1436: number;
                                    method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1437: unknown;
                                    field_1643: boolean;
                                    method_1358: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1637: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1433: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1633: number;
                                    field_1634: number;
                                    field_1635: unknown;
                                    field_1489: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1357: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1445: number;
                                    field_1636: Float32Array;
                                    level: unknown;
                                    field_1434: boolean;
                                    field_1435: number;
                                    field_1436: number;
                                    method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1437: unknown;
                                    field_1637: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 783 obf: bootstrap.blu.ab._kcx
                          field_1638: unknown;
                          // 783 obf: bootstrap.blu.ab._kde
                          field_1633: number;
                          // 783 obf: bootstrap.blu.ab._kdf
                          field_1635: number;
                          // 783 obf: bootstrap.blu.ab._kdg
                          field_1634: number;
                          // 783 obf: bootstrap.blu.ab.level
                          level: number;
                          // 783 obf: bootstrap.blu.ab.width
                          width: number;
                          // 783 obf: bootstrap.blu.ab.length
                          length: number;
                          // 783 obf: bootstrap.blu.ab._jl
                          field_1489: number;
                          // 783 obf: bootstrap.blu.ab.maxDistance
                          maxDistance: number;
                          // 783 obf: bootstrap.blu.ab._kdi
                          field_1438: boolean;
                          // 783 obf: bootstrap.blu.ab._kdj
                          field_1637: unknown[];
                          // 783 obf: bootstrap.blu.ab._kdl
                          field_1643: boolean;
                      }
                  ) => void;
                  method_1343: (arg0: number) => void;
                  method_1404: (arg0: number) => void;
                  method_1400: (arg0: boolean, arg1: number) => void;
                  method_1402: (arg0: {
                      // 783 obf: bootstrap.blu.c._kcx
                      field_1638: unknown;
                      // 783 obf: bootstrap.blu.c._kcz
                      field_1648: {
                          method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1598: (
                              arg0: unknown,
                              arg1: {
                                  field_1632: unknown;
                                  method_1412: (arg0: number, arg1: boolean) => void;
                                  method_1405: (arg0: {
                                      method_1597: unknown;
                                      method_1598: unknown;
                                      method_1599: unknown;
                                      method_1600: unknown;
                                      method_1601: unknown;
                                      method_1602: unknown;
                                      method_1603: unknown;
                                      method_1604: unknown;
                                      method_1605: unknown;
                                      method_1606: unknown;
                                      method_1607: unknown;
                                      method_1608: unknown;
                                      method_1609: unknown;
                                      method_1610: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1611: unknown;
                                      method_1612: unknown;
                                      method_1334: unknown;
                                      method_46: unknown;
                                      method_1613: unknown;
                                      method_1614: unknown;
                                      method_1615: unknown;
                                      method_1616: unknown;
                                      method_1617: unknown;
                                      method_1618: unknown;
                                      method_1619: unknown;
                                      method_1620: unknown;
                                      method_1621: unknown;
                                      method_1622: unknown;
                                      method_1623: unknown;
                                      method_1624: unknown;
                                      method_1625: unknown;
                                      method_1626: unknown;
                                      method_1627: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1403: () => { type: unknown };
                                  method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                  method_1413: () => unknown;
                                  start: () => void;
                                  method_1396: () => number;
                                  method_1347: () => void;
                                  method_1410: () => void;
                                  method_1414: () => void;
                                  method_1415: () => void;
                                  method_740: () => void;
                                  method_1411: () => void;
                                  method_1408: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1599: (arg0: unknown) => undefined;
                          method_1600: (arg0: unknown) => undefined;
                          method_1601: (arg0: unknown) => undefined;
                          method_1602: () => void;
                          method_1603: (arg0: boolean) => void;
                          method_1604: () => void;
                          method_1605: () => void;
                          method_1606: () => void;
                          method_1607: () => void;
                          method_1608: () => void;
                          method_1609: () => void;
                          method_1610: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1611: (arg0: unknown, arg1: number) => void;
                          method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1334: (arg0?: unknown) => void;
                          method_46: (
                              arg0: {
                                  // 783 obf: bootstrap._jo
                                  ready: () => unknown;

                                  // 783 obf: bootstrap._kgt
                                  method_742: (arg0: Float32Array) => void;

                                  // 783 obf: bootstrap._kgs
                                  method_741: (arg0: Float32Array) => void;

                                  // 783 obf: bootstrap._khd
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1613: (arg0: number, arg1?: boolean) => void;
                          method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
                          method_1615: (arg0?: {
                              method_1403: () => { is3D: unknown; maxDistance: unknown };
                              method_745: () => unknown;
                              field_1632: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1616: (arg0: number) => void;
                          method_1617: (arg0: boolean) => void;
                          method_1618: (arg0: boolean) => undefined;
                          method_1619: (arg0?: number[]) => undefined;
                          method_1620: (arg0: number) => undefined;
                          method_1621: (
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
                          method_1622: (arg0: number, arg1: number) => undefined;
                          method_1623: (arg0: number, arg1?: number) => undefined;
                          method_1624: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1599: (arg0: unknown) => unknown;
                                  method_1600: (arg0: unknown) => unknown;
                                  method_1601: (arg0: unknown) => unknown;
                                  method_1602: () => unknown;
                                  method_1603: (arg0: unknown) => unknown;
                                  method_1604: () => unknown;
                                  method_1605: () => unknown;
                                  method_1606: () => unknown;
                                  method_1607: () => unknown;
                                  method_1608: () => unknown;
                                  method_1609: () => unknown;
                                  method_1610: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1611: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1334: (arg0?: unknown) => unknown;
                                  method_46: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1614: (arg0?: unknown) => unknown;
                                  method_1615: (arg0?: unknown) => unknown;
                                  method_1616: (arg0: unknown) => unknown;
                                  method_1617: (arg0: unknown) => unknown;
                                  method_1618: (arg0: unknown) => unknown;
                                  method_1619: (arg0?: unknown) => unknown;
                                  method_1620: (arg0: unknown) => unknown;
                                  method_1621: (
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
                                  method_1622: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1624: (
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
                                  method_1625: (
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
                                  method_1626: (arg0: unknown) => unknown;
                                  method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1625: (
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
                          method_1626: (
                              arg0:
                                  | {
                                        method_1405: (arg0: {
                                            method_1597: unknown;
                                            method_1598: unknown;
                                            method_1599: unknown;
                                            method_1600: unknown;
                                            method_1601: unknown;
                                            method_1602: unknown;
                                            method_1603: unknown;
                                            method_1604: unknown;
                                            method_1605: unknown;
                                            method_1606: unknown;
                                            method_1607: unknown;
                                            method_1608: unknown;
                                            method_1609: unknown;
                                            method_1610: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1611: unknown;
                                            method_1612: unknown;
                                            method_1334: unknown;
                                            method_46: unknown;
                                            method_1613: unknown;
                                            method_1614: unknown;
                                            method_1615: unknown;
                                            method_1616: unknown;
                                            method_1617: unknown;
                                            method_1618: unknown;
                                            method_1619: unknown;
                                            method_1620: unknown;
                                            method_1621: unknown;
                                            method_1622: unknown;
                                            method_1623: unknown;
                                            method_1624: unknown;
                                            method_1625: unknown;
                                            method_1626: unknown;
                                            method_1627: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1403: () => { type: unknown };
                                        method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                        field_1632: unknown;
                                        method_1413: () => unknown;
                                        start: () => void;
                                        method_1396: () => number;
                                        method_1347: () => void;
                                        method_1410: () => void;
                                        method_1414: () => void;
                                        method_1415: () => void;
                                        method_740: () => void;
                                        method_1411: () => void;
                                        method_1408: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 783 obf: bootstrap.blu.c.type
                      type: unknown;
                      // 783 obf: bootstrap.blu.c._jl
                      field_1489: number;
                      // 783 obf: bootstrap.blu.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 783 obf: bootstrap.blu.c._kcx
        field_1638: unknown;
        // 783 obf: bootstrap.blu.c._kcz
        field_1648: {
            method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1598: (
                arg0: unknown,
                arg1: {
                    field_1632: unknown;
                    method_1412: (arg0: number, arg1: boolean) => void;
                    method_1405: (arg0: {
                        method_1597: unknown;
                        method_1598: unknown;
                        method_1599: unknown;
                        method_1600: unknown;
                        method_1601: unknown;
                        method_1602: unknown;
                        method_1603: unknown;
                        method_1604: unknown;
                        method_1605: unknown;
                        method_1606: unknown;
                        method_1607: unknown;
                        method_1608: unknown;
                        method_1609: unknown;
                        method_1610: unknown;
                        method_1: unknown;
                        addBuss: unknown;
                        method_1611: unknown;
                        method_1612: unknown;
                        method_1334: unknown;
                        method_46: unknown;
                        method_1613: unknown;
                        method_1614: unknown;
                        method_1615: unknown;
                        method_1616: unknown;
                        method_1617: unknown;
                        method_1618: unknown;
                        method_1619: unknown;
                        method_1620: unknown;
                        method_1621: unknown;
                        method_1622: unknown;
                        method_1623: unknown;
                        method_1624: unknown;
                        method_1625: unknown;
                        method_1626: unknown;
                        method_1627: unknown;
                        mainDraw: unknown;
                    }) => void;
                    method_1403: () => { type: unknown };
                    method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                    method_1413: () => unknown;
                    start: () => void;
                    method_1396: () => number;
                    method_1347: () => void;
                    method_1410: () => void;
                    method_1414: () => void;
                    method_1415: () => void;
                    method_740: () => void;
                    method_1411: () => void;
                    method_1408: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1599: (arg0: unknown) => undefined;
            method_1600: (arg0: unknown) => undefined;
            method_1601: (arg0: unknown) => undefined;
            method_1602: () => void;
            method_1603: (arg0: boolean) => void;
            method_1604: () => void;
            method_1605: () => void;
            method_1606: () => void;
            method_1607: () => void;
            method_1608: () => void;
            method_1609: () => void;
            method_1610: () => void;
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1611: (arg0: unknown, arg1: number) => void;
            method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1334: (arg0?: unknown) => void;
            method_46: (
                arg0: {
                    // 783 obf: bootstrap._jo
                    ready: () => unknown;

                    // 783 obf: bootstrap._kgt
                    method_742: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._kgs
                    method_741: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._khd
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1613: (arg0: number, arg1?: boolean) => void;
            method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
            method_1615: (arg0?: {
                method_1403: () => { is3D: unknown; maxDistance: unknown };
                method_745: () => unknown;
                field_1632: unknown;
                start: () => void;
            }) => undefined;
            method_1616: (arg0: number) => void;
            method_1617: (arg0: boolean) => void;
            method_1618: (arg0: boolean) => undefined;
            method_1619: (arg0?: number[]) => undefined;
            method_1620: (arg0: number) => undefined;
            method_1621: (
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
            method_1622: (arg0: number, arg1: number) => undefined;
            method_1623: (arg0: number, arg1?: number) => undefined;
            method_1624: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1599: (arg0: unknown) => unknown;
                    method_1600: (arg0: unknown) => unknown;
                    method_1601: (arg0: unknown) => unknown;
                    method_1602: () => unknown;
                    method_1603: (arg0: unknown) => unknown;
                    method_1604: () => unknown;
                    method_1605: () => unknown;
                    method_1606: () => unknown;
                    method_1607: () => unknown;
                    method_1608: () => unknown;
                    method_1609: () => unknown;
                    method_1610: () => unknown;
                    method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1611: (arg0: unknown, arg1: unknown) => unknown;
                    method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1334: (arg0?: unknown) => unknown;
                    method_46: (arg0: unknown, arg1: unknown) => unknown;
                    method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1614: (arg0?: unknown) => unknown;
                    method_1615: (arg0?: unknown) => unknown;
                    method_1616: (arg0: unknown) => unknown;
                    method_1617: (arg0: unknown) => unknown;
                    method_1618: (arg0: unknown) => unknown;
                    method_1619: (arg0?: unknown) => unknown;
                    method_1620: (arg0: unknown) => unknown;
                    method_1621: (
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
                    method_1622: (arg0: unknown, arg1: unknown) => unknown;
                    method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1624: (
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
                    method_1625: (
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
                    method_1626: (arg0: unknown) => unknown;
                    method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1625: (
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
            method_1626: (
                arg0:
                    | {
                          method_1405: (arg0: {
                              method_1597: unknown;
                              method_1598: unknown;
                              method_1599: unknown;
                              method_1600: unknown;
                              method_1601: unknown;
                              method_1602: unknown;
                              method_1603: unknown;
                              method_1604: unknown;
                              method_1605: unknown;
                              method_1606: unknown;
                              method_1607: unknown;
                              method_1608: unknown;
                              method_1609: unknown;
                              method_1610: unknown;
                              method_1: unknown;
                              addBuss: unknown;
                              method_1611: unknown;
                              method_1612: unknown;
                              method_1334: unknown;
                              method_46: unknown;
                              method_1613: unknown;
                              method_1614: unknown;
                              method_1615: unknown;
                              method_1616: unknown;
                              method_1617: unknown;
                              method_1618: unknown;
                              method_1619: unknown;
                              method_1620: unknown;
                              method_1621: unknown;
                              method_1622: unknown;
                              method_1623: unknown;
                              method_1624: unknown;
                              method_1625: unknown;
                              method_1626: unknown;
                              method_1627: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1403: () => { type: unknown };
                          method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                          field_1632: unknown;
                          method_1413: () => unknown;
                          start: () => void;
                          method_1396: () => number;
                          method_1347: () => void;
                          method_1410: () => void;
                          method_1414: () => void;
                          method_1415: () => void;
                          method_740: () => void;
                          method_1411: () => void;
                          method_1408: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1627: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        };
        // 783 obf: bootstrap.blu.c.type
        type: unknown;
        // 783 obf: bootstrap.blu.c._jl
        field_1489: number;
        // 783 obf: bootstrap.blu.c.maxDistance
        maxDistance: number;
    };

    // 783 obf: bootstrap.blu.c.<init>
    (
        this: {
            // 783 obf: bootstrap.blu.c._kcx
            field_1638: unknown;
            // 783 obf: bootstrap.blu.c._kcz
            field_1648: {
                method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1598: (
                    arg0: unknown,
                    arg1: {
                        field_1632: unknown;
                        method_1412: (arg0: number, arg1: boolean) => void;
                        method_1405: (arg0: {
                            method_1597: unknown;
                            method_1598: unknown;
                            method_1599: unknown;
                            method_1600: unknown;
                            method_1601: unknown;
                            method_1602: unknown;
                            method_1603: unknown;
                            method_1604: unknown;
                            method_1605: unknown;
                            method_1606: unknown;
                            method_1607: unknown;
                            method_1608: unknown;
                            method_1609: unknown;
                            method_1610: unknown;
                            method_1: unknown;
                            addBuss: unknown;
                            method_1611: unknown;
                            method_1612: unknown;
                            method_1334: unknown;
                            method_46: unknown;
                            method_1613: unknown;
                            method_1614: unknown;
                            method_1615: unknown;
                            method_1616: unknown;
                            method_1617: unknown;
                            method_1618: unknown;
                            method_1619: unknown;
                            method_1620: unknown;
                            method_1621: unknown;
                            method_1622: unknown;
                            method_1623: unknown;
                            method_1624: unknown;
                            method_1625: unknown;
                            method_1626: unknown;
                            method_1627: unknown;
                            mainDraw: unknown;
                        }) => void;
                        method_1403: () => { type: unknown };
                        method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                        method_1413: () => unknown;
                        start: () => void;
                        method_1396: () => number;
                        method_1347: () => void;
                        method_1410: () => void;
                        method_1414: () => void;
                        method_1415: () => void;
                        method_740: () => void;
                        method_1411: () => void;
                        method_1408: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1599: (arg0: unknown) => undefined;
                method_1600: (arg0: unknown) => undefined;
                method_1601: (arg0: unknown) => undefined;
                method_1602: () => void;
                method_1603: (arg0: boolean) => void;
                method_1604: () => void;
                method_1605: () => void;
                method_1606: () => void;
                method_1607: () => void;
                method_1608: () => void;
                method_1609: () => void;
                method_1610: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1611: (arg0: unknown, arg1: number) => void;
                method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1334: (arg0?: unknown) => void;
                method_46: (
                    arg0: {
                        // 783 obf: bootstrap._jo
                        ready: () => unknown;

                        // 783 obf: bootstrap._kgt
                        method_742: (arg0: Float32Array) => void;

                        // 783 obf: bootstrap._kgs
                        method_741: (arg0: Float32Array) => void;

                        // 783 obf: bootstrap._khd
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1613: (arg0: number, arg1?: boolean) => void;
                method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
                method_1615: (arg0?: {
                    method_1403: () => { is3D: unknown; maxDistance: unknown };
                    method_745: () => unknown;
                    field_1632: unknown;
                    start: () => void;
                }) => undefined;
                method_1616: (arg0: number) => void;
                method_1617: (arg0: boolean) => void;
                method_1618: (arg0: boolean) => undefined;
                method_1619: (arg0?: number[]) => undefined;
                method_1620: (arg0: number) => undefined;
                method_1621: (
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
                method_1622: (arg0: number, arg1: number) => undefined;
                method_1623: (arg0: number, arg1?: number) => undefined;
                method_1624: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1599: (arg0: unknown) => unknown;
                        method_1600: (arg0: unknown) => unknown;
                        method_1601: (arg0: unknown) => unknown;
                        method_1602: () => unknown;
                        method_1603: (arg0: unknown) => unknown;
                        method_1604: () => unknown;
                        method_1605: () => unknown;
                        method_1606: () => unknown;
                        method_1607: () => unknown;
                        method_1608: () => unknown;
                        method_1609: () => unknown;
                        method_1610: () => unknown;
                        method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1611: (arg0: unknown, arg1: unknown) => unknown;
                        method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1334: (arg0?: unknown) => unknown;
                        method_46: (arg0: unknown, arg1: unknown) => unknown;
                        method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1614: (arg0?: unknown) => unknown;
                        method_1615: (arg0?: unknown) => unknown;
                        method_1616: (arg0: unknown) => unknown;
                        method_1617: (arg0: unknown) => unknown;
                        method_1618: (arg0: unknown) => unknown;
                        method_1619: (arg0?: unknown) => unknown;
                        method_1620: (arg0: unknown) => unknown;
                        method_1621: (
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
                        method_1622: (arg0: unknown, arg1: unknown) => unknown;
                        method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1624: (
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
                        method_1625: (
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
                        method_1626: (arg0: unknown) => unknown;
                        method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1625: (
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
                method_1626: (
                    arg0:
                        | {
                              method_1405: (arg0: {
                                  method_1597: unknown;
                                  method_1598: unknown;
                                  method_1599: unknown;
                                  method_1600: unknown;
                                  method_1601: unknown;
                                  method_1602: unknown;
                                  method_1603: unknown;
                                  method_1604: unknown;
                                  method_1605: unknown;
                                  method_1606: unknown;
                                  method_1607: unknown;
                                  method_1608: unknown;
                                  method_1609: unknown;
                                  method_1610: unknown;
                                  method_1: unknown;
                                  addBuss: unknown;
                                  method_1611: unknown;
                                  method_1612: unknown;
                                  method_1334: unknown;
                                  method_46: unknown;
                                  method_1613: unknown;
                                  method_1614: unknown;
                                  method_1615: unknown;
                                  method_1616: unknown;
                                  method_1617: unknown;
                                  method_1618: unknown;
                                  method_1619: unknown;
                                  method_1620: unknown;
                                  method_1621: unknown;
                                  method_1622: unknown;
                                  method_1623: unknown;
                                  method_1624: unknown;
                                  method_1625: unknown;
                                  method_1626: unknown;
                                  method_1627: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1403: () => { type: unknown };
                              method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                              field_1632: unknown;
                              method_1413: () => unknown;
                              start: () => void;
                              method_1396: () => number;
                              method_1347: () => void;
                              method_1410: () => void;
                              method_1414: () => void;
                              method_1415: () => void;
                              method_740: () => void;
                              method_1411: () => void;
                              method_1408: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            };
            // 783 obf: bootstrap.blu.c.type
            type: unknown;
            // 783 obf: bootstrap.blu.c._jl
            field_1489: number;
            // 783 obf: bootstrap.blu.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1407: (arg0: unknown) => void;
                  method_1405: (arg0: {
                      method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1599: (arg0: unknown) => unknown;
                      method_1600: (arg0: unknown) => unknown;
                      method_1601: (arg0: unknown) => unknown;
                      method_1602: () => unknown;
                      method_1603: (arg0: unknown) => unknown;
                      method_1604: () => unknown;
                      method_1605: () => unknown;
                      method_1606: () => unknown;
                      method_1607: () => unknown;
                      method_1608: () => unknown;
                      method_1609: () => unknown;
                      method_1610: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1611: (arg0: unknown, arg1: unknown) => unknown;
                      method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1334: (arg0?: unknown) => unknown;
                      method_46: (arg0: unknown, arg1: unknown) => unknown;
                      method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1614: (arg0?: unknown) => unknown;
                      method_1615: (arg0?: unknown) => unknown;
                      method_1616: (arg0: unknown) => unknown;
                      method_1617: (arg0: unknown) => unknown;
                      method_1618: (arg0: unknown) => unknown;
                      method_1619: (arg0?: unknown) => unknown;
                      method_1620: (arg0: unknown) => unknown;
                      method_1621: (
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
                      method_1622: (arg0: unknown, arg1: unknown) => unknown;
                      method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1624: (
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
                      method_1625: (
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
                      method_1626: (arg0: unknown) => unknown;
                      method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1398: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1362: (arg0: number, arg1: number) => void;
                  method_1356: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1638: { method_1403: unknown };
                                    field_1433: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1489: unknown;
                                    maxDistance: number;
                                    field_1445: number;
                                    field_1639: Float32Array;
                                    field_1640: Float32Array;
                                    field_1641: Float32Array;
                                    field_1642: Float32Array;
                                    level: unknown;
                                    field_1434: boolean;
                                    field_1435: number;
                                    field_1436: number;
                                    method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1437: unknown;
                                    field_1643: boolean;
                                    method_1358: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1637: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1433: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1633: number;
                                    field_1634: number;
                                    field_1635: unknown;
                                    field_1489: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1357: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1445: number;
                                    field_1636: Float32Array;
                                    level: unknown;
                                    field_1434: boolean;
                                    field_1435: number;
                                    field_1436: number;
                                    method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1437: unknown;
                                    field_1637: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 783 obf: bootstrap.blu.ab._kcx
                          field_1638: unknown;
                          // 783 obf: bootstrap.blu.ab._kde
                          field_1633: number;
                          // 783 obf: bootstrap.blu.ab._kdf
                          field_1635: number;
                          // 783 obf: bootstrap.blu.ab._kdg
                          field_1634: number;
                          // 783 obf: bootstrap.blu.ab.level
                          level: number;
                          // 783 obf: bootstrap.blu.ab.width
                          width: number;
                          // 783 obf: bootstrap.blu.ab.length
                          length: number;
                          // 783 obf: bootstrap.blu.ab._jl
                          field_1489: number;
                          // 783 obf: bootstrap.blu.ab.maxDistance
                          maxDistance: number;
                          // 783 obf: bootstrap.blu.ab._kdi
                          field_1438: boolean;
                          // 783 obf: bootstrap.blu.ab._kdj
                          field_1637: unknown[];
                          // 783 obf: bootstrap.blu.ab._kdl
                          field_1643: boolean;
                      }
                  ) => void;
                  method_1343: (arg0: number) => void;
                  method_1404: (arg0: number) => void;
                  method_1400: (arg0: boolean, arg1: number) => void;
                  method_1402: (arg0: {
                      // 783 obf: bootstrap.blu.c._kcx
                      field_1638: unknown;
                      // 783 obf: bootstrap.blu.c._kcz
                      field_1648: {
                          method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1598: (
                              arg0: unknown,
                              arg1: {
                                  field_1632: unknown;
                                  method_1412: (arg0: number, arg1: boolean) => void;
                                  method_1405: (arg0: {
                                      method_1597: unknown;
                                      method_1598: unknown;
                                      method_1599: unknown;
                                      method_1600: unknown;
                                      method_1601: unknown;
                                      method_1602: unknown;
                                      method_1603: unknown;
                                      method_1604: unknown;
                                      method_1605: unknown;
                                      method_1606: unknown;
                                      method_1607: unknown;
                                      method_1608: unknown;
                                      method_1609: unknown;
                                      method_1610: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1611: unknown;
                                      method_1612: unknown;
                                      method_1334: unknown;
                                      method_46: unknown;
                                      method_1613: unknown;
                                      method_1614: unknown;
                                      method_1615: unknown;
                                      method_1616: unknown;
                                      method_1617: unknown;
                                      method_1618: unknown;
                                      method_1619: unknown;
                                      method_1620: unknown;
                                      method_1621: unknown;
                                      method_1622: unknown;
                                      method_1623: unknown;
                                      method_1624: unknown;
                                      method_1625: unknown;
                                      method_1626: unknown;
                                      method_1627: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1403: () => { type: unknown };
                                  method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                  method_1413: () => unknown;
                                  start: () => void;
                                  method_1396: () => number;
                                  method_1347: () => void;
                                  method_1410: () => void;
                                  method_1414: () => void;
                                  method_1415: () => void;
                                  method_740: () => void;
                                  method_1411: () => void;
                                  method_1408: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1599: (arg0: unknown) => undefined;
                          method_1600: (arg0: unknown) => undefined;
                          method_1601: (arg0: unknown) => undefined;
                          method_1602: () => void;
                          method_1603: (arg0: boolean) => void;
                          method_1604: () => void;
                          method_1605: () => void;
                          method_1606: () => void;
                          method_1607: () => void;
                          method_1608: () => void;
                          method_1609: () => void;
                          method_1610: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1611: (arg0: unknown, arg1: number) => void;
                          method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1334: (arg0?: unknown) => void;
                          method_46: (
                              arg0: {
                                  // 783 obf: bootstrap._jo
                                  ready: () => unknown;

                                  // 783 obf: bootstrap._kgt
                                  method_742: (arg0: Float32Array) => void;

                                  // 783 obf: bootstrap._kgs
                                  method_741: (arg0: Float32Array) => void;

                                  // 783 obf: bootstrap._khd
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1613: (arg0: number, arg1?: boolean) => void;
                          method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
                          method_1615: (arg0?: {
                              method_1403: () => { is3D: unknown; maxDistance: unknown };
                              method_745: () => unknown;
                              field_1632: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1616: (arg0: number) => void;
                          method_1617: (arg0: boolean) => void;
                          method_1618: (arg0: boolean) => undefined;
                          method_1619: (arg0?: number[]) => undefined;
                          method_1620: (arg0: number) => undefined;
                          method_1621: (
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
                          method_1622: (arg0: number, arg1: number) => undefined;
                          method_1623: (arg0: number, arg1?: number) => undefined;
                          method_1624: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1599: (arg0: unknown) => unknown;
                                  method_1600: (arg0: unknown) => unknown;
                                  method_1601: (arg0: unknown) => unknown;
                                  method_1602: () => unknown;
                                  method_1603: (arg0: unknown) => unknown;
                                  method_1604: () => unknown;
                                  method_1605: () => unknown;
                                  method_1606: () => unknown;
                                  method_1607: () => unknown;
                                  method_1608: () => unknown;
                                  method_1609: () => unknown;
                                  method_1610: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1611: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1334: (arg0?: unknown) => unknown;
                                  method_46: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1614: (arg0?: unknown) => unknown;
                                  method_1615: (arg0?: unknown) => unknown;
                                  method_1616: (arg0: unknown) => unknown;
                                  method_1617: (arg0: unknown) => unknown;
                                  method_1618: (arg0: unknown) => unknown;
                                  method_1619: (arg0?: unknown) => unknown;
                                  method_1620: (arg0: unknown) => unknown;
                                  method_1621: (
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
                                  method_1622: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1624: (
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
                                  method_1625: (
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
                                  method_1626: (arg0: unknown) => unknown;
                                  method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1625: (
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
                          method_1626: (
                              arg0:
                                  | {
                                        method_1405: (arg0: {
                                            method_1597: unknown;
                                            method_1598: unknown;
                                            method_1599: unknown;
                                            method_1600: unknown;
                                            method_1601: unknown;
                                            method_1602: unknown;
                                            method_1603: unknown;
                                            method_1604: unknown;
                                            method_1605: unknown;
                                            method_1606: unknown;
                                            method_1607: unknown;
                                            method_1608: unknown;
                                            method_1609: unknown;
                                            method_1610: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1611: unknown;
                                            method_1612: unknown;
                                            method_1334: unknown;
                                            method_46: unknown;
                                            method_1613: unknown;
                                            method_1614: unknown;
                                            method_1615: unknown;
                                            method_1616: unknown;
                                            method_1617: unknown;
                                            method_1618: unknown;
                                            method_1619: unknown;
                                            method_1620: unknown;
                                            method_1621: unknown;
                                            method_1622: unknown;
                                            method_1623: unknown;
                                            method_1624: unknown;
                                            method_1625: unknown;
                                            method_1626: unknown;
                                            method_1627: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1403: () => { type: unknown };
                                        method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                        field_1632: unknown;
                                        method_1413: () => unknown;
                                        start: () => void;
                                        method_1396: () => number;
                                        method_1347: () => void;
                                        method_1410: () => void;
                                        method_1414: () => void;
                                        method_1415: () => void;
                                        method_740: () => void;
                                        method_1411: () => void;
                                        method_1408: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 783 obf: bootstrap.blu.c.type
                      type: unknown;
                      // 783 obf: bootstrap.blu.c._jl
                      field_1489: number;
                      // 783 obf: bootstrap.blu.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 783 mapped synthetic member
    prototype: object;
};

// 783 obf: bootstrap.blu.f
method_4411 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1433 === undefined || arg2.setPosition === undefined || arg2.field_1633 === undefined || arg2.field_1634 === undefined || arg2.field_1635 === undefined || arg2.field_1489 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1357 === undefined || arg2.field_1445 === undefined) {
    }
    arg2.setPosition(arg2.field_1433, arg0);
    arg2.setVelocity(arg2.field_1433, arg1);
    const var1 = arg2.field_1633;
    const var2 = arg2.field_1634;
    const var3 = arg2.width * MapConstants.field_1586;
    const var4 = arg2.length * MapConstants.field_1586;
    const var5 = arg2.field_1489 * MapConstants.field_1586;
    const var6 = arg2.maxDistance * MapConstants.field_1586;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1636 === undefined) {
        arg2.field_1636 = vec3.create();
    }
    vec3.set(field_5095!.field_1452 as unknown[], arg2.field_1636);
    if (field_5095!.level === arg2.level) {
        if (arg2.field_1636[0] > var1 - var7 / 2 && arg2.field_1636[0] < var1 + var7 / 2) {
            if (arg2.field_1636[2] > var2 - var8 / 2 && arg2.field_1636[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1636[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1636[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1636[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1636[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1434 === true) {
                    const var19 = arg2.field_1435;
                    const var20 = arg2.field_1436;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1359(arg2.field_1433, var21, arg2.field_1437, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1637;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1445; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1357(arg2.field_1433, var22, arg2);
};

// 783 obf: bootstrap.blu.a
method_4412 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1638 === undefined || arg2.field_1433 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1357 === undefined || arg2.field_1489 === undefined || arg2.maxDistance === undefined || arg2.field_1445 === undefined) {
    }
    arg2.setPosition(arg2.field_1433, arg0);
    arg2.setVelocity(arg2.field_1433, arg1);
    if (arg2.field_1639 === undefined) {
        arg2.field_1639 = vec3.create();
    }
    if (arg2.field_1640 === undefined) {
        arg2.field_1640 = vec3.create();
    }
    if (arg2.field_1641 === undefined) {
        arg2.field_1641 = vec3.create();
    }
    if (arg2.field_1642 === undefined) {
        arg2.field_1642 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5095!.level === arg2.level) {
        vec3.set(field_5095!.field_1452 as unknown[], arg2.field_1640);
        (vec3.set as ((arg0: typeof field_5092, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5092,
            arg2.field_1641
        );
        vec3.set(arg0 as unknown[], arg2.field_1642);
        arg2.field_1640[1] = 0;
        arg2.field_1641[1] = 0;
        arg2.field_1642[1] = 0;
        (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_597
        )(arg2.field_1640, arg2.field_1642, arg2.field_1639);
        const var3 = arg2.maxDistance * MapConstants.field_1586;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1639);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1434 === true) {
            const var5 = arg2.field_1435;
            const var6 = arg2.field_1436;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_1586));
            arg2.method_1359(arg2.field_1433, var7, arg2.field_1437, 0);
        }
        if (field_5083 === true && arg2.field_1643 === true) {
            if ((var4 as number) > field_5081) {
                let var8 = field_5079;
                const var9 = field_5080;
                const var10 = field_5082;
                if ((var4 as number) < field_5081 + var10) {
                    const var11 = (var4 as number) - field_5081;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1358(arg2.field_1433, var8, var9, 0);
            } else {
                arg2.method_1358(arg2.field_1433, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1359(arg2.field_1433, 0, 0, 0);
    }
    const var13 = arg2.field_1637;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1445; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1638.method_1403();
    arg2.method_1357(arg2.field_1433, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1476 ? 0.25 : undefined);
};

// 783 obf: bootstrap.blu.T
method_4413 = (
    arg0:
        | {
              // 783 obf: bootstrap._piz
              method_1405: (arg0: {
                  method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1598: (
                      arg0: unknown,
                      arg1: {
                          field_1632: unknown;
                          method_1412: (arg0: unknown, arg1: unknown) => unknown;
                          method_1405: unknown;
                          method_1403: () => unknown;
                          method_1349: () => unknown;
                          method_1413: () => unknown;
                          start: () => unknown;
                          method_1396: () => unknown;
                          method_1347: () => unknown;
                          method_1410: () => unknown;
                          method_1414: () => unknown;
                          method_1415: () => unknown;
                          method_740: () => unknown;
                          method_1411: () => unknown;
                          method_1408: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1599: (arg0: unknown) => undefined;
                  method_1600: (arg0: unknown) => undefined;
                  method_1601: (arg0: unknown) => undefined;
                  method_1602: () => void;
                  method_1603: (arg0: boolean) => void;
                  method_1604: () => void;
                  method_1605: () => void;
                  method_1606: () => void;
                  method_1607: () => void;
                  method_1608: () => void;
                  method_1609: () => void;
                  method_1610: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1611: (arg0: unknown, arg1: number) => void;
                  method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1334: (arg0?: unknown) => void;
                  method_46: (
                      arg0: {
                          ready: () => unknown;
                          method_742: (arg0: unknown) => unknown;
                          method_741: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1613: (arg0: number, arg1?: boolean) => void;
                  method_1614: (arg0?: SoundInstance) => undefined;
                  method_1615: (arg0?: {
                      method_1403: () => unknown;
                      method_745: () => unknown;
                      field_1632: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1616: (arg0: number) => void;
                  method_1617: (arg0: boolean) => void;
                  method_1618: (arg0: boolean) => undefined;
                  method_1619: (arg0?: number[]) => undefined;
                  method_1620: (arg0: number) => undefined;
                  method_1621: (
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
                  method_1622: (arg0: number, arg1: number) => undefined;
                  method_1623: (arg0: number, arg1?: number) => undefined;
                  method_1624: (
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
                  method_1625: (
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
                  method_1626: (arg0: unknown) => undefined;
                  method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 783 obf: bootstrap._piw
              method_1403: () => { type: number };

              // 783 obf: bootstrap._pik
              method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };
              // 783 obf: bootstrap._kbo
              field_1632: unknown;

              // 783 obf: bootstrap._pjr
              method_1413: () => unknown;

              // 783 obf: bootstrap.start
              start: () => void;

              // 783 obf: bootstrap._btr
              method_1396: () => number;

              // 783 obf: bootstrap._pjg
              method_1347: () => void;

              // 783 obf: bootstrap._pjj
              method_1410: () => void;

              // 783 obf: bootstrap._pjt
              method_1414: () => void;

              // 783 obf: bootstrap._pjv
              method_1415: () => void;

              // 783 obf: bootstrap._bty
              method_740: () => void;

              // 783 obf: bootstrap._pjk
              method_1411: () => void;

              // 783 obf: bootstrap._pje
              method_1408: () => unknown;
          }
        | undefined
) => {
    if (!field_5073) {
        return;
    }
    (arg0!.method_1405 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5089.push(arg0);
};

// 783 obf: bootstrap.blu.ac
// 783 obf: bootstrap.blu
export class SoundSystem {
    private constructor() {}

    // 783 obf: bootstrap.blu._kbl
    static method_1597(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5083 = arg0;
        field_5079 = arg1;
        field_5080 = arg2;
        field_5081 = arg3;
        field_5082 = arg4;
    }

    // 783 obf: bootstrap.blu._kbn
    static method_1598(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._kbo
            field_1632: unknown;

            // 783 obf: bootstrap._pjp
            method_1412: (arg0: number, arg1: boolean) => void;

            // 783 obf: bootstrap._piz
            method_1405: (arg0: {
                method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1598: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1599: (arg0: unknown) => undefined;
                method_1600: (arg0: unknown) => undefined;
                method_1601: (arg0: unknown) => undefined;
                method_1602: () => void;
                method_1603: (arg0: boolean) => void;
                method_1604: () => void;
                method_1605: () => void;
                method_1606: () => void;
                method_1607: () => void;
                method_1608: () => void;
                method_1609: () => void;
                method_1610: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1611: (arg0: unknown, arg1: number) => void;
                method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1334: (arg0?: unknown) => void;
                method_46: (
                    arg0: {
                        ready: () => unknown;
                        method_742: (arg0: unknown) => unknown;
                        method_741: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1613: (arg0: number, arg1?: boolean) => void;
                method_1614: (arg0?: SoundInstance) => undefined;
                method_1615: (arg0?: {
                    method_1403: () => unknown;
                    method_745: () => unknown;
                    field_1632: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1616: (arg0: number) => void;
                method_1617: (arg0: boolean) => void;
                method_1618: (arg0: boolean) => undefined;
                method_1619: (arg0?: number[]) => undefined;
                method_1620: (arg0: number) => undefined;
                method_1621: (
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
                method_1622: (arg0: number, arg1: number) => undefined;
                method_1623: (arg0: number, arg1?: number) => undefined;
                method_1624: (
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
                method_1625: (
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
                method_1626: (
                    arg0:
                        | {
                              method_1405: unknown;
                              method_1403: () => unknown;
                              method_1349: () => unknown;
                              field_1632: unknown;
                              method_1413: () => unknown;
                              start: () => unknown;
                              method_1396: () => unknown;
                              method_1347: () => unknown;
                              method_1410: () => unknown;
                              method_1414: () => unknown;
                              method_1415: () => unknown;
                              method_740: () => unknown;
                              method_1411: () => unknown;
                              method_1408: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            }) => void;

            // 783 obf: bootstrap._piw
            method_1403: () => { type: number };

            // 783 obf: bootstrap._pik
            method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };

            // 783 obf: bootstrap._pjr
            method_1413: () => unknown;

            // 783 obf: bootstrap.start
            start: () => void;

            // 783 obf: bootstrap._btr
            method_1396: () => number;

            // 783 obf: bootstrap._pjg
            method_1347: () => void;

            // 783 obf: bootstrap._pjj
            method_1410: () => void;

            // 783 obf: bootstrap._pjt
            method_1414: () => void;

            // 783 obf: bootstrap._pjv
            method_1415: () => void;

            // 783 obf: bootstrap._bty
            method_740: () => void;

            // 783 obf: bootstrap._pjk
            method_1411: () => void;

            // 783 obf: bootstrap._pje
            method_1408: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5073) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1632 = arg0;
            if (arg2 !== 0) {
                arg1.method_1412(arg2, true);
            }
            (method_4413 as ((arg0: typeof arg1) => void) & typeof method_4413)(arg1);
        }
    }

    // 783 obf: bootstrap.blu._kbp
    static method_1599(arg0: unknown): undefined {
        if (!field_5073) {
            return;
        }
        for (let var1 = 0; var1 < field_5089.length; var1++) {
            const var2 = field_5089[var1];
            if (var2!.field_1632 !== undefined && var2!.field_1632 == arg0) {
                if (!var2!.method_1413()) {
                    var2!.start();
                }
            }
        }
    }

    // 783 obf: bootstrap.blu._kbq
    static method_1600(arg0: unknown): undefined {
        if (!field_5073) {
            return;
        }
        for (let var1 = 0; var1 < field_5089.length; var1++) {
            const var2 = field_5089[var1];
            if (var2!.field_1632 !== undefined && var2!.field_1632 == arg0 && var2!.method_1396() !== SoundInstanceState.field_1427 && var2!.method_1396() !== SoundInstanceState.STOPPED) {
                var2!.method_1347();
            }
        }
    }

    // 783 obf: bootstrap.blu._kbr
    static method_1601(arg0: unknown): undefined {
        if (!field_5073) {
            return;
        }
        for (let var1 = 0; var1 < field_5089.length; var1++) {
            const var2 = field_5089[var1];
            if (var2!.field_1632 !== undefined && var2!.field_1632 == arg0) {
                var2!.method_1410();
            }
        }
    }

    // 783 obf: bootstrap.blu._kbs
    static method_1602(): void {
        field_5063 = !field_5063;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5063 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5063 ? 'green' : 'red';
    }

    // 783 obf: bootstrap.blu._kbt
    static method_1603(arg0: boolean): void {
        field_5064 = arg0;
    }

    // 783 obf: bootstrap.blu._kbv
    static method_1604(): void {
        field_5066 = !field_5066;
        field_5065 = !field_5065;
        field_5070 = !field_5070;
    }

    // 783 obf: bootstrap.blu._kbw
    static method_1605(): void {
        field_5067 = !field_5067;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5067 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 783 obf: bootstrap.blu._kbx
    static method_1606(): void {
        field_5069 = !field_5069;
    }

    // 783 obf: bootstrap.blu._kby
    static method_1607(): void {
        field_5068 = !field_5068;
    }

    // 783 obf: bootstrap.blu._kbz
    static method_1608(): void {
        field_5070 = !field_5070;
    }

    // 783 obf: bootstrap.blu._kca
    static method_1609(): void {
        field_5071 = !field_5071;
    }

    // 783 obf: bootstrap.blu._kcb
    static method_1610(): void {
        field_5072 = !field_5072;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5072 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 783 obf: bootstrap.blu._bg
    static method_1(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_17(document, 'audioContext');
        field_5087 = arg0;
        field_5093 = arg2;
        field_5088 = field_5087;
        field_5094 = vec3.create();
        field_5096 = vec3.create();
        field_5097 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1529();
        field_5073 = SoundManager.method_1422(var2);
        if (field_5073) {
            method_4418();
            field_5098 = new LRUCache({ cacheSize: arg1 });
        }
        method_4417 = arg3;
        method_4416 = arg4;
    }

    // 783 obf: bootstrap.blu._eew
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1335(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 783 obf: bootstrap.blu._kcc
    static method_1611(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1335(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_729: (arg0: number) => void }).method_729(var2);
        }
    }

    // 783 obf: bootstrap.blu._kce
    static method_1612(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1335(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_735: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_735(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 783 obf: bootstrap.blu._kcf
    static method_1334(arg0?: unknown): void {}

    // 783 obf: bootstrap.blu._pf
    static method_46(
        arg0: {
            // 783 obf: bootstrap._jo
            ready: () => unknown;

            // 783 obf: bootstrap._kgt
            method_742: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._kgs
            method_741: (arg0: Float32Array) => void;

            // 783 obf: bootstrap._khd
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5073) {
            return;
        }
        field_5095 = arg1;
        SoundManager.method_1393();
        if (arg0.ready()) {
            arg0.method_742(field_5094);
            arg0.method_741(field_5096);
            arg0.getViewMatrix(field_5097);
            field_5092 = field_5094;
            SoundManager.method_1395(field_5094, field_5096);
        }
        for (let var1 = 0; var1 < field_5091.length; var1++) {
            field_5091[var1]!.field_1649!.method_740();
        }
        if (field_5084 !== null && field_5085 === false) {
            if (field_5084!.method_1396() === SoundInstanceState.field_1426) {
                if (method_4417 !== undefined) {
                    method_4417(field_5084!.method_1349().method_1418());
                }
                field_5085 = true;
            }
        }
        for (let var2 = 0; var2 < field_5089.length; var2++) {
            const var3 = field_5089[var2];
            var3!.method_1414();
            var3!.method_1415();
            var3!.method_740();
            if (var3!.method_1396() === SoundInstanceState.field_1427 || var3!.method_1396() === SoundInstanceState.STOPPED) {
                if (var3 === field_5076) {
                    field_5076 = undefined;
                    field_5075 = false;
                    var3!.method_1411();
                    field_5089.splice(var2, 1);
                    --var2;
                    if (field_5078 >= 0) {
                        SoundSystem.method_1613(field_5078);
                        field_5078 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1408();
                    const var5 = method_4409(var4);
                    if (var4 === SubBussType.field_1455) {
                        if (var5) {
                            if (method_4416 !== undefined && (var3!.method_1349() as ({ method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean }) & { method_1418: () => number }).method_1418() === field_5077) {
                                const var6 = field_5089[var2]!.method_1403();
                                if (var6 !== undefined && var6.type === SoundType.field_1484) {
                                    method_4416(
                                        (
                                            field_5089[var2]!.method_1349() as (
                                                | { method_1418: () => unknown }
                                                | { method_1418: () => number }
                                                | { method_1397: () => boolean }
                                            ) & { method_1418: () => unknown }
                                        ).method_1418()
                                    );
                                }
                            }
                            var3!.method_1411();
                            field_5089.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1411();
                        field_5089.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1408();
                if (var7 === SubBussType.field_1455) {
                    const var8 = method_4409(var7);
                    if (var8 === false) {
                        (var3!.method_1347 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5087;
        for (let var10 = 0; var10 < field_5090.length; var10++) {
            const var11 = field_5090[var10].method_1396();
            if (var11 !== SoundInstanceState.field_1449) {
                --var9;
            }
        }
    }

    // 783 obf: bootstrap.blu._kck
    static method_1614(arg0?: {
        // 783 obf: bootstrap._piw
        method_1403: () => { type: number };

        // 783 obf: bootstrap._pjg
        method_1347: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1403();
        if (var1.type === SoundType.field_1476) {
            arg0.method_1347();
        } else {
            arg0.method_1347();
        }
    }

    // 783 obf: bootstrap.blu._kcl
    static method_1615(arg0?: {
        // 783 obf: bootstrap._piw
        method_1403: () => { is3D: unknown; maxDistance: number };

        // 783 obf: bootstrap._bda
        method_745: () => unknown;
        // 783 obf: bootstrap._kbo
        field_1632: unknown;

        // 783 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1403();
        if (var1.is3D) {
            if (method_4419(field_5095, arg0.method_745() as number[], var1.maxDistance)) {
                if (arg0.field_1632 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 783 obf: bootstrap.blu._kcm
    static method_1616(arg0: number): void {
        field_5099 = arg0;
    }

    // 783 obf: bootstrap.blu._kcn
    static method_1617(arg0: boolean): void {
        field_5100 = arg0;
        if (!field_5100) {
            SoundSystem.method_1618(true);
        }
    }

    // 783 obf: bootstrap.blu._kco
    // 783 obf: bootstrap.blu.j
    static method_1619(arg0?: number[]): void {
        if (!field_5073) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4423(arg0[var1]);
        }
    }

    // 783 obf: bootstrap.blu._kcp
    static readonly method_1620: (arg0: number) => void = method_4423;

    // 783 obf: bootstrap.blu._kcu
    static method_1613(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1621(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 783 obf: bootstrap.blu._kcw
    static method_1621(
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
        if (!field_5073) {
            return;
        }
        if (!field_5064) {
            return;
        }
        if (field_5075) {
            field_5078 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1618(false);
            return;
        }
        if (method_4426(arg0, true)) {
            return;
        }
        const var1 = method_4427(SoundType.field_1484);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5084) {
                var1[var2]!.method_1347(2);
            }
        }
        if (field_5084 != null && field_5084.method_1349().method_1418() === arg0) {
            field_5084.start();
            field_5084 = null;
            field_5077 = arg0;
            return;
        }
        const var3 = method_4424(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1649: unknown }).field_1649;
        const var5 = (method_4420 as ((arg0: typeof var4) => { method_1396: () => number } | undefined) & typeof method_4420)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1407: (arg0: number) => void }).method_1407(
            arg1 === undefined || arg1 === false ? SubBussType.field_1455 : BussType.field_1500
        );
        (var5 as typeof var5 & { method_1343: (arg0: number) => void }).method_1343(arg2 / 255);
        (var5 as typeof var5 & { method_1400: (arg0: boolean, arg1: number) => void }).method_1400(false, 0);
        const var6 = {
            field_1638: var5,
            field_1648: SoundSystem,
            type: SoundType.field_1484
        };
        (
            var5 as typeof var5 & {
                method_1402: (arg0: { field_1638: { method_1396: () => number }; field_1648: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1402(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1398: (arg0: boolean) => void }).method_1398(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_1586;
            const var9 = arg8 * MapConstants.field_1586;
            (var5 as typeof var5 & { method_1362: (arg0: number, arg1: number) => void }).method_1362(var8, var9);
            const var10 = new method_4410(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1356: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 783 obf: bootstrap._kcx
                                field_1638: { method_1403: () => { type: number } };
                                // 783 obf: bootstrap._thx
                                field_1433: unknown;

                                // 783 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 783 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 783 obf: bootstrap._jpu
                                method_1357: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 783 obf: bootstrap._jl
                                field_1489: unknown;
                                // 783 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 783 obf: bootstrap._jol
                                field_1445: number;
                                // 783 obf: bootstrap._kdt
                                field_1639: Float32Array;
                                // 783 obf: bootstrap._kdu
                                field_1640: Float32Array;
                                // 783 obf: bootstrap._kdv
                                field_1641: Float32Array;
                                // 783 obf: bootstrap._kdw
                                field_1642: Float32Array;
                                // 783 obf: bootstrap.level
                                level: unknown;
                                // 783 obf: bootstrap._thy
                                field_1434: boolean;
                                // 783 obf: bootstrap._thz
                                field_1435: number;
                                // 783 obf: bootstrap._tia
                                field_1436: number;

                                // 783 obf: bootstrap._jpj
                                method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 783 obf: bootstrap._tie
                                field_1437: unknown;
                                // 783 obf: bootstrap._kdl
                                field_1643: boolean;

                                // 783 obf: bootstrap._jpi
                                method_1358: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 783 obf: bootstrap._kdj
                                field_1637: number[];
                            }
                        ) => void,
                        arg1: {
                            // 783 obf: bootstrap.blu.ab._kcx
                            field_1638: unknown;
                            // 783 obf: bootstrap.blu.ab._kde
                            field_1633: number;
                            // 783 obf: bootstrap.blu.ab._kdf
                            field_1635: number;
                            // 783 obf: bootstrap.blu.ab._kdg
                            field_1634: number;
                            // 783 obf: bootstrap.blu.ab.level
                            level: number;
                            // 783 obf: bootstrap.blu.ab.width
                            width: number;
                            // 783 obf: bootstrap.blu.ab.length
                            length: number;
                            // 783 obf: bootstrap.blu.ab._jl
                            field_1489: number;
                            // 783 obf: bootstrap.blu.ab.maxDistance
                            maxDistance: number;
                            // 783 obf: bootstrap.blu.ab._kdi
                            field_1438: boolean;
                            // 783 obf: bootstrap.blu.ab._kdj
                            field_1637: unknown[];
                            // 783 obf: bootstrap.blu.ab._kdl
                            field_1643: boolean;
                        }
                    ) => void;
                }
            ).method_1356(method_4412, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5077 = arg0;
        (method_4413 as ((arg0: typeof var5) => void) & typeof method_4413)(var5);
        if (method_4417 !== undefined) {
            method_4417(field_5077);
        }
    }

    // 783 obf: bootstrap.blu._kda
    static method_1622(arg0: number, arg1: number): undefined {
        if (!field_5073) {
            return;
        }
        if (!field_5064) {
            return;
        }
        const var1 = method_4424(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1649: unknown }).field_1649;
        const var3 = (method_4420 as ((arg0: typeof var2) => { method_1396: () => number } | undefined) & typeof method_4420)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1407: (arg0: number) => void }).method_1407(SubBussType.field_1455);
        (var3 as typeof var3 & { method_1343: (arg0: number) => void }).method_1343(arg1 / 255);
        (var3 as typeof var3 & { method_1400: (arg0: boolean, arg1: number) => void }).method_1400(false, 0);
        const var4 = {
            field_1638: var3,
            field_1648: SoundSystem,
            type: SoundType.field_1484
        };
        (
            var3 as typeof var3 & {
                method_1402: (arg0: { field_1638: { method_1396: () => number }; field_1648: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1402(var4);
        (var3 as typeof var3 & { method_1410: () => void }).method_1410();
        if (field_5084 !== null) {
            field_5084!.method_1347();
        }
        (field_5084 as
            | {
                  method_1396: () => number;
                  method_1349: () => { method_1418: () => unknown } | { method_1418: () => number };
                  start: () => void;
                  method_1347: () => void;
              }
            | { method_1396: () => number }
            | null
            | undefined) = var3;
        field_5085 = false;
        (method_4413 as ((arg0: typeof var3) => void) & typeof method_4413)(var3);
    }

    // 783 obf: bootstrap.blu._kdb
    static method_1618(arg0: boolean): undefined {
        if (!field_5073) {
            return;
        }
        if (!field_5064) {
            return;
        }
        const var1 = method_4427(SoundType.field_1484);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1349().method_1418();
            var1[var2]!.method_1347(2);
            if (method_4416 !== undefined && arg0) {
                method_4416(
                    (
                        field_5089[var2]!.method_1349() as (
                            { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean }
                        ) & {
                            method_1418: () => unknown;
                        }
                    ).method_1418()
                );
            }
        }
        field_5077 = -1;
        field_5078 = -1;
    }

    // 783 obf: bootstrap.blu._kdd
    static method_1623(arg0: number, arg1?: number): undefined {
        if (!field_5073) {
            return;
        }
        if (field_5075) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4427(SoundType.field_1484);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1409(150);
                }
            }
            field_5078 = field_5077;
            field_5077 = -1;
            const var3 = method_4424(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1649: unknown }).field_1649;
            const var5 = (method_4420 as ((arg0: typeof var4) => { method_1396: () => number } | undefined) & typeof method_4420)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1407: (arg0: number) => void }).method_1407(SubBussType.field_1455);
            (var5 as typeof var5 & { method_1343: (arg0: number) => void }).method_1343(1);
            (var5 as typeof var5 & { method_1400: (arg0: boolean, arg1: number) => void }).method_1400(false, 0);
            const var6 = {
                field_1638: var5,
                field_1648: SoundSystem,
                type: SoundType.field_1484
            };
            (
                var5 as typeof var5 & {
                    method_1402: (arg0: { field_1638: { method_1396: () => number }; field_1648: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1402(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5075 = true;
            field_5076 = var5;
            (method_4413 as ((arg0: typeof var5) => void) & typeof method_4413)(var5);
        }
    }

    // 783 obf: bootstrap.blu._kdm
    static method_1624(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._kbl
            method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 783 obf: bootstrap._kbn
            method_1598: (
                arg0: unknown,
                arg1: {
                    field_1632: unknown;
                    method_1412: (arg0: number, arg1: boolean) => void;
                    method_1405: (arg0: unknown) => void;
                    method_1403: () => { type: unknown };
                    method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                    method_1413: () => unknown;
                    start: () => void;
                    method_1396: () => number;
                    method_1347: () => void;
                    method_1410: () => void;
                    method_1414: () => void;
                    method_1415: () => void;
                    method_740: () => void;
                    method_1411: () => void;
                    method_1408: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 783 obf: bootstrap._kbp
            method_1599: (arg0: unknown) => undefined;

            // 783 obf: bootstrap._kbq
            method_1600: (arg0: unknown) => undefined;

            // 783 obf: bootstrap._kbr
            method_1601: (arg0: unknown) => undefined;

            // 783 obf: bootstrap._kbs
            method_1602: () => void;

            // 783 obf: bootstrap._kbt
            method_1603: (arg0: boolean) => void;

            // 783 obf: bootstrap._kbv
            method_1604: () => void;

            // 783 obf: bootstrap._kbw
            method_1605: () => void;

            // 783 obf: bootstrap._kbx
            method_1606: () => void;

            // 783 obf: bootstrap._kby
            method_1607: () => void;

            // 783 obf: bootstrap._kbz
            method_1608: () => void;

            // 783 obf: bootstrap._kca
            method_1609: () => void;

            // 783 obf: bootstrap._kcb
            method_1610: () => void;

            // 783 obf: bootstrap._bg
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 783 obf: bootstrap._eew
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 783 obf: bootstrap._kcc
            method_1611: (arg0: unknown, arg1: number) => void;

            // 783 obf: bootstrap._kce
            method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 783 obf: bootstrap._kcf
            method_1334: (arg0?: unknown) => void;

            // 783 obf: bootstrap._pf
            method_46: (
                arg0: {
                    // 783 obf: bootstrap._jo
                    ready: () => unknown;

                    // 783 obf: bootstrap._kgt
                    method_742: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._kgs
                    method_741: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._khd
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 783 obf: bootstrap._kcu
            method_1613: (arg0: number, arg1?: boolean) => void;

            // 783 obf: bootstrap._kck
            method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;

            // 783 obf: bootstrap._kcl
            method_1615: (arg0?: {
                method_1403: () => { is3D: unknown; maxDistance: unknown };
                method_745: () => unknown;
                field_1632: unknown;
                start: () => void;
            }) => undefined;

            // 783 obf: bootstrap._kcm
            method_1616: (arg0: number) => void;

            // 783 obf: bootstrap._kcn
            method_1617: (arg0: boolean) => void;

            // 783 obf: bootstrap._kdb
            method_1618: (arg0: boolean) => undefined;

            // 783 obf: bootstrap._kco
            method_1619: (arg0?: number[]) => undefined;

            // 783 obf: bootstrap._kcp
            method_1620: (arg0: number) => undefined;

            // 783 obf: bootstrap._kcw
            method_1621: (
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

            // 783 obf: bootstrap._kda
            method_1622: (arg0: number, arg1: number) => undefined;

            // 783 obf: bootstrap._kdd
            method_1623: (arg0: number, arg1?: number) => undefined;

            // 783 obf: bootstrap._kdm
            method_1624: (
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

            // 783 obf: bootstrap._kdp
            method_1625: (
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

            // 783 obf: bootstrap._kdz
            method_1626: (
                arg0:
                    | {
                          method_1405: (arg0: unknown) => void;
                          method_1403: () => { type: unknown };
                          method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                          field_1632: unknown;
                          method_1413: () => unknown;
                          start: () => void;
                          method_1396: () => number;
                          method_1347: () => void;
                          method_1410: () => void;
                          method_1414: () => void;
                          method_1415: () => void;
                          method_740: () => void;
                          method_1411: () => void;
                          method_1408: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 783 obf: bootstrap._kea
            method_1627: (arg0: unknown, arg1?: boolean) => undefined;

            // 783 obf: bootstrap._io
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1396: () => number } | undefined {
        if (!field_5073) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, Math.min(arg10!, 255));
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1564;
        }
        if (arg6 !== SoundShape.field_1564) {
            if (!method_4419(field_5095, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1454;
        }
        const var1 = method_4424(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1649: unknown }).field_1649;
        const var3 = (method_4420 as ((arg0: typeof var2) => { method_1396: () => number } | undefined) & typeof method_4420)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1407: (arg0: unknown) => void }).method_1407(arg4);
        (
            var3 as typeof var3 & {
                method_1405: (arg0: {
                    // 783 obf: bootstrap._kbl
                    method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 783 obf: bootstrap._kbn
                    method_1598: (
                        arg0: unknown,
                        arg1: {
                            field_1632: unknown;
                            method_1412: (arg0: number, arg1: boolean) => void;
                            method_1405: (arg0: unknown) => void;
                            method_1403: () => { type: unknown };
                            method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                            method_1413: () => unknown;
                            start: () => void;
                            method_1396: () => number;
                            method_1347: () => void;
                            method_1410: () => void;
                            method_1414: () => void;
                            method_1415: () => void;
                            method_740: () => void;
                            method_1411: () => void;
                            method_1408: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 783 obf: bootstrap._kbp
                    method_1599: (arg0: unknown) => undefined;

                    // 783 obf: bootstrap._kbq
                    method_1600: (arg0: unknown) => undefined;

                    // 783 obf: bootstrap._kbr
                    method_1601: (arg0: unknown) => undefined;

                    // 783 obf: bootstrap._kbs
                    method_1602: () => void;

                    // 783 obf: bootstrap._kbt
                    method_1603: (arg0: boolean) => void;

                    // 783 obf: bootstrap._kbv
                    method_1604: () => void;

                    // 783 obf: bootstrap._kbw
                    method_1605: () => void;

                    // 783 obf: bootstrap._kbx
                    method_1606: () => void;

                    // 783 obf: bootstrap._kby
                    method_1607: () => void;

                    // 783 obf: bootstrap._kbz
                    method_1608: () => void;

                    // 783 obf: bootstrap._kca
                    method_1609: () => void;

                    // 783 obf: bootstrap._kcb
                    method_1610: () => void;

                    // 783 obf: bootstrap._bg
                    method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 783 obf: bootstrap._eew
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 783 obf: bootstrap._kcc
                    method_1611: (arg0: unknown, arg1: number) => void;

                    // 783 obf: bootstrap._kce
                    method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 783 obf: bootstrap._kcf
                    method_1334: (arg0?: unknown) => void;

                    // 783 obf: bootstrap._pf
                    method_46: (
                        arg0: {
                            // 783 obf: bootstrap._jo
                            ready: () => unknown;

                            // 783 obf: bootstrap._kgt
                            method_742: (arg0: Float32Array) => void;

                            // 783 obf: bootstrap._kgs
                            method_741: (arg0: Float32Array) => void;

                            // 783 obf: bootstrap._khd
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 783 obf: bootstrap._kcu
                    method_1613: (arg0: number, arg1?: boolean) => void;

                    // 783 obf: bootstrap._kck
                    method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;

                    // 783 obf: bootstrap._kcl
                    method_1615: (arg0?: {
                        method_1403: () => { is3D: unknown; maxDistance: unknown };
                        method_745: () => unknown;
                        field_1632: unknown;
                        start: () => void;
                    }) => undefined;

                    // 783 obf: bootstrap._kcm
                    method_1616: (arg0: number) => void;

                    // 783 obf: bootstrap._kcn
                    method_1617: (arg0: boolean) => void;

                    // 783 obf: bootstrap._kdb
                    method_1618: (arg0: boolean) => undefined;

                    // 783 obf: bootstrap._kco
                    method_1619: (arg0?: number[]) => undefined;

                    // 783 obf: bootstrap._kcp
                    method_1620: (arg0: number) => undefined;

                    // 783 obf: bootstrap._kcw
                    method_1621: (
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

                    // 783 obf: bootstrap._kda
                    method_1622: (arg0: number, arg1: number) => undefined;

                    // 783 obf: bootstrap._kdd
                    method_1623: (arg0: number, arg1?: number) => undefined;

                    // 783 obf: bootstrap._kdm
                    method_1624: (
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

                    // 783 obf: bootstrap._kdp
                    method_1625: (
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

                    // 783 obf: bootstrap._kdz
                    method_1626: (
                        arg0:
                            | {
                                  method_1405: (arg0: unknown) => void;
                                  method_1403: () => { type: unknown };
                                  method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                  field_1632: unknown;
                                  method_1413: () => unknown;
                                  start: () => void;
                                  method_1396: () => number;
                                  method_1347: () => void;
                                  method_1410: () => void;
                                  method_1414: () => void;
                                  method_1415: () => void;
                                  method_740: () => void;
                                  method_1411: () => void;
                                  method_1408: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 783 obf: bootstrap._kea
                    method_1627: (arg0: unknown, arg1?: boolean) => undefined;

                    // 783 obf: bootstrap._io
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                }) => void;
            }
        ).method_1405(arg5);
        if (arg6 !== SoundShape.field_1564) {
            (var3 as typeof var3 & { method_1398: (arg0: boolean) => void }).method_1398(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1489 * MapConstants.field_1586 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_1586 : 0;
            (var3 as typeof var3 & { method_1362: (arg0: number, arg1: number) => void }).method_1362(var4, var5);
            if (arg6 === SoundShape.field_1560) {
                const var6: {
                    // 783 obf: bootstrap.blu.ab._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.ab._kde
                    field_1633: number;
                    // 783 obf: bootstrap.blu.ab._kdf
                    field_1635: number;
                    // 783 obf: bootstrap.blu.ab._kdg
                    field_1634: number;
                    // 783 obf: bootstrap.blu.ab.level
                    level: number;
                    // 783 obf: bootstrap.blu.ab.width
                    width: number;
                    // 783 obf: bootstrap.blu.ab.length
                    length: number;
                    // 783 obf: bootstrap.blu.ab._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.ab.maxDistance
                    maxDistance: number;
                    // 783 obf: bootstrap.blu.ab._kdi
                    field_1438: boolean;
                    // 783 obf: bootstrap.blu.ab._kdj
                    field_1637: unknown[];
                    // 783 obf: bootstrap.blu.ab._kdl
                    field_1643: boolean;
                } = new (
                    method_4410 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 783 obf: bootstrap.blu.ab._kcx
                        field_1638: unknown;
                        // 783 obf: bootstrap.blu.ab._kde
                        field_1633: number;
                        // 783 obf: bootstrap.blu.ab._kdf
                        field_1635: number;
                        // 783 obf: bootstrap.blu.ab._kdg
                        field_1634: number;
                        // 783 obf: bootstrap.blu.ab.level
                        level: number;
                        // 783 obf: bootstrap.blu.ab.width
                        width: number;
                        // 783 obf: bootstrap.blu.ab.length
                        length: number;
                        // 783 obf: bootstrap.blu.ab._jl
                        field_1489: number;
                        // 783 obf: bootstrap.blu.ab.maxDistance
                        maxDistance: number;
                        // 783 obf: bootstrap.blu.ab._kdi
                        field_1438: boolean;
                        // 783 obf: bootstrap.blu.ab._kdj
                        field_1637: unknown[];
                        // 783 obf: bootstrap.blu.ab._kdl
                        field_1643: boolean;
                    }) &
                        typeof method_4410
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1356: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 783 obf: bootstrap._kcx
                                    field_1638: { method_1403: () => { type: number } };
                                    // 783 obf: bootstrap._thx
                                    field_1433: unknown;

                                    // 783 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap._jpu
                                    method_1357: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 783 obf: bootstrap._jl
                                    field_1489: unknown;
                                    // 783 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 783 obf: bootstrap._jol
                                    field_1445: number;
                                    // 783 obf: bootstrap._kdt
                                    field_1639: Float32Array;
                                    // 783 obf: bootstrap._kdu
                                    field_1640: Float32Array;
                                    // 783 obf: bootstrap._kdv
                                    field_1641: Float32Array;
                                    // 783 obf: bootstrap._kdw
                                    field_1642: Float32Array;
                                    // 783 obf: bootstrap.level
                                    level: unknown;
                                    // 783 obf: bootstrap._thy
                                    field_1434: boolean;
                                    // 783 obf: bootstrap._thz
                                    field_1435: number;
                                    // 783 obf: bootstrap._tia
                                    field_1436: number;

                                    // 783 obf: bootstrap._jpj
                                    method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 783 obf: bootstrap._tie
                                    field_1437: unknown;
                                    // 783 obf: bootstrap._kdl
                                    field_1643: boolean;

                                    // 783 obf: bootstrap._jpi
                                    method_1358: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 783 obf: bootstrap._kdj
                                    field_1637: number[];
                                }
                            ) => void,
                            arg1: {
                                // 783 obf: bootstrap.blu.ab._kcx
                                field_1638: unknown;
                                // 783 obf: bootstrap.blu.ab._kde
                                field_1633: number;
                                // 783 obf: bootstrap.blu.ab._kdf
                                field_1635: number;
                                // 783 obf: bootstrap.blu.ab._kdg
                                field_1634: number;
                                // 783 obf: bootstrap.blu.ab.level
                                level: number;
                                // 783 obf: bootstrap.blu.ab.width
                                width: number;
                                // 783 obf: bootstrap.blu.ab.length
                                length: number;
                                // 783 obf: bootstrap.blu.ab._jl
                                field_1489: number;
                                // 783 obf: bootstrap.blu.ab.maxDistance
                                maxDistance: number;
                                // 783 obf: bootstrap.blu.ab._kdi
                                field_1438: boolean;
                                // 783 obf: bootstrap.blu.ab._kdj
                                field_1637: unknown[];
                                // 783 obf: bootstrap.blu.ab._kdl
                                field_1643: boolean;
                            }
                        ) => void;
                    }
                ).method_1356(method_4412, var6);
            } else if (arg6 === SoundShape.field_1561) {
                const var7: {
                    // 783 obf: bootstrap.blu.ab._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.ab._kde
                    field_1633: number;
                    // 783 obf: bootstrap.blu.ab._kdf
                    field_1635: number;
                    // 783 obf: bootstrap.blu.ab._kdg
                    field_1634: number;
                    // 783 obf: bootstrap.blu.ab.level
                    level: number;
                    // 783 obf: bootstrap.blu.ab.width
                    width: number;
                    // 783 obf: bootstrap.blu.ab.length
                    length: number;
                    // 783 obf: bootstrap.blu.ab._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.ab.maxDistance
                    maxDistance: number;
                    // 783 obf: bootstrap.blu.ab._kdi
                    field_1438: boolean;
                    // 783 obf: bootstrap.blu.ab._kdj
                    field_1637: unknown[];
                    // 783 obf: bootstrap.blu.ab._kdl
                    field_1643: boolean;
                } = new (
                    method_4410 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 783 obf: bootstrap.blu.ab._kcx
                        field_1638: unknown;
                        // 783 obf: bootstrap.blu.ab._kde
                        field_1633: number;
                        // 783 obf: bootstrap.blu.ab._kdf
                        field_1635: number;
                        // 783 obf: bootstrap.blu.ab._kdg
                        field_1634: number;
                        // 783 obf: bootstrap.blu.ab.level
                        level: number;
                        // 783 obf: bootstrap.blu.ab.width
                        width: number;
                        // 783 obf: bootstrap.blu.ab.length
                        length: number;
                        // 783 obf: bootstrap.blu.ab._jl
                        field_1489: number;
                        // 783 obf: bootstrap.blu.ab.maxDistance
                        maxDistance: number;
                        // 783 obf: bootstrap.blu.ab._kdi
                        field_1438: boolean;
                        // 783 obf: bootstrap.blu.ab._kdj
                        field_1637: unknown[];
                        // 783 obf: bootstrap.blu.ab._kdl
                        field_1643: boolean;
                    }) &
                        typeof method_4410
                )(var3, arg8, arg9, arg7);
                var7.field_1643 = false;
                (
                    var3 as typeof var3 & {
                        method_1356: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 783 obf: bootstrap._thx
                                    field_1433: unknown;

                                    // 783 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 783 obf: bootstrap._kde
                                    field_1633: number;
                                    // 783 obf: bootstrap._kdg
                                    field_1634: number;
                                    // 783 obf: bootstrap._kdf
                                    field_1635: unknown;
                                    // 783 obf: bootstrap._jl
                                    field_1489: number;
                                    // 783 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 783 obf: bootstrap.width
                                    width: number;
                                    // 783 obf: bootstrap.length
                                    length: number;

                                    // 783 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap._jpu
                                    method_1357: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 783 obf: bootstrap._jol
                                    field_1445: number;
                                    // 783 obf: bootstrap._kdr
                                    field_1636: Float32Array;
                                    // 783 obf: bootstrap.level
                                    level: unknown;
                                    // 783 obf: bootstrap._thy
                                    field_1434: boolean;
                                    // 783 obf: bootstrap._thz
                                    field_1435: number;
                                    // 783 obf: bootstrap._tia
                                    field_1436: number;

                                    // 783 obf: bootstrap._jpj
                                    method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 783 obf: bootstrap._tie
                                    field_1437: unknown;
                                    // 783 obf: bootstrap._kdj
                                    field_1637: number[];
                                }
                            ) => void,
                            arg1: {
                                // 783 obf: bootstrap.blu.ab._kcx
                                field_1638: unknown;
                                // 783 obf: bootstrap.blu.ab._kde
                                field_1633: number;
                                // 783 obf: bootstrap.blu.ab._kdf
                                field_1635: number;
                                // 783 obf: bootstrap.blu.ab._kdg
                                field_1634: number;
                                // 783 obf: bootstrap.blu.ab.level
                                level: number;
                                // 783 obf: bootstrap.blu.ab.width
                                width: number;
                                // 783 obf: bootstrap.blu.ab.length
                                length: number;
                                // 783 obf: bootstrap.blu.ab._jl
                                field_1489: number;
                                // 783 obf: bootstrap.blu.ab.maxDistance
                                maxDistance: number;
                                // 783 obf: bootstrap.blu.ab._kdi
                                field_1438: boolean;
                                // 783 obf: bootstrap.blu.ab._kdj
                                field_1637: unknown[];
                                // 783 obf: bootstrap.blu.ab._kdl
                                field_1643: boolean;
                            }
                        ) => void;
                    }
                ).method_1356(method_4411, var7);
            } else if (arg6 === SoundShape.field_1562) {
                const var8: {
                    // 783 obf: bootstrap.blu.ab._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.ab._kde
                    field_1633: number;
                    // 783 obf: bootstrap.blu.ab._kdf
                    field_1635: number;
                    // 783 obf: bootstrap.blu.ab._kdg
                    field_1634: number;
                    // 783 obf: bootstrap.blu.ab.level
                    level: number;
                    // 783 obf: bootstrap.blu.ab.width
                    width: number;
                    // 783 obf: bootstrap.blu.ab.length
                    length: number;
                    // 783 obf: bootstrap.blu.ab._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.ab.maxDistance
                    maxDistance: number;
                    // 783 obf: bootstrap.blu.ab._kdi
                    field_1438: boolean;
                    // 783 obf: bootstrap.blu.ab._kdj
                    field_1637: unknown[];
                    // 783 obf: bootstrap.blu.ab._kdl
                    field_1643: boolean;
                } = new (
                    method_4410 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 783 obf: bootstrap.blu.ab._kcx
                        field_1638: unknown;
                        // 783 obf: bootstrap.blu.ab._kde
                        field_1633: number;
                        // 783 obf: bootstrap.blu.ab._kdf
                        field_1635: number;
                        // 783 obf: bootstrap.blu.ab._kdg
                        field_1634: number;
                        // 783 obf: bootstrap.blu.ab.level
                        level: number;
                        // 783 obf: bootstrap.blu.ab.width
                        width: number;
                        // 783 obf: bootstrap.blu.ab.length
                        length: number;
                        // 783 obf: bootstrap.blu.ab._jl
                        field_1489: number;
                        // 783 obf: bootstrap.blu.ab.maxDistance
                        maxDistance: number;
                        // 783 obf: bootstrap.blu.ab._kdi
                        field_1438: boolean;
                        // 783 obf: bootstrap.blu.ab._kdj
                        field_1637: unknown[];
                        // 783 obf: bootstrap.blu.ab._kdl
                        field_1643: boolean;
                    }) &
                        typeof method_4410
                )(var3, arg8, arg9, arg7);
                var8.field_1438 = false;
                (
                    var3 as typeof var3 & {
                        method_1356: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 783 obf: bootstrap._kcx
                                    field_1638: { method_1403: () => { type: number } };
                                    // 783 obf: bootstrap._thx
                                    field_1433: unknown;

                                    // 783 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap._jpu
                                    method_1357: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 783 obf: bootstrap._jl
                                    field_1489: unknown;
                                    // 783 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 783 obf: bootstrap._jol
                                    field_1445: number;
                                    // 783 obf: bootstrap._kdt
                                    field_1639: Float32Array;
                                    // 783 obf: bootstrap._kdu
                                    field_1640: Float32Array;
                                    // 783 obf: bootstrap._kdv
                                    field_1641: Float32Array;
                                    // 783 obf: bootstrap._kdw
                                    field_1642: Float32Array;
                                    // 783 obf: bootstrap.level
                                    level: unknown;
                                    // 783 obf: bootstrap._thy
                                    field_1434: boolean;
                                    // 783 obf: bootstrap._thz
                                    field_1435: number;
                                    // 783 obf: bootstrap._tia
                                    field_1436: number;

                                    // 783 obf: bootstrap._jpj
                                    method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 783 obf: bootstrap._tie
                                    field_1437: unknown;
                                    // 783 obf: bootstrap._kdl
                                    field_1643: boolean;

                                    // 783 obf: bootstrap._jpi
                                    method_1358: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 783 obf: bootstrap._kdj
                                    field_1637: number[];
                                }
                            ) => void,
                            arg1: {
                                // 783 obf: bootstrap.blu.ab._kcx
                                field_1638: unknown;
                                // 783 obf: bootstrap.blu.ab._kde
                                field_1633: number;
                                // 783 obf: bootstrap.blu.ab._kdf
                                field_1635: number;
                                // 783 obf: bootstrap.blu.ab._kdg
                                field_1634: number;
                                // 783 obf: bootstrap.blu.ab.level
                                level: number;
                                // 783 obf: bootstrap.blu.ab.width
                                width: number;
                                // 783 obf: bootstrap.blu.ab.length
                                length: number;
                                // 783 obf: bootstrap.blu.ab._jl
                                field_1489: number;
                                // 783 obf: bootstrap.blu.ab.maxDistance
                                maxDistance: number;
                                // 783 obf: bootstrap.blu.ab._kdi
                                field_1438: boolean;
                                // 783 obf: bootstrap.blu.ab._kdj
                                field_1637: unknown[];
                                // 783 obf: bootstrap.blu.ab._kdl
                                field_1643: boolean;
                            }
                        ) => void;
                    }
                ).method_1356(method_4412, var8);
            } else if (arg6 === SoundShape.field_1563) {
                const var9: {
                    // 783 obf: bootstrap.blu.ab._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.ab._kde
                    field_1633: number;
                    // 783 obf: bootstrap.blu.ab._kdf
                    field_1635: number;
                    // 783 obf: bootstrap.blu.ab._kdg
                    field_1634: number;
                    // 783 obf: bootstrap.blu.ab.level
                    level: number;
                    // 783 obf: bootstrap.blu.ab.width
                    width: number;
                    // 783 obf: bootstrap.blu.ab.length
                    length: number;
                    // 783 obf: bootstrap.blu.ab._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.ab.maxDistance
                    maxDistance: number;
                    // 783 obf: bootstrap.blu.ab._kdi
                    field_1438: boolean;
                    // 783 obf: bootstrap.blu.ab._kdj
                    field_1637: unknown[];
                    // 783 obf: bootstrap.blu.ab._kdl
                    field_1643: boolean;
                } = new (
                    method_4410 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 783 obf: bootstrap.blu.ab._kcx
                        field_1638: unknown;
                        // 783 obf: bootstrap.blu.ab._kde
                        field_1633: number;
                        // 783 obf: bootstrap.blu.ab._kdf
                        field_1635: number;
                        // 783 obf: bootstrap.blu.ab._kdg
                        field_1634: number;
                        // 783 obf: bootstrap.blu.ab.level
                        level: number;
                        // 783 obf: bootstrap.blu.ab.width
                        width: number;
                        // 783 obf: bootstrap.blu.ab.length
                        length: number;
                        // 783 obf: bootstrap.blu.ab._jl
                        field_1489: number;
                        // 783 obf: bootstrap.blu.ab.maxDistance
                        maxDistance: number;
                        // 783 obf: bootstrap.blu.ab._kdi
                        field_1438: boolean;
                        // 783 obf: bootstrap.blu.ab._kdj
                        field_1637: unknown[];
                        // 783 obf: bootstrap.blu.ab._kdl
                        field_1643: boolean;
                    }) &
                        typeof method_4410
                )(var3, arg8, arg9, arg7);
                var9.field_1643 = false;
                var9.field_1438 = false;
                (
                    var3 as typeof var3 & {
                        method_1356: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 783 obf: bootstrap._thx
                                    field_1433: unknown;

                                    // 783 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 783 obf: bootstrap._kde
                                    field_1633: number;
                                    // 783 obf: bootstrap._kdg
                                    field_1634: number;
                                    // 783 obf: bootstrap._kdf
                                    field_1635: unknown;
                                    // 783 obf: bootstrap._jl
                                    field_1489: number;
                                    // 783 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 783 obf: bootstrap.width
                                    width: number;
                                    // 783 obf: bootstrap.length
                                    length: number;

                                    // 783 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 783 obf: bootstrap._jpu
                                    method_1357: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 783 obf: bootstrap._jol
                                    field_1445: number;
                                    // 783 obf: bootstrap._kdr
                                    field_1636: Float32Array;
                                    // 783 obf: bootstrap.level
                                    level: unknown;
                                    // 783 obf: bootstrap._thy
                                    field_1434: boolean;
                                    // 783 obf: bootstrap._thz
                                    field_1435: number;
                                    // 783 obf: bootstrap._tia
                                    field_1436: number;

                                    // 783 obf: bootstrap._jpj
                                    method_1359: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 783 obf: bootstrap._tie
                                    field_1437: unknown;
                                    // 783 obf: bootstrap._kdj
                                    field_1637: number[];
                                }
                            ) => void,
                            arg1: {
                                // 783 obf: bootstrap.blu.ab._kcx
                                field_1638: unknown;
                                // 783 obf: bootstrap.blu.ab._kde
                                field_1633: number;
                                // 783 obf: bootstrap.blu.ab._kdf
                                field_1635: number;
                                // 783 obf: bootstrap.blu.ab._kdg
                                field_1634: number;
                                // 783 obf: bootstrap.blu.ab.level
                                level: number;
                                // 783 obf: bootstrap.blu.ab.width
                                width: number;
                                // 783 obf: bootstrap.blu.ab.length
                                length: number;
                                // 783 obf: bootstrap.blu.ab._jl
                                field_1489: number;
                                // 783 obf: bootstrap.blu.ab.maxDistance
                                maxDistance: number;
                                // 783 obf: bootstrap.blu.ab._kdi
                                field_1438: boolean;
                                // 783 obf: bootstrap.blu.ab._kdj
                                field_1637: unknown[];
                                // 783 obf: bootstrap.blu.ab._kdl
                                field_1643: boolean;
                            }
                        ) => void;
                    }
                ).method_1356(method_4411, var9);
            }
        }
        (var3 as typeof var3 & { method_1343: (arg0: number) => void }).method_1343(arg3 / 255);
        (var3 as typeof var3 & { method_1404: (arg0: number) => void }).method_1404(arg10 / 255);
        (var3 as typeof var3 & { method_1400: (arg0: boolean, arg1: number) => void }).method_1400(arg2 !== 0, arg2);
        (
            var3 as typeof var3 & {
                method_1402: (arg0: {
                    // 783 obf: bootstrap.blu.c._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.c._kcz
                    field_1648: {
                        method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1598: (
                            arg0: unknown,
                            arg1: {
                                field_1632: unknown;
                                method_1412: (arg0: number, arg1: boolean) => void;
                                method_1405: (arg0: {
                                    method_1597: unknown;
                                    method_1598: unknown;
                                    method_1599: unknown;
                                    method_1600: unknown;
                                    method_1601: unknown;
                                    method_1602: unknown;
                                    method_1603: unknown;
                                    method_1604: unknown;
                                    method_1605: unknown;
                                    method_1606: unknown;
                                    method_1607: unknown;
                                    method_1608: unknown;
                                    method_1609: unknown;
                                    method_1610: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1611: unknown;
                                    method_1612: unknown;
                                    method_1334: unknown;
                                    method_46: unknown;
                                    method_1613: unknown;
                                    method_1614: unknown;
                                    method_1615: unknown;
                                    method_1616: unknown;
                                    method_1617: unknown;
                                    method_1618: unknown;
                                    method_1619: unknown;
                                    method_1620: unknown;
                                    method_1621: unknown;
                                    method_1622: unknown;
                                    method_1623: unknown;
                                    method_1624: unknown;
                                    method_1625: unknown;
                                    method_1626: unknown;
                                    method_1627: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1403: () => { type: unknown };
                                method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                method_1413: () => unknown;
                                start: () => void;
                                method_1396: () => number;
                                method_1347: () => void;
                                method_1410: () => void;
                                method_1414: () => void;
                                method_1415: () => void;
                                method_740: () => void;
                                method_1411: () => void;
                                method_1408: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1599: (arg0: unknown) => undefined;
                        method_1600: (arg0: unknown) => undefined;
                        method_1601: (arg0: unknown) => undefined;
                        method_1602: () => void;
                        method_1603: (arg0: boolean) => void;
                        method_1604: () => void;
                        method_1605: () => void;
                        method_1606: () => void;
                        method_1607: () => void;
                        method_1608: () => void;
                        method_1609: () => void;
                        method_1610: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1611: (arg0: unknown, arg1: number) => void;
                        method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1334: (arg0?: unknown) => void;
                        method_46: (
                            arg0: {
                                // 783 obf: bootstrap._jo
                                ready: () => unknown;

                                // 783 obf: bootstrap._kgt
                                method_742: (arg0: Float32Array) => void;

                                // 783 obf: bootstrap._kgs
                                method_741: (arg0: Float32Array) => void;

                                // 783 obf: bootstrap._khd
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1613: (arg0: number, arg1?: boolean) => void;
                        method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
                        method_1615: (arg0?: {
                            method_1403: () => { is3D: unknown; maxDistance: unknown };
                            method_745: () => unknown;
                            field_1632: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1616: (arg0: number) => void;
                        method_1617: (arg0: boolean) => void;
                        method_1618: (arg0: boolean) => undefined;
                        method_1619: (arg0?: number[]) => undefined;
                        method_1620: (arg0: number) => undefined;
                        method_1621: (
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
                        method_1622: (arg0: number, arg1: number) => undefined;
                        method_1623: (arg0: number, arg1?: number) => undefined;
                        method_1624: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1599: (arg0: unknown) => unknown;
                                method_1600: (arg0: unknown) => unknown;
                                method_1601: (arg0: unknown) => unknown;
                                method_1602: () => unknown;
                                method_1603: (arg0: unknown) => unknown;
                                method_1604: () => unknown;
                                method_1605: () => unknown;
                                method_1606: () => unknown;
                                method_1607: () => unknown;
                                method_1608: () => unknown;
                                method_1609: () => unknown;
                                method_1610: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1611: (arg0: unknown, arg1: unknown) => unknown;
                                method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1334: (arg0?: unknown) => unknown;
                                method_46: (arg0: unknown, arg1: unknown) => unknown;
                                method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1614: (arg0?: unknown) => unknown;
                                method_1615: (arg0?: unknown) => unknown;
                                method_1616: (arg0: unknown) => unknown;
                                method_1617: (arg0: unknown) => unknown;
                                method_1618: (arg0: unknown) => unknown;
                                method_1619: (arg0?: unknown) => unknown;
                                method_1620: (arg0: unknown) => unknown;
                                method_1621: (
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
                                method_1622: (arg0: unknown, arg1: unknown) => unknown;
                                method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1624: (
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
                                method_1625: (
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
                                method_1626: (arg0: unknown) => unknown;
                                method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1625: (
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
                        method_1626: (
                            arg0:
                                | {
                                      method_1405: (arg0: {
                                          method_1597: unknown;
                                          method_1598: unknown;
                                          method_1599: unknown;
                                          method_1600: unknown;
                                          method_1601: unknown;
                                          method_1602: unknown;
                                          method_1603: unknown;
                                          method_1604: unknown;
                                          method_1605: unknown;
                                          method_1606: unknown;
                                          method_1607: unknown;
                                          method_1608: unknown;
                                          method_1609: unknown;
                                          method_1610: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1611: unknown;
                                          method_1612: unknown;
                                          method_1334: unknown;
                                          method_46: unknown;
                                          method_1613: unknown;
                                          method_1614: unknown;
                                          method_1615: unknown;
                                          method_1616: unknown;
                                          method_1617: unknown;
                                          method_1618: unknown;
                                          method_1619: unknown;
                                          method_1620: unknown;
                                          method_1621: unknown;
                                          method_1622: unknown;
                                          method_1623: unknown;
                                          method_1624: unknown;
                                          method_1625: unknown;
                                          method_1626: unknown;
                                          method_1627: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1403: () => { type: unknown };
                                      method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                      field_1632: unknown;
                                      method_1413: () => unknown;
                                      start: () => void;
                                      method_1396: () => number;
                                      method_1347: () => void;
                                      method_1410: () => void;
                                      method_1414: () => void;
                                      method_1415: () => void;
                                      method_740: () => void;
                                      method_1411: () => void;
                                      method_1408: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 783 obf: bootstrap.blu.c.type
                    type: unknown;
                    // 783 obf: bootstrap.blu.c._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1402(
            new (
                method_4428 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 783 obf: bootstrap.blu.c._kcx
                    field_1638: unknown;
                    // 783 obf: bootstrap.blu.c._kcz
                    field_1648: {
                        method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1598: (
                            arg0: unknown,
                            arg1: {
                                field_1632: unknown;
                                method_1412: (arg0: number, arg1: boolean) => void;
                                method_1405: (arg0: {
                                    method_1597: unknown;
                                    method_1598: unknown;
                                    method_1599: unknown;
                                    method_1600: unknown;
                                    method_1601: unknown;
                                    method_1602: unknown;
                                    method_1603: unknown;
                                    method_1604: unknown;
                                    method_1605: unknown;
                                    method_1606: unknown;
                                    method_1607: unknown;
                                    method_1608: unknown;
                                    method_1609: unknown;
                                    method_1610: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1611: unknown;
                                    method_1612: unknown;
                                    method_1334: unknown;
                                    method_46: unknown;
                                    method_1613: unknown;
                                    method_1614: unknown;
                                    method_1615: unknown;
                                    method_1616: unknown;
                                    method_1617: unknown;
                                    method_1618: unknown;
                                    method_1619: unknown;
                                    method_1620: unknown;
                                    method_1621: unknown;
                                    method_1622: unknown;
                                    method_1623: unknown;
                                    method_1624: unknown;
                                    method_1625: unknown;
                                    method_1626: unknown;
                                    method_1627: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1403: () => { type: unknown };
                                method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                method_1413: () => unknown;
                                start: () => void;
                                method_1396: () => number;
                                method_1347: () => void;
                                method_1410: () => void;
                                method_1414: () => void;
                                method_1415: () => void;
                                method_740: () => void;
                                method_1411: () => void;
                                method_1408: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1599: (arg0: unknown) => undefined;
                        method_1600: (arg0: unknown) => undefined;
                        method_1601: (arg0: unknown) => undefined;
                        method_1602: () => void;
                        method_1603: (arg0: boolean) => void;
                        method_1604: () => void;
                        method_1605: () => void;
                        method_1606: () => void;
                        method_1607: () => void;
                        method_1608: () => void;
                        method_1609: () => void;
                        method_1610: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1611: (arg0: unknown, arg1: number) => void;
                        method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1334: (arg0?: unknown) => void;
                        method_46: (
                            arg0: {
                                // 783 obf: bootstrap._jo
                                ready: () => unknown;

                                // 783 obf: bootstrap._kgt
                                method_742: (arg0: Float32Array) => void;

                                // 783 obf: bootstrap._kgs
                                method_741: (arg0: Float32Array) => void;

                                // 783 obf: bootstrap._khd
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1613: (arg0: number, arg1?: boolean) => void;
                        method_1614: (arg0?: { method_1403: () => { type: unknown }; method_1347: () => void }) => undefined;
                        method_1615: (arg0?: {
                            method_1403: () => { is3D: unknown; maxDistance: unknown };
                            method_745: () => unknown;
                            field_1632: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1616: (arg0: number) => void;
                        method_1617: (arg0: boolean) => void;
                        method_1618: (arg0: boolean) => undefined;
                        method_1619: (arg0?: number[]) => undefined;
                        method_1620: (arg0: number) => undefined;
                        method_1621: (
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
                        method_1622: (arg0: number, arg1: number) => undefined;
                        method_1623: (arg0: number, arg1?: number) => undefined;
                        method_1624: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1597: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1598: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1599: (arg0: unknown) => unknown;
                                method_1600: (arg0: unknown) => unknown;
                                method_1601: (arg0: unknown) => unknown;
                                method_1602: () => unknown;
                                method_1603: (arg0: unknown) => unknown;
                                method_1604: () => unknown;
                                method_1605: () => unknown;
                                method_1606: () => unknown;
                                method_1607: () => unknown;
                                method_1608: () => unknown;
                                method_1609: () => unknown;
                                method_1610: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1611: (arg0: unknown, arg1: unknown) => unknown;
                                method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1334: (arg0?: unknown) => unknown;
                                method_46: (arg0: unknown, arg1: unknown) => unknown;
                                method_1613: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1614: (arg0?: unknown) => unknown;
                                method_1615: (arg0?: unknown) => unknown;
                                method_1616: (arg0: unknown) => unknown;
                                method_1617: (arg0: unknown) => unknown;
                                method_1618: (arg0: unknown) => unknown;
                                method_1619: (arg0?: unknown) => unknown;
                                method_1620: (arg0: unknown) => unknown;
                                method_1621: (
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
                                method_1622: (arg0: unknown, arg1: unknown) => unknown;
                                method_1623: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1624: (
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
                                method_1625: (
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
                                method_1626: (arg0: unknown) => unknown;
                                method_1627: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1625: (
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
                        method_1626: (
                            arg0:
                                | {
                                      method_1405: (arg0: {
                                          method_1597: unknown;
                                          method_1598: unknown;
                                          method_1599: unknown;
                                          method_1600: unknown;
                                          method_1601: unknown;
                                          method_1602: unknown;
                                          method_1603: unknown;
                                          method_1604: unknown;
                                          method_1605: unknown;
                                          method_1606: unknown;
                                          method_1607: unknown;
                                          method_1608: unknown;
                                          method_1609: unknown;
                                          method_1610: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1611: unknown;
                                          method_1612: unknown;
                                          method_1334: unknown;
                                          method_46: unknown;
                                          method_1613: unknown;
                                          method_1614: unknown;
                                          method_1615: unknown;
                                          method_1616: unknown;
                                          method_1617: unknown;
                                          method_1618: unknown;
                                          method_1619: unknown;
                                          method_1620: unknown;
                                          method_1621: unknown;
                                          method_1622: unknown;
                                          method_1623: unknown;
                                          method_1624: unknown;
                                          method_1625: unknown;
                                          method_1626: unknown;
                                          method_1627: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1403: () => { type: unknown };
                                      method_1349: () => { method_1418: unknown } | { method_1397: unknown };
                                      field_1632: unknown;
                                      method_1413: () => unknown;
                                      start: () => void;
                                      method_1396: () => number;
                                      method_1347: () => void;
                                      method_1410: () => void;
                                      method_1414: () => void;
                                      method_1415: () => void;
                                      method_740: () => void;
                                      method_1411: () => void;
                                      method_1408: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 783 obf: bootstrap.blu.c.type
                    type: unknown;
                    // 783 obf: bootstrap.blu.c._jl
                    field_1489: number;
                    // 783 obf: bootstrap.blu.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4428
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 783 obf: bootstrap.blu._kdp
    static method_1625(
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
        if (!field_5073) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1624 as ((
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
            ) => { method_1396: () => number } | undefined) &
                typeof SoundSystem.method_1624
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1412: (arg0: number | undefined, arg1: boolean) => void }).method_1412(arg10, false);
            }
            (method_4413 as ((arg0: typeof var1) => void) & typeof method_4413)(var1);
        }
    }

    // 783 obf: bootstrap.blu._kdz
    static readonly method_1626: (
        arg0:
            | {
                  // 783 obf: bootstrap._piz
                  method_1405: (arg0: {
                      method_1597: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1598: (
                          arg0: unknown,
                          arg1: {
                              field_1632: unknown;
                              method_1412: (arg0: unknown, arg1: unknown) => unknown;
                              method_1405: unknown;
                              method_1403: () => unknown;
                              method_1349: () => unknown;
                              method_1413: () => unknown;
                              start: () => unknown;
                              method_1396: () => unknown;
                              method_1347: () => unknown;
                              method_1410: () => unknown;
                              method_1414: () => unknown;
                              method_1415: () => unknown;
                              method_740: () => unknown;
                              method_1411: () => unknown;
                              method_1408: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1599: (arg0: unknown) => undefined;
                      method_1600: (arg0: unknown) => undefined;
                      method_1601: (arg0: unknown) => undefined;
                      method_1602: () => void;
                      method_1603: (arg0: boolean) => void;
                      method_1604: () => void;
                      method_1605: () => void;
                      method_1606: () => void;
                      method_1607: () => void;
                      method_1608: () => void;
                      method_1609: () => void;
                      method_1610: () => void;
                      method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1611: (arg0: unknown, arg1: number) => void;
                      method_1612: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1334: (arg0?: unknown) => void;
                      method_46: (
                          arg0: {
                              ready: () => unknown;
                              method_742: (arg0: unknown) => unknown;
                              method_741: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1613: (arg0: number, arg1?: boolean) => void;
                      method_1614: (arg0?: SoundInstance) => undefined;
                      method_1615: (arg0?: {
                          method_1403: () => unknown;
                          method_745: () => unknown;
                          field_1632: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1616: (arg0: number) => void;
                      method_1617: (arg0: boolean) => void;
                      method_1618: (arg0: boolean) => undefined;
                      method_1619: (arg0?: number[]) => undefined;
                      method_1620: (arg0: number) => undefined;
                      method_1621: (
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
                      method_1622: (arg0: number, arg1: number) => undefined;
                      method_1623: (arg0: number, arg1?: number) => undefined;
                      method_1624: (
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
                      method_1625: (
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
                      method_1626: (arg0: unknown) => undefined;
                      method_1627: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                  }) => void;

                  // 783 obf: bootstrap._piw
                  method_1403: () => { type: number };

                  // 783 obf: bootstrap._pik
                  method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };
                  // 783 obf: bootstrap._kbo
                  field_1632: unknown;

                  // 783 obf: bootstrap._pjr
                  method_1413: () => unknown;

                  // 783 obf: bootstrap.start
                  start: () => void;

                  // 783 obf: bootstrap._btr
                  method_1396: () => number;

                  // 783 obf: bootstrap._pjg
                  method_1347: () => void;

                  // 783 obf: bootstrap._pjj
                  method_1410: () => void;

                  // 783 obf: bootstrap._pjt
                  method_1414: () => void;

                  // 783 obf: bootstrap._pjv
                  method_1415: () => void;

                  // 783 obf: bootstrap._bty
                  method_740: () => void;

                  // 783 obf: bootstrap._pjk
                  method_1411: () => void;

                  // 783 obf: bootstrap._pje
                  method_1408: () => unknown;
              }
            | undefined
    ) => void = method_4413;

    // 783 obf: bootstrap.blu._kea
    static method_1627(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5073) {
            return;
        }
        let var1:
            | typeof field_5090
            | (
                  | {
                        method_1403: () => { type: number };
                        method_1349: () => { method_1418: () => unknown } | { method_1418: () => number } | { method_1397: () => boolean };
                        field_1632: unknown;
                        method_1413: () => unknown;
                        start: () => void;
                        method_1396: () => number;
                        method_1347: () => void;
                        method_1410: () => void;
                        method_1414: () => void;
                        method_1415: () => void;
                        method_740: () => void;
                        method_1411: () => void;
                        method_1408: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5089;
        } else {
            var1 = field_5090;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1396();
            const var5 = (
                var3 as {
                    method_1396: () => number;
                    method_1348: (arg0: { method_1417: () => { method_1396: unknown } }) => void;
                    method_1403: () => {
                        type: number;
                        field_1489: unknown;
                        maxDistance: number;
                        field_1644: ModelRT7;
                        field_1645: Float32Array;
                        field_1248: Float32Array;
                        field_1249: Float32Array;
                        boxWidth: number;
                        boxLength: number;
                        field_1646: ModelRT7;
                        field_1647: Float32Array;
                    };
                    method_1341: () => unknown;
                    method_1399: () => boolean;
                    method_745: () => unknown;
                } & { method_1408: () => unknown }
            ).method_1408();
            const var6 = SoundManager.method_1426(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as {
                        method_1396: () => number;
                        method_1348: (arg0: { method_1417: () => { method_1396: unknown } }) => void;
                        method_1403: () => {
                            type: number;
                            field_1489: unknown;
                            maxDistance: number;
                            field_1644: ModelRT7;
                            field_1645: Float32Array;
                            field_1248: Float32Array;
                            field_1249: Float32Array;
                            boxWidth: number;
                            boxLength: number;
                            field_1646: ModelRT7;
                            field_1647: Float32Array;
                        };
                        method_1341: () => unknown;
                        method_1399: () => boolean;
                        method_745: () => unknown;
                    } & { method_1347: (arg0: number) => void }
                ).method_1347(0.15);
            }
        }
    }

    // 783 obf: bootstrap.blu._io
    static mainDraw(arg0: unknown, arg1: Float32Array | number[], arg2: unknown): undefined {
        if (!field_5073) {
            return;
        }
        if (!field_5063) {
            return;
        }
        {
            return;
        }
        for (let var1 = 0; var1 < field_5090.length; var1++) {
            const var2 = field_5090[var1];
            if (var2.method_1396() !== SoundInstanceState.PLAYING || var2.method_1396() !== SoundInstanceState.field_1448) {
                continue;
            }
            const var3 = var2.method_1403();
            if (var3.type === SoundType.field_1476 && field_5067 === true) {
                if (var2.method_1341()) {
                    method_4415(var2, 38740538, arg1, var3, arg2, arg0);
                }
            }
            if (var3.type === SoundType.field_1477 && field_5068 === true) {
                method_4415(var2, 38740538, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1481 && var2.method_1399() === true && field_5071 === true) {
                method_4414(var2, 20967482, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1479 && var2.method_1399() === true && field_5069 === true) {
                method_4414(var2, 20909882, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1480 && var2.method_1399() === true && field_5070 === true) {
                method_4414(var2, 19988282, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1478 && var2.method_1399() === true && (globalThis as typeof globalThis & { debugDrawSoundAnimations: boolean }).debugDrawSoundAnimations === true) {
                method_4414(var2, 20971322, arg1, var3, arg2, arg0);
            } else if ((var3.type === SoundType.field_1475 || var3.type === SoundType.field_1483 || var3.type === SoundType.field_1482) && var2.method_1399() === true && field_5066 === true) {
                method_4414(var2, 0xff3f003a, arg1, var3, arg2, arg0);
            }
        }
    }
}

// 783 obf: bootstrap.blu.I
method_4414 = (arg0, arg1: number, arg2: unknown, arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.field_1489;
    const var3 = arg3.maxDistance;
    let var4 = arg3.field_1644;
    if (var4 === undefined) {
        arg3.field_1645 = vec3.create();
        vec3.set(arg0.method_745() as unknown[], arg3.field_1645);
        const var5 = new CreateCylinder({
            field_1265: 50,
            materialRgba: arg1
        });
        const var6 = var5.method_1138();
        var4 = new ModelRT7(undefined, var6, RT7Core);
        arg3.field_1644 = var4;
        arg3.field_1248 = mat4.create();
        const var7 = mat4.create();
        const var8 = mat4.create();
        mat4.translate(var7, [arg3.field_1645[0], 0, arg3.field_1645[2]]);
        mat4.scale(var8, [arg3.maxDistance * MapConstants.field_1586, 6e3, arg3.maxDistance * MapConstants.field_1586]);
        mat4.method_598(var7, var8, arg3.field_1248);
    }
    if (arg3.field_1249 === undefined) {
        arg3.field_1249 = mat3_.create();
    }
    mat4.method_610(arg3.field_1248, arg3.field_1249);
    (
        var4.method_1120 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2: Float32Array<ArrayBufferLike>,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_1120
    )(arg4, arg5, arg3.field_1248, arg3.field_1249, null);
};

// 783 obf: bootstrap.blu.N
method_4415 = (arg0, arg1: number, arg2: Float32Array | number[], arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.boxWidth === undefined ? arg3.maxDistance : arg3.boxWidth;
    const var3 = arg3.boxLength === undefined ? arg3.maxDistance : arg3.boxLength;
    let var4 = arg3.field_1646;
    if (var4 === undefined) {
        arg3.field_1647 = vec3.create(arg0.method_745() as number[] | undefined);
        arg3.field_1647[1] += var1 * 0.5;
        const var5 = new CreateCube({
            position: arg3.field_1647,
            size: [var2 * MapConstants.field_1586, var1, var3 * MapConstants.field_1586],
            materialRgba: arg1
        });
        var4 = new ModelRT7(undefined, var5.method_1138(), RT7Core);
        arg3.field_1646 = var4;
    }
    if (arg3.field_1249 === undefined) {
        arg3.field_1249 = mat3_.create();
    }
    mat4.method_610(arg2, arg3.field_1249);
    (
        var4.method_1120 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2_2: typeof arg2,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_1120
    )(arg4, arg5, arg2, arg3.field_1249, null);
};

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

// 831 obf: bootstrap.bpo.aa

// 831 obf: bootstrap.bpo.aa

// 831 obf: bootstrap.bpo.e

// 831 obf: bootstrap.bpo.e

// 831 obf: bootstrap.bpo.aa
let method_4611: {
    // 831 obf: bootstrap.bpo.aa.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 831 obf: bootstrap.bpo.aa._kqy
        field_1926: unknown;
        // 831 obf: bootstrap.bpo.aa._krg
        field_1921: number;
        // 831 obf: bootstrap.bpo.aa._kri
        field_1923: number;
        // 831 obf: bootstrap.bpo.aa._krj
        field_1922: number;
        // 831 obf: bootstrap.bpo.aa.level
        level: number;
        // 831 obf: bootstrap.bpo.aa.width
        width: number;
        // 831 obf: bootstrap.bpo.aa.length
        length: number;
        // 831 obf: bootstrap.bpo.aa._jv
        field_1759: number;
        // 831 obf: bootstrap.bpo.aa.maxDistance
        maxDistance: number;
        // 831 obf: bootstrap.bpo.aa._krk
        field_1746: boolean;
        // 831 obf: bootstrap.bpo.aa._krm
        field_1925: unknown[];
        // 831 obf: bootstrap.bpo.aa._krn
        field_1931: boolean;
    };

    // 831 obf: bootstrap.bpo.aa.<init>
    (
        this: {
            // 831 obf: bootstrap.bpo.aa._kqy
            field_1926: unknown;
            // 831 obf: bootstrap.bpo.aa._krg
            field_1921: number;
            // 831 obf: bootstrap.bpo.aa._kri
            field_1923: number;
            // 831 obf: bootstrap.bpo.aa._krj
            field_1922: number;
            // 831 obf: bootstrap.bpo.aa.level
            level: number;
            // 831 obf: bootstrap.bpo.aa.width
            width: number;
            // 831 obf: bootstrap.bpo.aa.length
            length: number;
            // 831 obf: bootstrap.bpo.aa._jv
            field_1759: number;
            // 831 obf: bootstrap.bpo.aa.maxDistance
            maxDistance: number;
            // 831 obf: bootstrap.bpo.aa._krk
            field_1746: boolean;
            // 831 obf: bootstrap.bpo.aa._krm
            field_1925: unknown[];
            // 831 obf: bootstrap.bpo.aa._krn
            field_1931: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 831 mapped synthetic member
    prototype: object;
};
// 831 obf: bootstrap.bpo.j
let method_4612: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._urv
        field_1741: unknown;

        // 831 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 831 obf: bootstrap._krg
        field_1921: number;
        // 831 obf: bootstrap._krj
        field_1922: number;
        // 831 obf: bootstrap._kri
        field_1923: unknown;
        // 831 obf: bootstrap._jv
        field_1759: number;
        // 831 obf: bootstrap.maxDistance
        maxDistance: number;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap.length
        length: number;

        // 831 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 831 obf: bootstrap._kct
        method_1299: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 831 obf: bootstrap._kbl
        field_1754: number;
        // 831 obf: bootstrap._krt
        field_1924: Float32Array;
        // 831 obf: bootstrap.level
        level: unknown;
        // 831 obf: bootstrap._urx
        field_1742: boolean;
        // 831 obf: bootstrap._urz
        field_1743: number;
        // 831 obf: bootstrap._usa
        field_1744: number;

        // 831 obf: bootstrap._kci
        method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 831 obf: bootstrap._usc
        field_1745: unknown;
        // 831 obf: bootstrap._krm
        field_1925: number[];
    }
) => void;
// 831 obf: bootstrap.bpo.a
let method_4613: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._kqy
        field_1926: { method_1220: () => { type: number } };
        // 831 obf: bootstrap._urv
        field_1741: unknown;

        // 831 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 831 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 831 obf: bootstrap._kct
        method_1299: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 831 obf: bootstrap._jv
        field_1759: unknown;
        // 831 obf: bootstrap.maxDistance
        maxDistance: number;
        // 831 obf: bootstrap._kbl
        field_1754: number;
        // 831 obf: bootstrap._krv
        field_1927: Float32Array;
        // 831 obf: bootstrap._krw
        field_1928: Float32Array;
        // 831 obf: bootstrap._krx
        field_1929: Float32Array;
        // 831 obf: bootstrap._krz
        field_1930: Float32Array;
        // 831 obf: bootstrap.level
        level: unknown;
        // 831 obf: bootstrap._urx
        field_1742: boolean;
        // 831 obf: bootstrap._urz
        field_1743: number;
        // 831 obf: bootstrap._usa
        field_1744: number;

        // 831 obf: bootstrap._kci
        method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 831 obf: bootstrap._usc
        field_1745: unknown;
        // 831 obf: bootstrap._krn
        field_1931: boolean;

        // 831 obf: bootstrap._kch
        method_1300: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 831 obf: bootstrap._krm
        field_1925: number[];
    }
) => void;
// 831 obf: bootstrap.bpo.d
let method_4614: (
    arg0:
        | {
              // 831 obf: bootstrap._qgi
              method_1223: (arg0: {
                  method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1452: (
                      arg0: unknown,
                      arg1: {
                          field_1919: unknown;
                          method_1235: (arg0: unknown, arg1: unknown) => unknown;
                          method_1223: unknown;
                          method_1220: () => unknown;
                          method_1212: () => unknown;
                          method_1236: () => unknown;
                          start: () => unknown;
                          method_1210: () => unknown;
                          method_1229: () => unknown;
                          method_1231: () => unknown;
                          method_1237: () => unknown;
                          method_1238: () => unknown;
                          method_1177: () => unknown;
                          method_1232: () => unknown;
                          method_1226: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1453: (arg0: unknown) => undefined;
                  method_1454: (arg0: unknown) => undefined;
                  method_1455: (arg0: unknown) => undefined;
                  method_1456: () => void;
                  method_1457: (arg0: boolean) => void;
                  method_1458: () => void;
                  method_1459: () => void;
                  method_1460: () => void;
                  method_1461: () => void;
                  method_1462: () => void;
                  method_1463: () => void;
                  method_1464: () => void;
                  method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1465: (arg0: unknown, arg1: number) => void;
                  method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1179: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1278: (arg0: unknown) => unknown;
                          method_1277: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1467: (arg0: number, arg1?: boolean) => void;
                  method_1468: (arg0?: SoundInstance) => undefined;
                  method_1469: (arg0?: {
                      method_1220: () => unknown;
                      method_942: () => unknown;
                      field_1919: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1470: (arg0: number) => void;
                  method_1471: (arg0: boolean) => void;
                  method_1472: (arg0: boolean) => undefined;
                  method_1473: (arg0?: number[]) => undefined;
                  method_1474: (arg0: number) => undefined;
                  method_1475: (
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
                  method_1476: (arg0: number, arg1: number) => undefined;
                  method_1477: (arg0: number, arg1?: number) => undefined;
                  method_1478: (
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
                  method_1479: (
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
                  method_1480: (arg0: unknown) => undefined;
                  method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 831 obf: bootstrap._qgc
              method_1220: () => { type: number };

              // 831 obf: bootstrap._qfs
              method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };
              // 831 obf: bootstrap._kpf
              field_1919: unknown;

              // 831 obf: bootstrap._qhb
              method_1236: () => unknown;

              // 831 obf: bootstrap.start
              start: () => void;

              // 831 obf: bootstrap._buu
              method_1210: () => number;

              // 831 obf: bootstrap._qgp
              method_1229: () => void;

              // 831 obf: bootstrap._qgs
              method_1231: () => void;

              // 831 obf: bootstrap._qhd
              method_1237: () => void;

              // 831 obf: bootstrap._qhf
              method_1238: () => void;

              // 831 obf: bootstrap._bvb
              method_1177: () => void;

              // 831 obf: bootstrap._qgu
              method_1232: () => void;

              // 831 obf: bootstrap._qgl
              method_1226: () => unknown;
          }
        | undefined
) => void;

// Candidate method: _bg = init
// Candidate method: _kpg = startGroup
// Candidate method: _kpi = stopGroup
// Candidate method: _kpy = setMixBussLevel
// Candidate method: _krb = preloadSong
// Candidate method: _krd = stopSong
// Candidate method: _krf = playJingle
// Candidate method: _krr = playSound

// 831 obf: bootstrap.bpo.M
let field_5426 = false;
// 831 obf: bootstrap.bpo.R
let field_5427 = true;
// 831 obf: bootstrap.bpo.E
let field_5428 = false;
// 831 obf: bootstrap.bpo.H
let field_5429 = false;
// 831 obf: bootstrap.bpo.A
let field_5430 = false;
// 831 obf: bootstrap.bpo.o
let field_5431 = false;
// 831 obf: bootstrap.bpo.q
let field_5432 = false;
// 831 obf: bootstrap.bpo.k
let field_5433 = false;
// 831 obf: bootstrap.bpo.ac
let field_5434 = false;
// 831 obf: bootstrap.bpo.ai
let field_5435 = false;
// 831 obf: bootstrap.bpo.D
let field_5436 = false;
// 831 obf: bootstrap.bpo.ah
let method_4615: (arg0: unknown) => unknown;
// 831 obf: bootstrap.bpo.g
let method_4616: (arg0: unknown) => unknown;
// 831 obf: bootstrap.bpo.U
const field_5437: unknown[] = [];
// 831 obf: bootstrap.bpo.n
let field_5438 = false;
// 831 obf: bootstrap.bpo.r
let field_5439: { method_1210: () => number } | undefined;
// 831 obf: bootstrap.bpo.T
let field_5440: number;
// 831 obf: bootstrap.bpo.ad
let field_5441: number;
// 831 obf: bootstrap.bpo.C
let field_5442 = 4e3;
// 831 obf: bootstrap.bpo.c
let field_5443 = 2;
// 831 obf: bootstrap.bpo.y
let field_5444 = 7 * MapConstants.field_912;
// 831 obf: bootstrap.bpo.af
let field_5445 = 15 * MapConstants.field_912;
// 831 obf: bootstrap.bpo.X
let field_5446 = false;
// 831 obf: bootstrap.bpo.N
let field_5447:
    | {
          method_1210: () => number;
          method_1212: () => { method_1248: () => unknown } | { method_1248: () => number };
          start: () => void;
          method_1229: () => void;
      }
    | null
    | undefined = null;
// 831 obf: bootstrap.bpo.F
let field_5448 = false;

// 831 obf: bootstrap.bpo.W
const field_5449 = new Float32Array(3);
// 831 obf: bootstrap.bpo.ae
let field_5450 = 32;
// 831 obf: bootstrap.bpo.K
let field_5451 = 0;
// 831 obf: bootstrap.bpo.m
const field_5452: (
    | {
          method_1220: () => { type: number };
          method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };
          field_1919: unknown;
          method_1236: () => unknown;
          start: () => void;
          method_1210: () => number;
          method_1229: () => void;
          method_1231: () => void;
          method_1237: () => void;
          method_1238: () => void;
          method_1177: () => void;
          method_1232: () => void;
          method_1226: () => unknown;
      }
    | undefined
)[] = [];
// 831 obf: bootstrap.bpo.B
const field_5453: { method_1210: () => number; method_1228: (arg0: { method_1247: () => { method_1210: unknown } }) => void }[] = [];
// 831 obf: bootstrap.bpo.i
const field_5454: ({ field_1933: { method_1177: () => void; method_1248: () => number } | undefined; field_1934: boolean } | undefined)[] =
    [];
// 831 obf: bootstrap.bpo.O
let field_5455: Float32Array | undefined = undefined;
// 831 obf: bootstrap.bpo.Y
let field_5456: ClientOptions;
// 831 obf: bootstrap.bpo.b
let field_5457: Float32Array;
// 831 obf: bootstrap.bpo.s
let field_5458:
    | {
          // 831 obf: bootstrap._gzb
          field_1920: unknown;
          // 831 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 831 obf: bootstrap.bpo.x
let field_5459: Float32Array;
// 831 obf: bootstrap.bpo.S
let field_5460: Float32Array;
// 831 obf: bootstrap.bpo.G
let field_5461: LRUCache;
// 831 obf: bootstrap.bpo.u
let field_5462 = -1;
// 831 obf: bootstrap.bpo.I
let field_5463 = true;

// 831 obf: bootstrap.bpo.t
const method_4617 = (): void => {
    SoundManager.addBuss(BussType.field_1731, undefined, 0.5, {
        field_1570: field_5456.field_1898,
        method_1159: field_5456.field_1898.getValue,
        field_1571: 255
    });
    SoundManager.addBuss(BussType.field_1732, undefined, 1, {
        field_1570: field_5456.field_1901,
        method_1159: field_5456.field_1901.getValue,
        field_1571: 255
    });
    SoundManager.addBuss(BussType.field_1733, undefined, 1, {
        field_1570: field_5456.field_1902,
        method_1159: field_5456.field_1902.getValue,
        field_1571: 255
    });
    SoundManager.addBuss(BussType.field_1734, undefined, 0.8, {
        field_1570: field_5456.field_1899,
        method_1159: field_5456.field_1899.getValue,
        field_1571: 255
    });
    SoundManager.addBuss(BussType.field_1735, undefined, 1, {
        field_1570: field_5456.field_1900,
        method_1159: field_5456.field_1900.getValue,
        field_1571: 255
    });
    SoundManager.addBuss(SubBussType.field_1910, BussType.field_1732, 1);
    SoundManager.addBuss(SubBussType.field_1911, BussType.field_1735, 1);
    SoundManager.addBuss(SubBussType.field_1909, BussType.field_1731, 1);
    SoundManager.addBuss(SubBussType.field_1912, BussType.field_1731, 1);
    SoundManager.addBuss(SubBussType.field_1913, BussType.field_1731, 1);
    SoundManager.addBuss(SubBussType.field_1914, BussType.field_1731, 1);
    SoundManager.addBuss(SubBussType.field_1915, BussType.field_1731, 1);
    SoundManager.addBuss(SubBussType.field_1916, BussType.field_1734, 1);
    SoundManager.addBuss(SubBussType.field_1918, SubBussType.field_1916, 1);
    SoundManager.addBuss(SubBussType.field_1917, SubBussType.field_1916, 1);
    (SoundManager.method_1180(SubBussType.field_1910) as { method_1166: (arg0: number) => void }).method_1166(0.75);
    (SoundManager.method_1180(SubBussType.field_1911) as { method_1166: (arg0: number) => void }).method_1166(0.5);
};

// 831 obf: bootstrap.bpo.v
const method_4618 = (
    arg0:
        | {
              // 831 obf: bootstrap._gzb
              field_1920: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_184 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5449) => number[]) & typeof vec3.method_184)(
        arg0!.field_1920 as number[],
        arg1,
        field_5449
    );
    const var1 = arg2 * MapConstants.field_912;
    if ((vec3.length as ((arg0: typeof field_5449) => number) & typeof vec3.length)(field_5449) > var1) {
        return false;
    }
    return true;
};

// 831 obf: bootstrap.bpo.z
const method_4619 = (arg0: { method_1247: () => { method_1210: () => number } }) => {
    for (let var1 = 0; var1 < field_5453.length; var1++) {
        const var2 = field_5453[var1];
        if (var2.method_1210() === SoundInstanceState.field_1649) {
            var2.method_1228(arg0);
            return var2;
        }
    }
    if (field_5453.length >= field_5450) {
        return undefined;
    }
    const var3 = arg0.method_1247();
    field_5453.push(var3 as { method_1210: () => number; method_1228: (arg0: { method_1247: () => { method_1210: unknown } }) => void });
    return var3;
};

// 831 obf: bootstrap.bpo.L
const method_4620 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1180(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1176: () => number }).method_1176() > 0.01;
    }
    return false;
};

// 831 obf: bootstrap.bpo.J
const method_4621 = (arg0: number, arg1: boolean) => {
    const var1 = field_5461.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5454.length; var2++) {
            if (field_5454[var2]!.field_1933!.method_1248() === arg0 && field_5454[var2]!.field_1934 === arg1) {
                return field_5454[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 831 obf: bootstrap.bpo.P
const method_4623 = (arg0: number) => {
    if (!field_5436) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4624(arg0, false);
};

// 831 obf: bootstrap.bpo.Z
const method_4624 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5463) {
        return undefined;
    }
    let var1 = method_4621(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_1090;
        } else {
            var2 = Js5Archive.field_1068;
        }
        var1 = SoundManager.method_1333(Js5ResourceProvider, var2, arg0, method_4625, arg1) as
            { field_1933: { method_1177: () => void; method_1248: () => number } | undefined; field_1934: boolean } | undefined;
        var1 = {
            field_1933: var1,
            field_1934: arg1
        };
        (field_5454.push as ((arg0: typeof var1) => number) & typeof field_5454.push)(var1);
    }
    return var1;
};

// 831 obf: bootstrap.bpo.ag
const method_4625 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5454.length; var1++) {
        if (field_5454[var1]!.field_1933 === arg0) {
            field_5454.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5461.put as ((arg0: { field_1933: unknown; field_1934: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5461.put
        )(
            {
                field_1933: arg0,
                field_1934: arg3
            },
            arg1,
            arg2
        );
    }
};

// 831 obf: bootstrap.bpo.h
const method_4626 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5452.length; var1++) {
        if ((field_5452[var1]!.method_1212() as ({ method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean }) & { method_1248: () => number }).method_1248() === arg0 && (field_5452[var1]!.method_1212() as ({ method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean }) & { method_1211: () => boolean }).method_1211() === arg1 && field_5452[var1] !== field_5447) {
            return true;
        }
    }
    return false;
};

// 831 obf: bootstrap.bpo.V
const method_4627 = (arg0: number) => {
    const var1: (
        | { method_1229: (arg0: number) => void; method_1212: () => { method_1248: () => unknown }; method_1230: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5452.length; var2++) {
        const var3 = field_5452[var2]!.method_1220();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5452[var2]);
        }
    }
    return var1;
};

// 831 obf: bootstrap.bpo.aa
method_4611 = function method_4629(
    this: {
        // 831 obf: bootstrap.bpo.aa._kqy
        field_1926: unknown;
        // 831 obf: bootstrap.bpo.aa._krg
        field_1921: number;
        // 831 obf: bootstrap.bpo.aa._kri
        field_1923: number;
        // 831 obf: bootstrap.bpo.aa._krj
        field_1922: number;
        // 831 obf: bootstrap.bpo.aa.level
        level: number;
        // 831 obf: bootstrap.bpo.aa.width
        width: number;
        // 831 obf: bootstrap.bpo.aa.length
        length: number;
        // 831 obf: bootstrap.bpo.aa._jv
        field_1759: number;
        // 831 obf: bootstrap.bpo.aa.maxDistance
        maxDistance: number;
        // 831 obf: bootstrap.bpo.aa._krk
        field_1746: boolean;
        // 831 obf: bootstrap.bpo.aa._krm
        field_1925: unknown[];
        // 831 obf: bootstrap.bpo.aa._krn
        field_1931: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1926 = arg0;
    this.field_1921 = arg1[0];
    this.field_1923 = arg1[1];
    this.field_1922 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1756 : 0;
    this.length = arg3 !== undefined ? arg3.field_1758 : 0;
    this.field_1759 = arg3 !== undefined ? arg3.field_1759 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1746 = true;
    this.field_1925 = [];
    this.field_1931 = true;
} as {
    // 831 obf: bootstrap.bpo.aa.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 831 obf: bootstrap.bpo.aa._kqy
        field_1926: unknown;
        // 831 obf: bootstrap.bpo.aa._krg
        field_1921: number;
        // 831 obf: bootstrap.bpo.aa._kri
        field_1923: number;
        // 831 obf: bootstrap.bpo.aa._krj
        field_1922: number;
        // 831 obf: bootstrap.bpo.aa.level
        level: number;
        // 831 obf: bootstrap.bpo.aa.width
        width: number;
        // 831 obf: bootstrap.bpo.aa.length
        length: number;
        // 831 obf: bootstrap.bpo.aa._jv
        field_1759: number;
        // 831 obf: bootstrap.bpo.aa.maxDistance
        maxDistance: number;
        // 831 obf: bootstrap.bpo.aa._krk
        field_1746: boolean;
        // 831 obf: bootstrap.bpo.aa._krm
        field_1925: unknown[];
        // 831 obf: bootstrap.bpo.aa._krn
        field_1931: boolean;
    };

    // 831 obf: bootstrap.bpo.aa.<init>
    (
        this: {
            // 831 obf: bootstrap.bpo.aa._kqy
            field_1926: unknown;
            // 831 obf: bootstrap.bpo.aa._krg
            field_1921: number;
            // 831 obf: bootstrap.bpo.aa._kri
            field_1923: number;
            // 831 obf: bootstrap.bpo.aa._krj
            field_1922: number;
            // 831 obf: bootstrap.bpo.aa.level
            level: number;
            // 831 obf: bootstrap.bpo.aa.width
            width: number;
            // 831 obf: bootstrap.bpo.aa.length
            length: number;
            // 831 obf: bootstrap.bpo.aa._jv
            field_1759: number;
            // 831 obf: bootstrap.bpo.aa.maxDistance
            maxDistance: number;
            // 831 obf: bootstrap.bpo.aa._krk
            field_1746: boolean;
            // 831 obf: bootstrap.bpo.aa._krm
            field_1925: unknown[];
            // 831 obf: bootstrap.bpo.aa._krn
            field_1931: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 831 mapped synthetic member
    prototype: object;
};

// 831 obf: bootstrap.bpo.e
const method_4628 = function initializeSoundSystemEInstance(
    this: {
        // 831 obf: bootstrap.bpo.e._kqy
        field_1926: unknown;
        // 831 obf: bootstrap.bpo.e._kra
        field_1932: typeof SoundSystem;
        // 831 obf: bootstrap.bpo.e.type
        type: unknown;
        // 831 obf: bootstrap.bpo.e._jv
        field_1759: number;
        // 831 obf: bootstrap.bpo.e.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1926 = arg0;
    this.field_1932 = SoundSystem;
    this.type = arg1;
    this.field_1759 = arg2 !== undefined ? arg2.field_1759 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 831 obf: bootstrap.bpo.e.<init>
    new (
        arg0:
            | {
                  method_1225: (arg0: unknown) => void;
                  method_1223: (arg0: {
                      method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1453: (arg0: unknown) => unknown;
                      method_1454: (arg0: unknown) => unknown;
                      method_1455: (arg0: unknown) => unknown;
                      method_1456: () => unknown;
                      method_1457: (arg0: unknown) => unknown;
                      method_1458: () => unknown;
                      method_1459: () => unknown;
                      method_1460: () => unknown;
                      method_1461: () => unknown;
                      method_1462: () => unknown;
                      method_1463: () => unknown;
                      method_1464: () => unknown;
                      method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1465: (arg0: unknown, arg1: unknown) => unknown;
                      method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1179: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1468: (arg0?: unknown) => unknown;
                      method_1469: (arg0?: unknown) => unknown;
                      method_1470: (arg0: unknown) => unknown;
                      method_1471: (arg0: unknown) => unknown;
                      method_1472: (arg0: unknown) => unknown;
                      method_1473: (arg0?: unknown) => unknown;
                      method_1474: (arg0: unknown) => unknown;
                      method_1475: (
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
                      method_1476: (arg0: unknown, arg1: unknown) => unknown;
                      method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1478: (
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
                      method_1479: (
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
                      method_1480: (arg0: unknown) => unknown;
                      method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1214: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1221: (arg0: number, arg1: number) => void;
                  method_1218: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1926: { method_1220: unknown };
                                    field_1741: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1299: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1759: unknown;
                                    maxDistance: number;
                                    field_1754: number;
                                    field_1927: Float32Array;
                                    field_1928: Float32Array;
                                    field_1929: Float32Array;
                                    field_1930: Float32Array;
                                    level: unknown;
                                    field_1742: boolean;
                                    field_1743: number;
                                    field_1744: number;
                                    method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1745: unknown;
                                    field_1931: boolean;
                                    method_1300: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1925: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1741: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1921: number;
                                    field_1922: number;
                                    field_1923: unknown;
                                    field_1759: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1754: number;
                                    field_1924: Float32Array;
                                    level: unknown;
                                    field_1742: boolean;
                                    field_1743: number;
                                    field_1744: number;
                                    method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1745: unknown;
                                    field_1925: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 831 obf: bootstrap.bpo.aa._kqy
                          field_1926: unknown;
                          // 831 obf: bootstrap.bpo.aa._krg
                          field_1921: number;
                          // 831 obf: bootstrap.bpo.aa._kri
                          field_1923: number;
                          // 831 obf: bootstrap.bpo.aa._krj
                          field_1922: number;
                          // 831 obf: bootstrap.bpo.aa.level
                          level: number;
                          // 831 obf: bootstrap.bpo.aa.width
                          width: number;
                          // 831 obf: bootstrap.bpo.aa.length
                          length: number;
                          // 831 obf: bootstrap.bpo.aa._jv
                          field_1759: number;
                          // 831 obf: bootstrap.bpo.aa.maxDistance
                          maxDistance: number;
                          // 831 obf: bootstrap.bpo.aa._krk
                          field_1746: boolean;
                          // 831 obf: bootstrap.bpo.aa._krm
                          field_1925: unknown[];
                          // 831 obf: bootstrap.bpo.aa._krn
                          field_1931: boolean;
                      }
                  ) => void;
                  method_1213: (arg0: number) => void;
                  method_1222: (arg0: number) => void;
                  method_1216: (arg0: boolean, arg1: number) => void;
                  method_1219: (arg0: {
                      // 831 obf: bootstrap.bpo.e._kqy
                      field_1926: unknown;
                      // 831 obf: bootstrap.bpo.e._kra
                      field_1932: {
                          method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1452: (
                              arg0: unknown,
                              arg1: {
                                  field_1919: unknown;
                                  method_1235: (arg0: number, arg1: boolean) => void;
                                  method_1223: (arg0: {
                                      method_1451: unknown;
                                      method_1452: unknown;
                                      method_1453: unknown;
                                      method_1454: unknown;
                                      method_1455: unknown;
                                      method_1456: unknown;
                                      method_1457: unknown;
                                      method_1458: unknown;
                                      method_1459: unknown;
                                      method_1460: unknown;
                                      method_1461: unknown;
                                      method_1462: unknown;
                                      method_1463: unknown;
                                      method_1464: unknown;
                                      method_21: unknown;
                                      addBuss: unknown;
                                      method_1465: unknown;
                                      method_1466: unknown;
                                      method_1179: unknown;
                                      service: unknown;
                                      method_1467: unknown;
                                      method_1468: unknown;
                                      method_1469: unknown;
                                      method_1470: unknown;
                                      method_1471: unknown;
                                      method_1472: unknown;
                                      method_1473: unknown;
                                      method_1474: unknown;
                                      method_1475: unknown;
                                      method_1476: unknown;
                                      method_1477: unknown;
                                      method_1478: unknown;
                                      method_1479: unknown;
                                      method_1480: unknown;
                                      method_1481: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1220: () => { type: unknown };
                                  method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                  method_1236: () => unknown;
                                  start: () => void;
                                  method_1210: () => number;
                                  method_1229: () => void;
                                  method_1231: () => void;
                                  method_1237: () => void;
                                  method_1238: () => void;
                                  method_1177: () => void;
                                  method_1232: () => void;
                                  method_1226: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1453: (arg0: unknown) => undefined;
                          method_1454: (arg0: unknown) => undefined;
                          method_1455: (arg0: unknown) => undefined;
                          method_1456: () => void;
                          method_1457: (arg0: boolean) => void;
                          method_1458: () => void;
                          method_1459: () => void;
                          method_1460: () => void;
                          method_1461: () => void;
                          method_1462: () => void;
                          method_1463: () => void;
                          method_1464: () => void;
                          method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1465: (arg0: unknown, arg1: number) => void;
                          method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1179: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 831 obf: bootstrap._kb
                                  ready: () => unknown;

                                  // 831 obf: bootstrap._kuw
                                  method_1278: (arg0: Float32Array) => void;

                                  // 831 obf: bootstrap._kuv
                                  method_1277: (arg0: Float32Array) => void;

                                  // 831 obf: bootstrap._kvg
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1467: (arg0: number, arg1?: boolean) => void;
                          method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
                          method_1469: (arg0?: {
                              method_1220: () => { is3D: unknown; maxDistance: unknown };
                              method_942: () => unknown;
                              field_1919: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1470: (arg0: number) => void;
                          method_1471: (arg0: boolean) => void;
                          method_1472: (arg0: boolean) => undefined;
                          method_1473: (arg0?: number[]) => undefined;
                          method_1474: (arg0: number) => undefined;
                          method_1475: (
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
                          method_1476: (arg0: number, arg1: number) => undefined;
                          method_1477: (arg0: number, arg1?: number) => undefined;
                          method_1478: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1453: (arg0: unknown) => unknown;
                                  method_1454: (arg0: unknown) => unknown;
                                  method_1455: (arg0: unknown) => unknown;
                                  method_1456: () => unknown;
                                  method_1457: (arg0: unknown) => unknown;
                                  method_1458: () => unknown;
                                  method_1459: () => unknown;
                                  method_1460: () => unknown;
                                  method_1461: () => unknown;
                                  method_1462: () => unknown;
                                  method_1463: () => unknown;
                                  method_1464: () => unknown;
                                  method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1465: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1179: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1468: (arg0?: unknown) => unknown;
                                  method_1469: (arg0?: unknown) => unknown;
                                  method_1470: (arg0: unknown) => unknown;
                                  method_1471: (arg0: unknown) => unknown;
                                  method_1472: (arg0: unknown) => unknown;
                                  method_1473: (arg0?: unknown) => unknown;
                                  method_1474: (arg0: unknown) => unknown;
                                  method_1475: (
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
                                  method_1476: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1478: (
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
                                  method_1479: (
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
                                  method_1480: (arg0: unknown) => unknown;
                                  method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1479: (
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
                          method_1480: (
                              arg0:
                                  | {
                                        method_1223: (arg0: {
                                            method_1451: unknown;
                                            method_1452: unknown;
                                            method_1453: unknown;
                                            method_1454: unknown;
                                            method_1455: unknown;
                                            method_1456: unknown;
                                            method_1457: unknown;
                                            method_1458: unknown;
                                            method_1459: unknown;
                                            method_1460: unknown;
                                            method_1461: unknown;
                                            method_1462: unknown;
                                            method_1463: unknown;
                                            method_1464: unknown;
                                            method_21: unknown;
                                            addBuss: unknown;
                                            method_1465: unknown;
                                            method_1466: unknown;
                                            method_1179: unknown;
                                            service: unknown;
                                            method_1467: unknown;
                                            method_1468: unknown;
                                            method_1469: unknown;
                                            method_1470: unknown;
                                            method_1471: unknown;
                                            method_1472: unknown;
                                            method_1473: unknown;
                                            method_1474: unknown;
                                            method_1475: unknown;
                                            method_1476: unknown;
                                            method_1477: unknown;
                                            method_1478: unknown;
                                            method_1479: unknown;
                                            method_1480: unknown;
                                            method_1481: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1220: () => { type: unknown };
                                        method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                        field_1919: unknown;
                                        method_1236: () => unknown;
                                        start: () => void;
                                        method_1210: () => number;
                                        method_1229: () => void;
                                        method_1231: () => void;
                                        method_1237: () => void;
                                        method_1238: () => void;
                                        method_1177: () => void;
                                        method_1232: () => void;
                                        method_1226: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 831 obf: bootstrap.bpo.e.type
                      type: unknown;
                      // 831 obf: bootstrap.bpo.e._jv
                      field_1759: number;
                      // 831 obf: bootstrap.bpo.e.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 831 obf: bootstrap.bpo.e._kqy
        field_1926: unknown;
        // 831 obf: bootstrap.bpo.e._kra
        field_1932: {
            method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1452: (
                arg0: unknown,
                arg1: {
                    field_1919: unknown;
                    method_1235: (arg0: number, arg1: boolean) => void;
                    method_1223: (arg0: {
                        method_1451: unknown;
                        method_1452: unknown;
                        method_1453: unknown;
                        method_1454: unknown;
                        method_1455: unknown;
                        method_1456: unknown;
                        method_1457: unknown;
                        method_1458: unknown;
                        method_1459: unknown;
                        method_1460: unknown;
                        method_1461: unknown;
                        method_1462: unknown;
                        method_1463: unknown;
                        method_1464: unknown;
                        method_21: unknown;
                        addBuss: unknown;
                        method_1465: unknown;
                        method_1466: unknown;
                        method_1179: unknown;
                        service: unknown;
                        method_1467: unknown;
                        method_1468: unknown;
                        method_1469: unknown;
                        method_1470: unknown;
                        method_1471: unknown;
                        method_1472: unknown;
                        method_1473: unknown;
                        method_1474: unknown;
                        method_1475: unknown;
                        method_1476: unknown;
                        method_1477: unknown;
                        method_1478: unknown;
                        method_1479: unknown;
                        method_1480: unknown;
                        method_1481: unknown;
                        mainDraw: unknown;
                    }) => void;
                    method_1220: () => { type: unknown };
                    method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                    method_1236: () => unknown;
                    start: () => void;
                    method_1210: () => number;
                    method_1229: () => void;
                    method_1231: () => void;
                    method_1237: () => void;
                    method_1238: () => void;
                    method_1177: () => void;
                    method_1232: () => void;
                    method_1226: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1453: (arg0: unknown) => undefined;
            method_1454: (arg0: unknown) => undefined;
            method_1455: (arg0: unknown) => undefined;
            method_1456: () => void;
            method_1457: (arg0: boolean) => void;
            method_1458: () => void;
            method_1459: () => void;
            method_1460: () => void;
            method_1461: () => void;
            method_1462: () => void;
            method_1463: () => void;
            method_1464: () => void;
            method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1465: (arg0: unknown, arg1: number) => void;
            method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1179: (arg0?: unknown) => void;
            service: (
                arg0: {
                    // 831 obf: bootstrap._kb
                    ready: () => unknown;

                    // 831 obf: bootstrap._kuw
                    method_1278: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kuv
                    method_1277: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kvg
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1467: (arg0: number, arg1?: boolean) => void;
            method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
            method_1469: (arg0?: {
                method_1220: () => { is3D: unknown; maxDistance: unknown };
                method_942: () => unknown;
                field_1919: unknown;
                start: () => void;
            }) => undefined;
            method_1470: (arg0: number) => void;
            method_1471: (arg0: boolean) => void;
            method_1472: (arg0: boolean) => undefined;
            method_1473: (arg0?: number[]) => undefined;
            method_1474: (arg0: number) => undefined;
            method_1475: (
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
            method_1476: (arg0: number, arg1: number) => undefined;
            method_1477: (arg0: number, arg1?: number) => undefined;
            method_1478: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1453: (arg0: unknown) => unknown;
                    method_1454: (arg0: unknown) => unknown;
                    method_1455: (arg0: unknown) => unknown;
                    method_1456: () => unknown;
                    method_1457: (arg0: unknown) => unknown;
                    method_1458: () => unknown;
                    method_1459: () => unknown;
                    method_1460: () => unknown;
                    method_1461: () => unknown;
                    method_1462: () => unknown;
                    method_1463: () => unknown;
                    method_1464: () => unknown;
                    method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1465: (arg0: unknown, arg1: unknown) => unknown;
                    method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1179: (arg0?: unknown) => unknown;
                    service: (arg0: unknown, arg1: unknown) => unknown;
                    method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1468: (arg0?: unknown) => unknown;
                    method_1469: (arg0?: unknown) => unknown;
                    method_1470: (arg0: unknown) => unknown;
                    method_1471: (arg0: unknown) => unknown;
                    method_1472: (arg0: unknown) => unknown;
                    method_1473: (arg0?: unknown) => unknown;
                    method_1474: (arg0: unknown) => unknown;
                    method_1475: (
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
                    method_1476: (arg0: unknown, arg1: unknown) => unknown;
                    method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1478: (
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
                    method_1479: (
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
                    method_1480: (arg0: unknown) => unknown;
                    method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1479: (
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
            method_1480: (
                arg0:
                    | {
                          method_1223: (arg0: {
                              method_1451: unknown;
                              method_1452: unknown;
                              method_1453: unknown;
                              method_1454: unknown;
                              method_1455: unknown;
                              method_1456: unknown;
                              method_1457: unknown;
                              method_1458: unknown;
                              method_1459: unknown;
                              method_1460: unknown;
                              method_1461: unknown;
                              method_1462: unknown;
                              method_1463: unknown;
                              method_1464: unknown;
                              method_21: unknown;
                              addBuss: unknown;
                              method_1465: unknown;
                              method_1466: unknown;
                              method_1179: unknown;
                              service: unknown;
                              method_1467: unknown;
                              method_1468: unknown;
                              method_1469: unknown;
                              method_1470: unknown;
                              method_1471: unknown;
                              method_1472: unknown;
                              method_1473: unknown;
                              method_1474: unknown;
                              method_1475: unknown;
                              method_1476: unknown;
                              method_1477: unknown;
                              method_1478: unknown;
                              method_1479: unknown;
                              method_1480: unknown;
                              method_1481: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1220: () => { type: unknown };
                          method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                          field_1919: unknown;
                          method_1236: () => unknown;
                          start: () => void;
                          method_1210: () => number;
                          method_1229: () => void;
                          method_1231: () => void;
                          method_1237: () => void;
                          method_1238: () => void;
                          method_1177: () => void;
                          method_1232: () => void;
                          method_1226: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1481: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        };
        // 831 obf: bootstrap.bpo.e.type
        type: unknown;
        // 831 obf: bootstrap.bpo.e._jv
        field_1759: number;
        // 831 obf: bootstrap.bpo.e.maxDistance
        maxDistance: number;
    };

    // 831 obf: bootstrap.bpo.e.<init>
    (
        this: {
            // 831 obf: bootstrap.bpo.e._kqy
            field_1926: unknown;
            // 831 obf: bootstrap.bpo.e._kra
            field_1932: {
                method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1452: (
                    arg0: unknown,
                    arg1: {
                        field_1919: unknown;
                        method_1235: (arg0: number, arg1: boolean) => void;
                        method_1223: (arg0: {
                            method_1451: unknown;
                            method_1452: unknown;
                            method_1453: unknown;
                            method_1454: unknown;
                            method_1455: unknown;
                            method_1456: unknown;
                            method_1457: unknown;
                            method_1458: unknown;
                            method_1459: unknown;
                            method_1460: unknown;
                            method_1461: unknown;
                            method_1462: unknown;
                            method_1463: unknown;
                            method_1464: unknown;
                            method_21: unknown;
                            addBuss: unknown;
                            method_1465: unknown;
                            method_1466: unknown;
                            method_1179: unknown;
                            service: unknown;
                            method_1467: unknown;
                            method_1468: unknown;
                            method_1469: unknown;
                            method_1470: unknown;
                            method_1471: unknown;
                            method_1472: unknown;
                            method_1473: unknown;
                            method_1474: unknown;
                            method_1475: unknown;
                            method_1476: unknown;
                            method_1477: unknown;
                            method_1478: unknown;
                            method_1479: unknown;
                            method_1480: unknown;
                            method_1481: unknown;
                            mainDraw: unknown;
                        }) => void;
                        method_1220: () => { type: unknown };
                        method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                        method_1236: () => unknown;
                        start: () => void;
                        method_1210: () => number;
                        method_1229: () => void;
                        method_1231: () => void;
                        method_1237: () => void;
                        method_1238: () => void;
                        method_1177: () => void;
                        method_1232: () => void;
                        method_1226: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1453: (arg0: unknown) => undefined;
                method_1454: (arg0: unknown) => undefined;
                method_1455: (arg0: unknown) => undefined;
                method_1456: () => void;
                method_1457: (arg0: boolean) => void;
                method_1458: () => void;
                method_1459: () => void;
                method_1460: () => void;
                method_1461: () => void;
                method_1462: () => void;
                method_1463: () => void;
                method_1464: () => void;
                method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1465: (arg0: unknown, arg1: number) => void;
                method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1179: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        // 831 obf: bootstrap._kb
                        ready: () => unknown;

                        // 831 obf: bootstrap._kuw
                        method_1278: (arg0: Float32Array) => void;

                        // 831 obf: bootstrap._kuv
                        method_1277: (arg0: Float32Array) => void;

                        // 831 obf: bootstrap._kvg
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1467: (arg0: number, arg1?: boolean) => void;
                method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
                method_1469: (arg0?: {
                    method_1220: () => { is3D: unknown; maxDistance: unknown };
                    method_942: () => unknown;
                    field_1919: unknown;
                    start: () => void;
                }) => undefined;
                method_1470: (arg0: number) => void;
                method_1471: (arg0: boolean) => void;
                method_1472: (arg0: boolean) => undefined;
                method_1473: (arg0?: number[]) => undefined;
                method_1474: (arg0: number) => undefined;
                method_1475: (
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
                method_1476: (arg0: number, arg1: number) => undefined;
                method_1477: (arg0: number, arg1?: number) => undefined;
                method_1478: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1453: (arg0: unknown) => unknown;
                        method_1454: (arg0: unknown) => unknown;
                        method_1455: (arg0: unknown) => unknown;
                        method_1456: () => unknown;
                        method_1457: (arg0: unknown) => unknown;
                        method_1458: () => unknown;
                        method_1459: () => unknown;
                        method_1460: () => unknown;
                        method_1461: () => unknown;
                        method_1462: () => unknown;
                        method_1463: () => unknown;
                        method_1464: () => unknown;
                        method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1465: (arg0: unknown, arg1: unknown) => unknown;
                        method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1179: (arg0?: unknown) => unknown;
                        service: (arg0: unknown, arg1: unknown) => unknown;
                        method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1468: (arg0?: unknown) => unknown;
                        method_1469: (arg0?: unknown) => unknown;
                        method_1470: (arg0: unknown) => unknown;
                        method_1471: (arg0: unknown) => unknown;
                        method_1472: (arg0: unknown) => unknown;
                        method_1473: (arg0?: unknown) => unknown;
                        method_1474: (arg0: unknown) => unknown;
                        method_1475: (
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
                        method_1476: (arg0: unknown, arg1: unknown) => unknown;
                        method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1478: (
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
                        method_1479: (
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
                        method_1480: (arg0: unknown) => unknown;
                        method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1479: (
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
                method_1480: (
                    arg0:
                        | {
                              method_1223: (arg0: {
                                  method_1451: unknown;
                                  method_1452: unknown;
                                  method_1453: unknown;
                                  method_1454: unknown;
                                  method_1455: unknown;
                                  method_1456: unknown;
                                  method_1457: unknown;
                                  method_1458: unknown;
                                  method_1459: unknown;
                                  method_1460: unknown;
                                  method_1461: unknown;
                                  method_1462: unknown;
                                  method_1463: unknown;
                                  method_1464: unknown;
                                  method_21: unknown;
                                  addBuss: unknown;
                                  method_1465: unknown;
                                  method_1466: unknown;
                                  method_1179: unknown;
                                  service: unknown;
                                  method_1467: unknown;
                                  method_1468: unknown;
                                  method_1469: unknown;
                                  method_1470: unknown;
                                  method_1471: unknown;
                                  method_1472: unknown;
                                  method_1473: unknown;
                                  method_1474: unknown;
                                  method_1475: unknown;
                                  method_1476: unknown;
                                  method_1477: unknown;
                                  method_1478: unknown;
                                  method_1479: unknown;
                                  method_1480: unknown;
                                  method_1481: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1220: () => { type: unknown };
                              method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                              field_1919: unknown;
                              method_1236: () => unknown;
                              start: () => void;
                              method_1210: () => number;
                              method_1229: () => void;
                              method_1231: () => void;
                              method_1237: () => void;
                              method_1238: () => void;
                              method_1177: () => void;
                              method_1232: () => void;
                              method_1226: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            };
            // 831 obf: bootstrap.bpo.e.type
            type: unknown;
            // 831 obf: bootstrap.bpo.e._jv
            field_1759: number;
            // 831 obf: bootstrap.bpo.e.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1225: (arg0: unknown) => void;
                  method_1223: (arg0: {
                      method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1453: (arg0: unknown) => unknown;
                      method_1454: (arg0: unknown) => unknown;
                      method_1455: (arg0: unknown) => unknown;
                      method_1456: () => unknown;
                      method_1457: (arg0: unknown) => unknown;
                      method_1458: () => unknown;
                      method_1459: () => unknown;
                      method_1460: () => unknown;
                      method_1461: () => unknown;
                      method_1462: () => unknown;
                      method_1463: () => unknown;
                      method_1464: () => unknown;
                      method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1465: (arg0: unknown, arg1: unknown) => unknown;
                      method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1179: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1468: (arg0?: unknown) => unknown;
                      method_1469: (arg0?: unknown) => unknown;
                      method_1470: (arg0: unknown) => unknown;
                      method_1471: (arg0: unknown) => unknown;
                      method_1472: (arg0: unknown) => unknown;
                      method_1473: (arg0?: unknown) => unknown;
                      method_1474: (arg0: unknown) => unknown;
                      method_1475: (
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
                      method_1476: (arg0: unknown, arg1: unknown) => unknown;
                      method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1478: (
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
                      method_1479: (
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
                      method_1480: (arg0: unknown) => unknown;
                      method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1214: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1221: (arg0: number, arg1: number) => void;
                  method_1218: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1926: { method_1220: unknown };
                                    field_1741: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1299: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1759: unknown;
                                    maxDistance: number;
                                    field_1754: number;
                                    field_1927: Float32Array;
                                    field_1928: Float32Array;
                                    field_1929: Float32Array;
                                    field_1930: Float32Array;
                                    level: unknown;
                                    field_1742: boolean;
                                    field_1743: number;
                                    field_1744: number;
                                    method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1745: unknown;
                                    field_1931: boolean;
                                    method_1300: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1925: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1741: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1921: number;
                                    field_1922: number;
                                    field_1923: unknown;
                                    field_1759: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1754: number;
                                    field_1924: Float32Array;
                                    level: unknown;
                                    field_1742: boolean;
                                    field_1743: number;
                                    field_1744: number;
                                    method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1745: unknown;
                                    field_1925: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 831 obf: bootstrap.bpo.aa._kqy
                          field_1926: unknown;
                          // 831 obf: bootstrap.bpo.aa._krg
                          field_1921: number;
                          // 831 obf: bootstrap.bpo.aa._kri
                          field_1923: number;
                          // 831 obf: bootstrap.bpo.aa._krj
                          field_1922: number;
                          // 831 obf: bootstrap.bpo.aa.level
                          level: number;
                          // 831 obf: bootstrap.bpo.aa.width
                          width: number;
                          // 831 obf: bootstrap.bpo.aa.length
                          length: number;
                          // 831 obf: bootstrap.bpo.aa._jv
                          field_1759: number;
                          // 831 obf: bootstrap.bpo.aa.maxDistance
                          maxDistance: number;
                          // 831 obf: bootstrap.bpo.aa._krk
                          field_1746: boolean;
                          // 831 obf: bootstrap.bpo.aa._krm
                          field_1925: unknown[];
                          // 831 obf: bootstrap.bpo.aa._krn
                          field_1931: boolean;
                      }
                  ) => void;
                  method_1213: (arg0: number) => void;
                  method_1222: (arg0: number) => void;
                  method_1216: (arg0: boolean, arg1: number) => void;
                  method_1219: (arg0: {
                      // 831 obf: bootstrap.bpo.e._kqy
                      field_1926: unknown;
                      // 831 obf: bootstrap.bpo.e._kra
                      field_1932: {
                          method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1452: (
                              arg0: unknown,
                              arg1: {
                                  field_1919: unknown;
                                  method_1235: (arg0: number, arg1: boolean) => void;
                                  method_1223: (arg0: {
                                      method_1451: unknown;
                                      method_1452: unknown;
                                      method_1453: unknown;
                                      method_1454: unknown;
                                      method_1455: unknown;
                                      method_1456: unknown;
                                      method_1457: unknown;
                                      method_1458: unknown;
                                      method_1459: unknown;
                                      method_1460: unknown;
                                      method_1461: unknown;
                                      method_1462: unknown;
                                      method_1463: unknown;
                                      method_1464: unknown;
                                      method_21: unknown;
                                      addBuss: unknown;
                                      method_1465: unknown;
                                      method_1466: unknown;
                                      method_1179: unknown;
                                      service: unknown;
                                      method_1467: unknown;
                                      method_1468: unknown;
                                      method_1469: unknown;
                                      method_1470: unknown;
                                      method_1471: unknown;
                                      method_1472: unknown;
                                      method_1473: unknown;
                                      method_1474: unknown;
                                      method_1475: unknown;
                                      method_1476: unknown;
                                      method_1477: unknown;
                                      method_1478: unknown;
                                      method_1479: unknown;
                                      method_1480: unknown;
                                      method_1481: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1220: () => { type: unknown };
                                  method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                  method_1236: () => unknown;
                                  start: () => void;
                                  method_1210: () => number;
                                  method_1229: () => void;
                                  method_1231: () => void;
                                  method_1237: () => void;
                                  method_1238: () => void;
                                  method_1177: () => void;
                                  method_1232: () => void;
                                  method_1226: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1453: (arg0: unknown) => undefined;
                          method_1454: (arg0: unknown) => undefined;
                          method_1455: (arg0: unknown) => undefined;
                          method_1456: () => void;
                          method_1457: (arg0: boolean) => void;
                          method_1458: () => void;
                          method_1459: () => void;
                          method_1460: () => void;
                          method_1461: () => void;
                          method_1462: () => void;
                          method_1463: () => void;
                          method_1464: () => void;
                          method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1465: (arg0: unknown, arg1: number) => void;
                          method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1179: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 831 obf: bootstrap._kb
                                  ready: () => unknown;

                                  // 831 obf: bootstrap._kuw
                                  method_1278: (arg0: Float32Array) => void;

                                  // 831 obf: bootstrap._kuv
                                  method_1277: (arg0: Float32Array) => void;

                                  // 831 obf: bootstrap._kvg
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1467: (arg0: number, arg1?: boolean) => void;
                          method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
                          method_1469: (arg0?: {
                              method_1220: () => { is3D: unknown; maxDistance: unknown };
                              method_942: () => unknown;
                              field_1919: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1470: (arg0: number) => void;
                          method_1471: (arg0: boolean) => void;
                          method_1472: (arg0: boolean) => undefined;
                          method_1473: (arg0?: number[]) => undefined;
                          method_1474: (arg0: number) => undefined;
                          method_1475: (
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
                          method_1476: (arg0: number, arg1: number) => undefined;
                          method_1477: (arg0: number, arg1?: number) => undefined;
                          method_1478: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1453: (arg0: unknown) => unknown;
                                  method_1454: (arg0: unknown) => unknown;
                                  method_1455: (arg0: unknown) => unknown;
                                  method_1456: () => unknown;
                                  method_1457: (arg0: unknown) => unknown;
                                  method_1458: () => unknown;
                                  method_1459: () => unknown;
                                  method_1460: () => unknown;
                                  method_1461: () => unknown;
                                  method_1462: () => unknown;
                                  method_1463: () => unknown;
                                  method_1464: () => unknown;
                                  method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1465: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1179: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1468: (arg0?: unknown) => unknown;
                                  method_1469: (arg0?: unknown) => unknown;
                                  method_1470: (arg0: unknown) => unknown;
                                  method_1471: (arg0: unknown) => unknown;
                                  method_1472: (arg0: unknown) => unknown;
                                  method_1473: (arg0?: unknown) => unknown;
                                  method_1474: (arg0: unknown) => unknown;
                                  method_1475: (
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
                                  method_1476: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1478: (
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
                                  method_1479: (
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
                                  method_1480: (arg0: unknown) => unknown;
                                  method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1479: (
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
                          method_1480: (
                              arg0:
                                  | {
                                        method_1223: (arg0: {
                                            method_1451: unknown;
                                            method_1452: unknown;
                                            method_1453: unknown;
                                            method_1454: unknown;
                                            method_1455: unknown;
                                            method_1456: unknown;
                                            method_1457: unknown;
                                            method_1458: unknown;
                                            method_1459: unknown;
                                            method_1460: unknown;
                                            method_1461: unknown;
                                            method_1462: unknown;
                                            method_1463: unknown;
                                            method_1464: unknown;
                                            method_21: unknown;
                                            addBuss: unknown;
                                            method_1465: unknown;
                                            method_1466: unknown;
                                            method_1179: unknown;
                                            service: unknown;
                                            method_1467: unknown;
                                            method_1468: unknown;
                                            method_1469: unknown;
                                            method_1470: unknown;
                                            method_1471: unknown;
                                            method_1472: unknown;
                                            method_1473: unknown;
                                            method_1474: unknown;
                                            method_1475: unknown;
                                            method_1476: unknown;
                                            method_1477: unknown;
                                            method_1478: unknown;
                                            method_1479: unknown;
                                            method_1480: unknown;
                                            method_1481: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1220: () => { type: unknown };
                                        method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                        field_1919: unknown;
                                        method_1236: () => unknown;
                                        start: () => void;
                                        method_1210: () => number;
                                        method_1229: () => void;
                                        method_1231: () => void;
                                        method_1237: () => void;
                                        method_1238: () => void;
                                        method_1177: () => void;
                                        method_1232: () => void;
                                        method_1226: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 831 obf: bootstrap.bpo.e.type
                      type: unknown;
                      // 831 obf: bootstrap.bpo.e._jv
                      field_1759: number;
                      // 831 obf: bootstrap.bpo.e.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 831 mapped synthetic member
    prototype: object;
};

// 831 obf: bootstrap.bpo.j
method_4612 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1741 === undefined || arg2.setPosition === undefined || arg2.field_1921 === undefined || arg2.field_1922 === undefined || arg2.field_1923 === undefined || arg2.field_1759 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1299 === undefined || arg2.field_1754 === undefined) {
    }
    arg2.setPosition(arg2.field_1741, arg0);
    arg2.setVelocity(arg2.field_1741, arg1);
    const var1 = arg2.field_1921;
    const var2 = arg2.field_1922;
    const var3 = arg2.width * MapConstants.field_912;
    const var4 = arg2.length * MapConstants.field_912;
    const var5 = arg2.field_1759 * MapConstants.field_912;
    const var6 = arg2.maxDistance * MapConstants.field_912;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1924 === undefined) {
        arg2.field_1924 = vec3.create();
    }
    vec3.set(field_5458!.field_1920 as unknown[], arg2.field_1924);
    if (field_5458!.level === arg2.level) {
        if (arg2.field_1924[0] > var1 - var7 / 2 && arg2.field_1924[0] < var1 + var7 / 2) {
            if (arg2.field_1924[2] > var2 - var8 / 2 && arg2.field_1924[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1924[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1924[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1924[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1924[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1742 === true) {
                    const var19 = arg2.field_1743;
                    const var20 = arg2.field_1744;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1301(arg2.field_1741, var21, arg2.field_1745, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1925;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1754; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1299(arg2.field_1741, var22, arg2);
};

// 831 obf: bootstrap.bpo.a
method_4613 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1926 === undefined || arg2.field_1741 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1299 === undefined || arg2.field_1759 === undefined || arg2.maxDistance === undefined || arg2.field_1754 === undefined) {
    }
    arg2.setPosition(arg2.field_1741, arg0);
    arg2.setVelocity(arg2.field_1741, arg1);
    if (arg2.field_1927 === undefined) {
        arg2.field_1927 = vec3.create();
    }
    if (arg2.field_1928 === undefined) {
        arg2.field_1928 = vec3.create();
    }
    if (arg2.field_1929 === undefined) {
        arg2.field_1929 = vec3.create();
    }
    if (arg2.field_1930 === undefined) {
        arg2.field_1930 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5458!.level === arg2.level) {
        vec3.set(field_5458!.field_1920 as unknown[], arg2.field_1928);
        (vec3.set as ((arg0: typeof field_5455, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5455,
            arg2.field_1929
        );
        vec3.set(arg0 as unknown[], arg2.field_1930);
        arg2.field_1928[1] = 0;
        arg2.field_1929[1] = 0;
        arg2.field_1930[1] = 0;
        (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_184
        )(arg2.field_1928, arg2.field_1930, arg2.field_1927);
        const var3 = arg2.maxDistance * MapConstants.field_912;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1927);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1742 === true) {
            const var5 = arg2.field_1743;
            const var6 = arg2.field_1744;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_912));
            arg2.method_1301(arg2.field_1741, var7, arg2.field_1745, 0);
        }
        if (field_5446 === true && arg2.field_1931 === true) {
            if ((var4 as number) > field_5444) {
                let var8 = field_5442;
                const var9 = field_5443;
                const var10 = field_5445;
                if ((var4 as number) < field_5444 + var10) {
                    const var11 = (var4 as number) - field_5444;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1300(arg2.field_1741, var8, var9, 0);
            } else {
                arg2.method_1300(arg2.field_1741, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1301(arg2.field_1741, 0, 0, 0);
    }
    const var13 = arg2.field_1925;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1754; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1926.method_1220();
    arg2.method_1299(arg2.field_1741, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1694 ? 0.25 : undefined);
};

// 831 obf: bootstrap.bpo.d
method_4614 = (
    arg0:
        | {
              // 831 obf: bootstrap._qgi
              method_1223: (arg0: {
                  method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1452: (
                      arg0: unknown,
                      arg1: {
                          field_1919: unknown;
                          method_1235: (arg0: unknown, arg1: unknown) => unknown;
                          method_1223: unknown;
                          method_1220: () => unknown;
                          method_1212: () => unknown;
                          method_1236: () => unknown;
                          start: () => unknown;
                          method_1210: () => unknown;
                          method_1229: () => unknown;
                          method_1231: () => unknown;
                          method_1237: () => unknown;
                          method_1238: () => unknown;
                          method_1177: () => unknown;
                          method_1232: () => unknown;
                          method_1226: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1453: (arg0: unknown) => undefined;
                  method_1454: (arg0: unknown) => undefined;
                  method_1455: (arg0: unknown) => undefined;
                  method_1456: () => void;
                  method_1457: (arg0: boolean) => void;
                  method_1458: () => void;
                  method_1459: () => void;
                  method_1460: () => void;
                  method_1461: () => void;
                  method_1462: () => void;
                  method_1463: () => void;
                  method_1464: () => void;
                  method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1465: (arg0: unknown, arg1: number) => void;
                  method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1179: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1278: (arg0: unknown) => unknown;
                          method_1277: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1467: (arg0: number, arg1?: boolean) => void;
                  method_1468: (arg0?: SoundInstance) => undefined;
                  method_1469: (arg0?: {
                      method_1220: () => unknown;
                      method_942: () => unknown;
                      field_1919: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1470: (arg0: number) => void;
                  method_1471: (arg0: boolean) => void;
                  method_1472: (arg0: boolean) => undefined;
                  method_1473: (arg0?: number[]) => undefined;
                  method_1474: (arg0: number) => undefined;
                  method_1475: (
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
                  method_1476: (arg0: number, arg1: number) => undefined;
                  method_1477: (arg0: number, arg1?: number) => undefined;
                  method_1478: (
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
                  method_1479: (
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
                  method_1480: (arg0: unknown) => undefined;
                  method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 831 obf: bootstrap._qgc
              method_1220: () => { type: number };

              // 831 obf: bootstrap._qfs
              method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };
              // 831 obf: bootstrap._kpf
              field_1919: unknown;

              // 831 obf: bootstrap._qhb
              method_1236: () => unknown;

              // 831 obf: bootstrap.start
              start: () => void;

              // 831 obf: bootstrap._buu
              method_1210: () => number;

              // 831 obf: bootstrap._qgp
              method_1229: () => void;

              // 831 obf: bootstrap._qgs
              method_1231: () => void;

              // 831 obf: bootstrap._qhd
              method_1237: () => void;

              // 831 obf: bootstrap._qhf
              method_1238: () => void;

              // 831 obf: bootstrap._bvb
              method_1177: () => void;

              // 831 obf: bootstrap._qgu
              method_1232: () => void;

              // 831 obf: bootstrap._qgl
              method_1226: () => unknown;
          }
        | undefined
) => {
    if (!field_5436) {
        return;
    }
    (arg0!.method_1223 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5452.push(arg0);
};

// 831 obf: bootstrap.bpo.ab
// 831 obf: bootstrap.bpo
export class SoundSystem {
    private constructor() {}

    // 831 obf: bootstrap.bpo._kpd
    static method_1451(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5446 = arg0;
        field_5442 = arg1;
        field_5443 = arg2;
        field_5444 = arg3;
        field_5445 = arg4;
    }

    // 831 obf: bootstrap.bpo._kpe
    static method_1452(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._kpf
            field_1919: unknown;

            // 831 obf: bootstrap._qha
            method_1235: (arg0: number, arg1: boolean) => void;

            // 831 obf: bootstrap._qgi
            method_1223: (arg0: {
                method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1452: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1453: (arg0: unknown) => undefined;
                method_1454: (arg0: unknown) => undefined;
                method_1455: (arg0: unknown) => undefined;
                method_1456: () => void;
                method_1457: (arg0: boolean) => void;
                method_1458: () => void;
                method_1459: () => void;
                method_1460: () => void;
                method_1461: () => void;
                method_1462: () => void;
                method_1463: () => void;
                method_1464: () => void;
                method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1465: (arg0: unknown, arg1: number) => void;
                method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1179: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        ready: () => unknown;
                        method_1278: (arg0: unknown) => unknown;
                        method_1277: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1467: (arg0: number, arg1?: boolean) => void;
                method_1468: (arg0?: SoundInstance) => undefined;
                method_1469: (arg0?: {
                    method_1220: () => unknown;
                    method_942: () => unknown;
                    field_1919: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1470: (arg0: number) => void;
                method_1471: (arg0: boolean) => void;
                method_1472: (arg0: boolean) => undefined;
                method_1473: (arg0?: number[]) => undefined;
                method_1474: (arg0: number) => undefined;
                method_1475: (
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
                method_1476: (arg0: number, arg1: number) => undefined;
                method_1477: (arg0: number, arg1?: number) => undefined;
                method_1478: (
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
                method_1479: (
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
                method_1480: (
                    arg0:
                        | {
                              method_1223: unknown;
                              method_1220: () => unknown;
                              method_1212: () => unknown;
                              field_1919: unknown;
                              method_1236: () => unknown;
                              start: () => unknown;
                              method_1210: () => unknown;
                              method_1229: () => unknown;
                              method_1231: () => unknown;
                              method_1237: () => unknown;
                              method_1238: () => unknown;
                              method_1177: () => unknown;
                              method_1232: () => unknown;
                              method_1226: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            }) => void;

            // 831 obf: bootstrap._qgc
            method_1220: () => { type: number };

            // 831 obf: bootstrap._qfs
            method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };

            // 831 obf: bootstrap._qhb
            method_1236: () => unknown;

            // 831 obf: bootstrap.start
            start: () => void;

            // 831 obf: bootstrap._buu
            method_1210: () => number;

            // 831 obf: bootstrap._qgp
            method_1229: () => void;

            // 831 obf: bootstrap._qgs
            method_1231: () => void;

            // 831 obf: bootstrap._qhd
            method_1237: () => void;

            // 831 obf: bootstrap._qhf
            method_1238: () => void;

            // 831 obf: bootstrap._bvb
            method_1177: () => void;

            // 831 obf: bootstrap._qgu
            method_1232: () => void;

            // 831 obf: bootstrap._qgl
            method_1226: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5436) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1919 = arg0;
            if (arg2 !== 0) {
                arg1.method_1235(arg2, true);
            }
            (method_4614 as ((arg0: typeof arg1) => void) & typeof method_4614)(arg1);
        }
    }

    // 831 obf: bootstrap.bpo._kpg
    static method_1453(arg0: unknown): undefined {
        if (!field_5436) {
            return;
        }
        for (let var1 = 0; var1 < field_5452.length; var1++) {
            const var2 = field_5452[var1];
            if (var2!.field_1919 !== undefined && var2!.field_1919 == arg0) {
                if (!var2!.method_1236()) {
                    var2!.start();
                }
            }
        }
    }

    // 831 obf: bootstrap.bpo._kpi
    static method_1454(arg0: unknown): undefined {
        if (!field_5436) {
            return;
        }
        for (let var1 = 0; var1 < field_5452.length; var1++) {
            const var2 = field_5452[var1];
            if (var2!.field_1919 !== undefined && var2!.field_1919 == arg0 && var2!.method_1210() !== SoundInstanceState.field_1630 && var2!.method_1210() !== SoundInstanceState.STOPPED) {
                var2!.method_1229();
            }
        }
    }

    // 831 obf: bootstrap.bpo._kpj
    static method_1455(arg0: unknown): undefined {
        if (!field_5436) {
            return;
        }
        for (let var1 = 0; var1 < field_5452.length; var1++) {
            const var2 = field_5452[var1];
            if (var2!.field_1919 !== undefined && var2!.field_1919 == arg0) {
                var2!.method_1231();
            }
        }
    }

    // 831 obf: bootstrap.bpo._kpk
    static method_1456(): void {
        field_5426 = !field_5426;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5426 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5426 ? 'green' : 'red';
    }

    // 831 obf: bootstrap.bpo._kpm
    static method_1457(arg0: boolean): void {
        field_5427 = arg0;
    }

    // 831 obf: bootstrap.bpo._kpn
    static method_1458(): void {
        field_5429 = !field_5429;
        field_5428 = !field_5428;
        field_5433 = !field_5433;
    }

    // 831 obf: bootstrap.bpo._kpp
    static method_1459(): void {
        field_5430 = !field_5430;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5430 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 831 obf: bootstrap.bpo._kpr
    static method_1460(): void {
        field_5432 = !field_5432;
    }

    // 831 obf: bootstrap.bpo._kps
    static method_1461(): void {
        field_5431 = !field_5431;
    }

    // 831 obf: bootstrap.bpo._kpt
    static method_1462(): void {
        field_5433 = !field_5433;
    }

    // 831 obf: bootstrap.bpo._kpv
    static method_1463(): void {
        field_5434 = !field_5434;
    }

    // 831 obf: bootstrap.bpo._kpw
    static method_1464(): void {
        field_5435 = !field_5435;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5435 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 831 obf: bootstrap.bpo._bg
    static method_21(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_37(document, 'audioContext');
        field_5450 = arg0;
        field_5456 = arg2;
        field_5451 = field_5450;
        field_5457 = vec3.create();
        field_5459 = vec3.create();
        field_5460 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1449();
        field_5436 = SoundManager.method_1330(var2);
        if (field_5436) {
            method_4617();
            field_5461 = new LRUCache({ cacheSize: arg1 });
        }
        method_4616 = arg3;
        method_4615 = arg4;
    }

    // 831 obf: bootstrap.bpo._ekm
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1180(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 831 obf: bootstrap.bpo._kpy
    static method_1465(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1180(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1166: (arg0: number) => void }).method_1166(var2);
        }
    }

    // 831 obf: bootstrap.bpo._kqa
    static method_1466(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1180(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1172: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1172(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 831 obf: bootstrap.bpo._kqb
    static method_1179(arg0?: unknown): void {}

    // 831 obf: bootstrap.bpo._pz
    static service(
        arg0: {
            // 831 obf: bootstrap._kb
            ready: () => unknown;

            // 831 obf: bootstrap._kuw
            method_1278: (arg0: Float32Array) => void;

            // 831 obf: bootstrap._kuv
            method_1277: (arg0: Float32Array) => void;

            // 831 obf: bootstrap._kvg
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5436) {
            return;
        }
        field_5458 = arg1;
        SoundManager.method_1324();
        if (arg0.ready()) {
            arg0.method_1278(field_5457);
            arg0.method_1277(field_5459);
            arg0.getViewMatrix(field_5460);
            field_5455 = field_5457;
            SoundManager.method_1326(field_5457, field_5459);
        }
        for (let var1 = 0; var1 < field_5454.length; var1++) {
            field_5454[var1]!.field_1933!.method_1177();
        }
        if (field_5447 !== null && field_5448 === false) {
            if (field_5447!.method_1210() === SoundInstanceState.field_1629) {
                if (method_4616 !== undefined) {
                    method_4616(field_5447!.method_1212().method_1248());
                }
                field_5448 = true;
            }
        }
        for (let var2 = 0; var2 < field_5452.length; var2++) {
            const var3 = field_5452[var2];
            var3!.method_1237();
            var3!.method_1238();
            var3!.method_1177();
            if (var3!.method_1210() === SoundInstanceState.field_1630 || var3!.method_1210() === SoundInstanceState.STOPPED) {
                if (var3 === field_5439) {
                    field_5439 = undefined;
                    field_5438 = false;
                    var3!.method_1232();
                    field_5452.splice(var2, 1);
                    --var2;
                    if (field_5441 >= 0) {
                        SoundSystem.method_1467(field_5441);
                        field_5441 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1226();
                    const var5 = method_4620(var4);
                    if (var4 === SubBussType.field_1910) {
                        if (var5) {
                            if (method_4615 !== undefined && (var3!.method_1212() as ({ method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean }) & { method_1248: () => number }).method_1248() === field_5440) {
                                const var6 = field_5452[var2]!.method_1220();
                                if (var6 !== undefined && var6.type === SoundType.field_1702) {
                                    method_4615(
                                        (
                                            field_5452[var2]!.method_1212() as (
                                                | { method_1248: () => unknown }
                                                | { method_1248: () => number }
                                                | { method_1211: () => boolean }
                                            ) & { method_1248: () => unknown }
                                        ).method_1248()
                                    );
                                }
                            }
                            var3!.method_1232();
                            field_5452.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1232();
                        field_5452.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1226();
                if (var7 === SubBussType.field_1910) {
                    const var8 = method_4620(var7);
                    if (var8 === false) {
                        (var3!.method_1229 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5450;
        for (let var10 = 0; var10 < field_5453.length; var10++) {
            const var11 = field_5453[var10].method_1210();
            if (var11 !== SoundInstanceState.field_1649) {
                --var9;
            }
        }
    }

    // 831 obf: bootstrap.bpo._kqh
    static method_1468(arg0?: {
        // 831 obf: bootstrap._qgc
        method_1220: () => { type: number };

        // 831 obf: bootstrap._qgp
        method_1229: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1220();
        if (var1.type === SoundType.field_1694) {
            arg0.method_1229();
        } else {
            arg0.method_1229();
        }
    }

    // 831 obf: bootstrap.bpo._kqi
    static method_1469(arg0?: {
        // 831 obf: bootstrap._qgc
        method_1220: () => { is3D: unknown; maxDistance: number };

        // 831 obf: bootstrap._bdx
        method_942: () => unknown;
        // 831 obf: bootstrap._kpf
        field_1919: unknown;

        // 831 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1220();
        if (var1.is3D) {
            if (method_4618(field_5458, arg0.method_942() as number[], var1.maxDistance)) {
                if (arg0.field_1919 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 831 obf: bootstrap.bpo._kqj
    static method_1470(arg0: number): void {
        field_5462 = arg0;
    }

    // 831 obf: bootstrap.bpo._kql
    static method_1471(arg0: boolean): void {
        field_5463 = arg0;
        if (!field_5463) {
            SoundSystem.method_1472(true);
        }
    }

    // 831 obf: bootstrap.bpo._kqm
    // 831 obf: bootstrap.bpo.Q
    static method_1473(arg0?: number[]): void {
        if (!field_5436) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4623(arg0[var1]);
        }
    }

    // 831 obf: bootstrap.bpo._kqo
    static readonly method_1474: (arg0: number) => void = method_4623;

    // 831 obf: bootstrap.bpo._kqv
    static method_1467(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1475(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 831 obf: bootstrap.bpo._kqx
    static method_1475(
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
        if (!field_5436) {
            return;
        }
        if (!field_5427) {
            return;
        }
        if (field_5438) {
            field_5441 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1472(false);
            return;
        }
        if (method_4626(arg0, true)) {
            return;
        }
        const var1 = method_4627(SoundType.field_1702);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5447) {
                var1[var2]!.method_1229(2);
            }
        }
        if (field_5447 != null && field_5447.method_1212().method_1248() === arg0) {
            field_5447.start();
            field_5447 = null;
            field_5440 = arg0;
            return;
        }
        const var3 = method_4624(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1933: unknown }).field_1933;
        const var5 = (method_4619 as ((arg0: typeof var4) => { method_1210: () => number } | undefined) & typeof method_4619)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1225: (arg0: number) => void }).method_1225(
            arg1 === undefined || arg1 === false ? SubBussType.field_1910 : BussType.field_1733
        );
        (var5 as typeof var5 & { method_1213: (arg0: number) => void }).method_1213(arg2 / 255);
        (var5 as typeof var5 & { method_1216: (arg0: boolean, arg1: number) => void }).method_1216(false, 0);
        const var6 = {
            field_1926: var5,
            field_1932: SoundSystem,
            type: SoundType.field_1702
        };
        (
            var5 as typeof var5 & {
                method_1219: (arg0: { field_1926: { method_1210: () => number }; field_1932: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1219(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1214: (arg0: boolean) => void }).method_1214(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_912;
            const var9 = arg8 * MapConstants.field_912;
            (var5 as typeof var5 & { method_1221: (arg0: number, arg1: number) => void }).method_1221(var8, var9);
            const var10 = new method_4611(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1218: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 831 obf: bootstrap._kqy
                                field_1926: { method_1220: () => { type: number } };
                                // 831 obf: bootstrap._urv
                                field_1741: unknown;

                                // 831 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 831 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 831 obf: bootstrap._kct
                                method_1299: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 831 obf: bootstrap._jv
                                field_1759: unknown;
                                // 831 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 831 obf: bootstrap._kbl
                                field_1754: number;
                                // 831 obf: bootstrap._krv
                                field_1927: Float32Array;
                                // 831 obf: bootstrap._krw
                                field_1928: Float32Array;
                                // 831 obf: bootstrap._krx
                                field_1929: Float32Array;
                                // 831 obf: bootstrap._krz
                                field_1930: Float32Array;
                                // 831 obf: bootstrap.level
                                level: unknown;
                                // 831 obf: bootstrap._urx
                                field_1742: boolean;
                                // 831 obf: bootstrap._urz
                                field_1743: number;
                                // 831 obf: bootstrap._usa
                                field_1744: number;

                                // 831 obf: bootstrap._kci
                                method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 831 obf: bootstrap._usc
                                field_1745: unknown;
                                // 831 obf: bootstrap._krn
                                field_1931: boolean;

                                // 831 obf: bootstrap._kch
                                method_1300: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 831 obf: bootstrap._krm
                                field_1925: number[];
                            }
                        ) => void,
                        arg1: {
                            // 831 obf: bootstrap.bpo.aa._kqy
                            field_1926: unknown;
                            // 831 obf: bootstrap.bpo.aa._krg
                            field_1921: number;
                            // 831 obf: bootstrap.bpo.aa._kri
                            field_1923: number;
                            // 831 obf: bootstrap.bpo.aa._krj
                            field_1922: number;
                            // 831 obf: bootstrap.bpo.aa.level
                            level: number;
                            // 831 obf: bootstrap.bpo.aa.width
                            width: number;
                            // 831 obf: bootstrap.bpo.aa.length
                            length: number;
                            // 831 obf: bootstrap.bpo.aa._jv
                            field_1759: number;
                            // 831 obf: bootstrap.bpo.aa.maxDistance
                            maxDistance: number;
                            // 831 obf: bootstrap.bpo.aa._krk
                            field_1746: boolean;
                            // 831 obf: bootstrap.bpo.aa._krm
                            field_1925: unknown[];
                            // 831 obf: bootstrap.bpo.aa._krn
                            field_1931: boolean;
                        }
                    ) => void;
                }
            ).method_1218(method_4613, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5440 = arg0;
        (method_4614 as ((arg0: typeof var5) => void) & typeof method_4614)(var5);
        if (method_4616 !== undefined) {
            method_4616(field_5440);
        }
    }

    // 831 obf: bootstrap.bpo._krb
    static method_1476(arg0: number, arg1: number): undefined {
        if (!field_5436) {
            return;
        }
        if (!field_5427) {
            return;
        }
        const var1 = method_4624(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1933: unknown }).field_1933;
        const var3 = (method_4619 as ((arg0: typeof var2) => { method_1210: () => number } | undefined) & typeof method_4619)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1225: (arg0: number) => void }).method_1225(SubBussType.field_1910);
        (var3 as typeof var3 & { method_1213: (arg0: number) => void }).method_1213(arg1 / 255);
        (var3 as typeof var3 & { method_1216: (arg0: boolean, arg1: number) => void }).method_1216(false, 0);
        const var4 = {
            field_1926: var3,
            field_1932: SoundSystem,
            type: SoundType.field_1702
        };
        (
            var3 as typeof var3 & {
                method_1219: (arg0: { field_1926: { method_1210: () => number }; field_1932: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1219(var4);
        (var3 as typeof var3 & { method_1231: () => void }).method_1231();
        if (field_5447 !== null) {
            field_5447!.method_1229();
        }
        (field_5447 as
            | {
                  method_1210: () => number;
                  method_1212: () => { method_1248: () => unknown } | { method_1248: () => number };
                  start: () => void;
                  method_1229: () => void;
              }
            | { method_1210: () => number }
            | null
            | undefined) = var3;
        field_5448 = false;
        (method_4614 as ((arg0: typeof var3) => void) & typeof method_4614)(var3);
    }

    // 831 obf: bootstrap.bpo._krd
    static method_1472(arg0: boolean): undefined {
        if (!field_5436) {
            return;
        }
        if (!field_5427) {
            return;
        }
        const var1 = method_4627(SoundType.field_1702);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1212().method_1248();
            var1[var2]!.method_1229(2);
            if (method_4615 !== undefined && arg0) {
                method_4615(
                    (
                        field_5452[var2]!.method_1212() as (
                            { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean }
                        ) & {
                            method_1248: () => unknown;
                        }
                    ).method_1248()
                );
            }
        }
        field_5440 = -1;
        field_5441 = -1;
    }

    // 831 obf: bootstrap.bpo._krf
    static method_1477(arg0: number, arg1?: number): undefined {
        if (!field_5436) {
            return;
        }
        if (field_5438) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4627(SoundType.field_1702);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1230(150);
                }
            }
            field_5441 = field_5440;
            field_5440 = -1;
            const var3 = method_4624(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1933: unknown }).field_1933;
            const var5 = (method_4619 as ((arg0: typeof var4) => { method_1210: () => number } | undefined) & typeof method_4619)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1225: (arg0: number) => void }).method_1225(SubBussType.field_1910);
            (var5 as typeof var5 & { method_1213: (arg0: number) => void }).method_1213(1);
            (var5 as typeof var5 & { method_1216: (arg0: boolean, arg1: number) => void }).method_1216(false, 0);
            const var6 = {
                field_1926: var5,
                field_1932: SoundSystem,
                type: SoundType.field_1702
            };
            (
                var5 as typeof var5 & {
                    method_1219: (arg0: { field_1926: { method_1210: () => number }; field_1932: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1219(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5438 = true;
            field_5439 = var5;
            (method_4614 as ((arg0: typeof var5) => void) & typeof method_4614)(var5);
        }
    }

    // 831 obf: bootstrap.bpo._krp
    static method_1478(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._kpd
            method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 831 obf: bootstrap._kpe
            method_1452: (
                arg0: unknown,
                arg1: {
                    field_1919: unknown;
                    method_1235: (arg0: number, arg1: boolean) => void;
                    method_1223: (arg0: unknown) => void;
                    method_1220: () => { type: unknown };
                    method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                    method_1236: () => unknown;
                    start: () => void;
                    method_1210: () => number;
                    method_1229: () => void;
                    method_1231: () => void;
                    method_1237: () => void;
                    method_1238: () => void;
                    method_1177: () => void;
                    method_1232: () => void;
                    method_1226: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 831 obf: bootstrap._kpg
            method_1453: (arg0: unknown) => undefined;

            // 831 obf: bootstrap._kpi
            method_1454: (arg0: unknown) => undefined;

            // 831 obf: bootstrap._kpj
            method_1455: (arg0: unknown) => undefined;

            // 831 obf: bootstrap._kpk
            method_1456: () => void;

            // 831 obf: bootstrap._kpm
            method_1457: (arg0: boolean) => void;

            // 831 obf: bootstrap._kpn
            method_1458: () => void;

            // 831 obf: bootstrap._kpp
            method_1459: () => void;

            // 831 obf: bootstrap._kpr
            method_1460: () => void;

            // 831 obf: bootstrap._kps
            method_1461: () => void;

            // 831 obf: bootstrap._kpt
            method_1462: () => void;

            // 831 obf: bootstrap._kpv
            method_1463: () => void;

            // 831 obf: bootstrap._kpw
            method_1464: () => void;

            // 831 obf: bootstrap._bg
            method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 831 obf: bootstrap._ekm
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 831 obf: bootstrap._kpy
            method_1465: (arg0: unknown, arg1: number) => void;

            // 831 obf: bootstrap._kqa
            method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 831 obf: bootstrap._kqb
            method_1179: (arg0?: unknown) => void;

            // 831 obf: bootstrap._pz
            service: (
                arg0: {
                    // 831 obf: bootstrap._kb
                    ready: () => unknown;

                    // 831 obf: bootstrap._kuw
                    method_1278: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kuv
                    method_1277: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._kvg
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 831 obf: bootstrap._kqv
            method_1467: (arg0: number, arg1?: boolean) => void;

            // 831 obf: bootstrap._kqh
            method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;

            // 831 obf: bootstrap._kqi
            method_1469: (arg0?: {
                method_1220: () => { is3D: unknown; maxDistance: unknown };
                method_942: () => unknown;
                field_1919: unknown;
                start: () => void;
            }) => undefined;

            // 831 obf: bootstrap._kqj
            method_1470: (arg0: number) => void;

            // 831 obf: bootstrap._kql
            method_1471: (arg0: boolean) => void;

            // 831 obf: bootstrap._krd
            method_1472: (arg0: boolean) => undefined;

            // 831 obf: bootstrap._kqm
            method_1473: (arg0?: number[]) => undefined;

            // 831 obf: bootstrap._kqo
            method_1474: (arg0: number) => undefined;

            // 831 obf: bootstrap._kqx
            method_1475: (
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

            // 831 obf: bootstrap._krb
            method_1476: (arg0: number, arg1: number) => undefined;

            // 831 obf: bootstrap._krf
            method_1477: (arg0: number, arg1?: number) => undefined;

            // 831 obf: bootstrap._krp
            method_1478: (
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

            // 831 obf: bootstrap._krr
            method_1479: (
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

            // 831 obf: bootstrap._ksc
            method_1480: (
                arg0:
                    | {
                          method_1223: (arg0: unknown) => void;
                          method_1220: () => { type: unknown };
                          method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                          field_1919: unknown;
                          method_1236: () => unknown;
                          start: () => void;
                          method_1210: () => number;
                          method_1229: () => void;
                          method_1231: () => void;
                          method_1237: () => void;
                          method_1238: () => void;
                          method_1177: () => void;
                          method_1232: () => void;
                          method_1226: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 831 obf: bootstrap._ksd
            method_1481: (arg0: unknown, arg1?: boolean) => undefined;

            // 831 obf: bootstrap._iv
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1210: () => number } | undefined {
        if (!field_5436) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, arg10!);
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1855;
        }
        if (arg6 !== SoundShape.field_1855) {
            if (!method_4618(field_5458, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1909;
        }
        const var1 = method_4624(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1933: unknown }).field_1933;
        const var3 = (method_4619 as ((arg0: typeof var2) => { method_1210: () => number } | undefined) & typeof method_4619)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1225: (arg0: unknown) => void }).method_1225(arg4);
        (
            var3 as typeof var3 & {
                method_1223: (arg0: {
                    // 831 obf: bootstrap._kpd
                    method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 831 obf: bootstrap._kpe
                    method_1452: (
                        arg0: unknown,
                        arg1: {
                            field_1919: unknown;
                            method_1235: (arg0: number, arg1: boolean) => void;
                            method_1223: (arg0: unknown) => void;
                            method_1220: () => { type: unknown };
                            method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                            method_1236: () => unknown;
                            start: () => void;
                            method_1210: () => number;
                            method_1229: () => void;
                            method_1231: () => void;
                            method_1237: () => void;
                            method_1238: () => void;
                            method_1177: () => void;
                            method_1232: () => void;
                            method_1226: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 831 obf: bootstrap._kpg
                    method_1453: (arg0: unknown) => undefined;

                    // 831 obf: bootstrap._kpi
                    method_1454: (arg0: unknown) => undefined;

                    // 831 obf: bootstrap._kpj
                    method_1455: (arg0: unknown) => undefined;

                    // 831 obf: bootstrap._kpk
                    method_1456: () => void;

                    // 831 obf: bootstrap._kpm
                    method_1457: (arg0: boolean) => void;

                    // 831 obf: bootstrap._kpn
                    method_1458: () => void;

                    // 831 obf: bootstrap._kpp
                    method_1459: () => void;

                    // 831 obf: bootstrap._kpr
                    method_1460: () => void;

                    // 831 obf: bootstrap._kps
                    method_1461: () => void;

                    // 831 obf: bootstrap._kpt
                    method_1462: () => void;

                    // 831 obf: bootstrap._kpv
                    method_1463: () => void;

                    // 831 obf: bootstrap._kpw
                    method_1464: () => void;

                    // 831 obf: bootstrap._bg
                    method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 831 obf: bootstrap._ekm
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 831 obf: bootstrap._kpy
                    method_1465: (arg0: unknown, arg1: number) => void;

                    // 831 obf: bootstrap._kqa
                    method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 831 obf: bootstrap._kqb
                    method_1179: (arg0?: unknown) => void;

                    // 831 obf: bootstrap._pz
                    service: (
                        arg0: {
                            // 831 obf: bootstrap._kb
                            ready: () => unknown;

                            // 831 obf: bootstrap._kuw
                            method_1278: (arg0: Float32Array) => void;

                            // 831 obf: bootstrap._kuv
                            method_1277: (arg0: Float32Array) => void;

                            // 831 obf: bootstrap._kvg
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 831 obf: bootstrap._kqv
                    method_1467: (arg0: number, arg1?: boolean) => void;

                    // 831 obf: bootstrap._kqh
                    method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;

                    // 831 obf: bootstrap._kqi
                    method_1469: (arg0?: {
                        method_1220: () => { is3D: unknown; maxDistance: unknown };
                        method_942: () => unknown;
                        field_1919: unknown;
                        start: () => void;
                    }) => undefined;

                    // 831 obf: bootstrap._kqj
                    method_1470: (arg0: number) => void;

                    // 831 obf: bootstrap._kql
                    method_1471: (arg0: boolean) => void;

                    // 831 obf: bootstrap._krd
                    method_1472: (arg0: boolean) => undefined;

                    // 831 obf: bootstrap._kqm
                    method_1473: (arg0?: number[]) => undefined;

                    // 831 obf: bootstrap._kqo
                    method_1474: (arg0: number) => undefined;

                    // 831 obf: bootstrap._kqx
                    method_1475: (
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

                    // 831 obf: bootstrap._krb
                    method_1476: (arg0: number, arg1: number) => undefined;

                    // 831 obf: bootstrap._krf
                    method_1477: (arg0: number, arg1?: number) => undefined;

                    // 831 obf: bootstrap._krp
                    method_1478: (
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

                    // 831 obf: bootstrap._krr
                    method_1479: (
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

                    // 831 obf: bootstrap._ksc
                    method_1480: (
                        arg0:
                            | {
                                  method_1223: (arg0: unknown) => void;
                                  method_1220: () => { type: unknown };
                                  method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                  field_1919: unknown;
                                  method_1236: () => unknown;
                                  start: () => void;
                                  method_1210: () => number;
                                  method_1229: () => void;
                                  method_1231: () => void;
                                  method_1237: () => void;
                                  method_1238: () => void;
                                  method_1177: () => void;
                                  method_1232: () => void;
                                  method_1226: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 831 obf: bootstrap._ksd
                    method_1481: (arg0: unknown, arg1?: boolean) => undefined;

                    // 831 obf: bootstrap._iv
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                }) => void;
            }
        ).method_1223(arg5);
        if (arg6 !== SoundShape.field_1855) {
            (var3 as typeof var3 & { method_1214: (arg0: boolean) => void }).method_1214(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1759 * MapConstants.field_912 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_912 : 0;
            (var3 as typeof var3 & { method_1221: (arg0: number, arg1: number) => void }).method_1221(var4, var5);
            if (arg6 === SoundShape.field_1851) {
                const var6: {
                    // 831 obf: bootstrap.bpo.aa._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.aa._krg
                    field_1921: number;
                    // 831 obf: bootstrap.bpo.aa._kri
                    field_1923: number;
                    // 831 obf: bootstrap.bpo.aa._krj
                    field_1922: number;
                    // 831 obf: bootstrap.bpo.aa.level
                    level: number;
                    // 831 obf: bootstrap.bpo.aa.width
                    width: number;
                    // 831 obf: bootstrap.bpo.aa.length
                    length: number;
                    // 831 obf: bootstrap.bpo.aa._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.aa.maxDistance
                    maxDistance: number;
                    // 831 obf: bootstrap.bpo.aa._krk
                    field_1746: boolean;
                    // 831 obf: bootstrap.bpo.aa._krm
                    field_1925: unknown[];
                    // 831 obf: bootstrap.bpo.aa._krn
                    field_1931: boolean;
                } = new (
                    method_4611 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 831 obf: bootstrap.bpo.aa._kqy
                        field_1926: unknown;
                        // 831 obf: bootstrap.bpo.aa._krg
                        field_1921: number;
                        // 831 obf: bootstrap.bpo.aa._kri
                        field_1923: number;
                        // 831 obf: bootstrap.bpo.aa._krj
                        field_1922: number;
                        // 831 obf: bootstrap.bpo.aa.level
                        level: number;
                        // 831 obf: bootstrap.bpo.aa.width
                        width: number;
                        // 831 obf: bootstrap.bpo.aa.length
                        length: number;
                        // 831 obf: bootstrap.bpo.aa._jv
                        field_1759: number;
                        // 831 obf: bootstrap.bpo.aa.maxDistance
                        maxDistance: number;
                        // 831 obf: bootstrap.bpo.aa._krk
                        field_1746: boolean;
                        // 831 obf: bootstrap.bpo.aa._krm
                        field_1925: unknown[];
                        // 831 obf: bootstrap.bpo.aa._krn
                        field_1931: boolean;
                    }) &
                        typeof method_4611
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1218: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 831 obf: bootstrap._kqy
                                    field_1926: { method_1220: () => { type: number } };
                                    // 831 obf: bootstrap._urv
                                    field_1741: unknown;

                                    // 831 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap._kct
                                    method_1299: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 831 obf: bootstrap._jv
                                    field_1759: unknown;
                                    // 831 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 831 obf: bootstrap._kbl
                                    field_1754: number;
                                    // 831 obf: bootstrap._krv
                                    field_1927: Float32Array;
                                    // 831 obf: bootstrap._krw
                                    field_1928: Float32Array;
                                    // 831 obf: bootstrap._krx
                                    field_1929: Float32Array;
                                    // 831 obf: bootstrap._krz
                                    field_1930: Float32Array;
                                    // 831 obf: bootstrap.level
                                    level: unknown;
                                    // 831 obf: bootstrap._urx
                                    field_1742: boolean;
                                    // 831 obf: bootstrap._urz
                                    field_1743: number;
                                    // 831 obf: bootstrap._usa
                                    field_1744: number;

                                    // 831 obf: bootstrap._kci
                                    method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 831 obf: bootstrap._usc
                                    field_1745: unknown;
                                    // 831 obf: bootstrap._krn
                                    field_1931: boolean;

                                    // 831 obf: bootstrap._kch
                                    method_1300: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 831 obf: bootstrap._krm
                                    field_1925: number[];
                                }
                            ) => void,
                            arg1: {
                                // 831 obf: bootstrap.bpo.aa._kqy
                                field_1926: unknown;
                                // 831 obf: bootstrap.bpo.aa._krg
                                field_1921: number;
                                // 831 obf: bootstrap.bpo.aa._kri
                                field_1923: number;
                                // 831 obf: bootstrap.bpo.aa._krj
                                field_1922: number;
                                // 831 obf: bootstrap.bpo.aa.level
                                level: number;
                                // 831 obf: bootstrap.bpo.aa.width
                                width: number;
                                // 831 obf: bootstrap.bpo.aa.length
                                length: number;
                                // 831 obf: bootstrap.bpo.aa._jv
                                field_1759: number;
                                // 831 obf: bootstrap.bpo.aa.maxDistance
                                maxDistance: number;
                                // 831 obf: bootstrap.bpo.aa._krk
                                field_1746: boolean;
                                // 831 obf: bootstrap.bpo.aa._krm
                                field_1925: unknown[];
                                // 831 obf: bootstrap.bpo.aa._krn
                                field_1931: boolean;
                            }
                        ) => void;
                    }
                ).method_1218(method_4613, var6);
            } else if (arg6 === SoundShape.field_1852) {
                const var7: {
                    // 831 obf: bootstrap.bpo.aa._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.aa._krg
                    field_1921: number;
                    // 831 obf: bootstrap.bpo.aa._kri
                    field_1923: number;
                    // 831 obf: bootstrap.bpo.aa._krj
                    field_1922: number;
                    // 831 obf: bootstrap.bpo.aa.level
                    level: number;
                    // 831 obf: bootstrap.bpo.aa.width
                    width: number;
                    // 831 obf: bootstrap.bpo.aa.length
                    length: number;
                    // 831 obf: bootstrap.bpo.aa._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.aa.maxDistance
                    maxDistance: number;
                    // 831 obf: bootstrap.bpo.aa._krk
                    field_1746: boolean;
                    // 831 obf: bootstrap.bpo.aa._krm
                    field_1925: unknown[];
                    // 831 obf: bootstrap.bpo.aa._krn
                    field_1931: boolean;
                } = new (
                    method_4611 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 831 obf: bootstrap.bpo.aa._kqy
                        field_1926: unknown;
                        // 831 obf: bootstrap.bpo.aa._krg
                        field_1921: number;
                        // 831 obf: bootstrap.bpo.aa._kri
                        field_1923: number;
                        // 831 obf: bootstrap.bpo.aa._krj
                        field_1922: number;
                        // 831 obf: bootstrap.bpo.aa.level
                        level: number;
                        // 831 obf: bootstrap.bpo.aa.width
                        width: number;
                        // 831 obf: bootstrap.bpo.aa.length
                        length: number;
                        // 831 obf: bootstrap.bpo.aa._jv
                        field_1759: number;
                        // 831 obf: bootstrap.bpo.aa.maxDistance
                        maxDistance: number;
                        // 831 obf: bootstrap.bpo.aa._krk
                        field_1746: boolean;
                        // 831 obf: bootstrap.bpo.aa._krm
                        field_1925: unknown[];
                        // 831 obf: bootstrap.bpo.aa._krn
                        field_1931: boolean;
                    }) &
                        typeof method_4611
                )(var3, arg8, arg9, arg7);
                var7.field_1931 = false;
                (
                    var3 as typeof var3 & {
                        method_1218: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 831 obf: bootstrap._urv
                                    field_1741: unknown;

                                    // 831 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 831 obf: bootstrap._krg
                                    field_1921: number;
                                    // 831 obf: bootstrap._krj
                                    field_1922: number;
                                    // 831 obf: bootstrap._kri
                                    field_1923: unknown;
                                    // 831 obf: bootstrap._jv
                                    field_1759: number;
                                    // 831 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 831 obf: bootstrap.width
                                    width: number;
                                    // 831 obf: bootstrap.length
                                    length: number;

                                    // 831 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap._kct
                                    method_1299: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 831 obf: bootstrap._kbl
                                    field_1754: number;
                                    // 831 obf: bootstrap._krt
                                    field_1924: Float32Array;
                                    // 831 obf: bootstrap.level
                                    level: unknown;
                                    // 831 obf: bootstrap._urx
                                    field_1742: boolean;
                                    // 831 obf: bootstrap._urz
                                    field_1743: number;
                                    // 831 obf: bootstrap._usa
                                    field_1744: number;

                                    // 831 obf: bootstrap._kci
                                    method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 831 obf: bootstrap._usc
                                    field_1745: unknown;
                                    // 831 obf: bootstrap._krm
                                    field_1925: number[];
                                }
                            ) => void,
                            arg1: {
                                // 831 obf: bootstrap.bpo.aa._kqy
                                field_1926: unknown;
                                // 831 obf: bootstrap.bpo.aa._krg
                                field_1921: number;
                                // 831 obf: bootstrap.bpo.aa._kri
                                field_1923: number;
                                // 831 obf: bootstrap.bpo.aa._krj
                                field_1922: number;
                                // 831 obf: bootstrap.bpo.aa.level
                                level: number;
                                // 831 obf: bootstrap.bpo.aa.width
                                width: number;
                                // 831 obf: bootstrap.bpo.aa.length
                                length: number;
                                // 831 obf: bootstrap.bpo.aa._jv
                                field_1759: number;
                                // 831 obf: bootstrap.bpo.aa.maxDistance
                                maxDistance: number;
                                // 831 obf: bootstrap.bpo.aa._krk
                                field_1746: boolean;
                                // 831 obf: bootstrap.bpo.aa._krm
                                field_1925: unknown[];
                                // 831 obf: bootstrap.bpo.aa._krn
                                field_1931: boolean;
                            }
                        ) => void;
                    }
                ).method_1218(method_4612, var7);
            } else if (arg6 === SoundShape.field_1853) {
                const var8: {
                    // 831 obf: bootstrap.bpo.aa._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.aa._krg
                    field_1921: number;
                    // 831 obf: bootstrap.bpo.aa._kri
                    field_1923: number;
                    // 831 obf: bootstrap.bpo.aa._krj
                    field_1922: number;
                    // 831 obf: bootstrap.bpo.aa.level
                    level: number;
                    // 831 obf: bootstrap.bpo.aa.width
                    width: number;
                    // 831 obf: bootstrap.bpo.aa.length
                    length: number;
                    // 831 obf: bootstrap.bpo.aa._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.aa.maxDistance
                    maxDistance: number;
                    // 831 obf: bootstrap.bpo.aa._krk
                    field_1746: boolean;
                    // 831 obf: bootstrap.bpo.aa._krm
                    field_1925: unknown[];
                    // 831 obf: bootstrap.bpo.aa._krn
                    field_1931: boolean;
                } = new (
                    method_4611 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 831 obf: bootstrap.bpo.aa._kqy
                        field_1926: unknown;
                        // 831 obf: bootstrap.bpo.aa._krg
                        field_1921: number;
                        // 831 obf: bootstrap.bpo.aa._kri
                        field_1923: number;
                        // 831 obf: bootstrap.bpo.aa._krj
                        field_1922: number;
                        // 831 obf: bootstrap.bpo.aa.level
                        level: number;
                        // 831 obf: bootstrap.bpo.aa.width
                        width: number;
                        // 831 obf: bootstrap.bpo.aa.length
                        length: number;
                        // 831 obf: bootstrap.bpo.aa._jv
                        field_1759: number;
                        // 831 obf: bootstrap.bpo.aa.maxDistance
                        maxDistance: number;
                        // 831 obf: bootstrap.bpo.aa._krk
                        field_1746: boolean;
                        // 831 obf: bootstrap.bpo.aa._krm
                        field_1925: unknown[];
                        // 831 obf: bootstrap.bpo.aa._krn
                        field_1931: boolean;
                    }) &
                        typeof method_4611
                )(var3, arg8, arg9, arg7);
                var8.field_1746 = false;
                (
                    var3 as typeof var3 & {
                        method_1218: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 831 obf: bootstrap._kqy
                                    field_1926: { method_1220: () => { type: number } };
                                    // 831 obf: bootstrap._urv
                                    field_1741: unknown;

                                    // 831 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap._kct
                                    method_1299: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 831 obf: bootstrap._jv
                                    field_1759: unknown;
                                    // 831 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 831 obf: bootstrap._kbl
                                    field_1754: number;
                                    // 831 obf: bootstrap._krv
                                    field_1927: Float32Array;
                                    // 831 obf: bootstrap._krw
                                    field_1928: Float32Array;
                                    // 831 obf: bootstrap._krx
                                    field_1929: Float32Array;
                                    // 831 obf: bootstrap._krz
                                    field_1930: Float32Array;
                                    // 831 obf: bootstrap.level
                                    level: unknown;
                                    // 831 obf: bootstrap._urx
                                    field_1742: boolean;
                                    // 831 obf: bootstrap._urz
                                    field_1743: number;
                                    // 831 obf: bootstrap._usa
                                    field_1744: number;

                                    // 831 obf: bootstrap._kci
                                    method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 831 obf: bootstrap._usc
                                    field_1745: unknown;
                                    // 831 obf: bootstrap._krn
                                    field_1931: boolean;

                                    // 831 obf: bootstrap._kch
                                    method_1300: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 831 obf: bootstrap._krm
                                    field_1925: number[];
                                }
                            ) => void,
                            arg1: {
                                // 831 obf: bootstrap.bpo.aa._kqy
                                field_1926: unknown;
                                // 831 obf: bootstrap.bpo.aa._krg
                                field_1921: number;
                                // 831 obf: bootstrap.bpo.aa._kri
                                field_1923: number;
                                // 831 obf: bootstrap.bpo.aa._krj
                                field_1922: number;
                                // 831 obf: bootstrap.bpo.aa.level
                                level: number;
                                // 831 obf: bootstrap.bpo.aa.width
                                width: number;
                                // 831 obf: bootstrap.bpo.aa.length
                                length: number;
                                // 831 obf: bootstrap.bpo.aa._jv
                                field_1759: number;
                                // 831 obf: bootstrap.bpo.aa.maxDistance
                                maxDistance: number;
                                // 831 obf: bootstrap.bpo.aa._krk
                                field_1746: boolean;
                                // 831 obf: bootstrap.bpo.aa._krm
                                field_1925: unknown[];
                                // 831 obf: bootstrap.bpo.aa._krn
                                field_1931: boolean;
                            }
                        ) => void;
                    }
                ).method_1218(method_4613, var8);
            } else if (arg6 === SoundShape.field_1854) {
                const var9: {
                    // 831 obf: bootstrap.bpo.aa._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.aa._krg
                    field_1921: number;
                    // 831 obf: bootstrap.bpo.aa._kri
                    field_1923: number;
                    // 831 obf: bootstrap.bpo.aa._krj
                    field_1922: number;
                    // 831 obf: bootstrap.bpo.aa.level
                    level: number;
                    // 831 obf: bootstrap.bpo.aa.width
                    width: number;
                    // 831 obf: bootstrap.bpo.aa.length
                    length: number;
                    // 831 obf: bootstrap.bpo.aa._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.aa.maxDistance
                    maxDistance: number;
                    // 831 obf: bootstrap.bpo.aa._krk
                    field_1746: boolean;
                    // 831 obf: bootstrap.bpo.aa._krm
                    field_1925: unknown[];
                    // 831 obf: bootstrap.bpo.aa._krn
                    field_1931: boolean;
                } = new (
                    method_4611 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 831 obf: bootstrap.bpo.aa._kqy
                        field_1926: unknown;
                        // 831 obf: bootstrap.bpo.aa._krg
                        field_1921: number;
                        // 831 obf: bootstrap.bpo.aa._kri
                        field_1923: number;
                        // 831 obf: bootstrap.bpo.aa._krj
                        field_1922: number;
                        // 831 obf: bootstrap.bpo.aa.level
                        level: number;
                        // 831 obf: bootstrap.bpo.aa.width
                        width: number;
                        // 831 obf: bootstrap.bpo.aa.length
                        length: number;
                        // 831 obf: bootstrap.bpo.aa._jv
                        field_1759: number;
                        // 831 obf: bootstrap.bpo.aa.maxDistance
                        maxDistance: number;
                        // 831 obf: bootstrap.bpo.aa._krk
                        field_1746: boolean;
                        // 831 obf: bootstrap.bpo.aa._krm
                        field_1925: unknown[];
                        // 831 obf: bootstrap.bpo.aa._krn
                        field_1931: boolean;
                    }) &
                        typeof method_4611
                )(var3, arg8, arg9, arg7);
                var9.field_1931 = false;
                var9.field_1746 = false;
                (
                    var3 as typeof var3 & {
                        method_1218: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 831 obf: bootstrap._urv
                                    field_1741: unknown;

                                    // 831 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 831 obf: bootstrap._krg
                                    field_1921: number;
                                    // 831 obf: bootstrap._krj
                                    field_1922: number;
                                    // 831 obf: bootstrap._kri
                                    field_1923: unknown;
                                    // 831 obf: bootstrap._jv
                                    field_1759: number;
                                    // 831 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 831 obf: bootstrap.width
                                    width: number;
                                    // 831 obf: bootstrap.length
                                    length: number;

                                    // 831 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 831 obf: bootstrap._kct
                                    method_1299: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 831 obf: bootstrap._kbl
                                    field_1754: number;
                                    // 831 obf: bootstrap._krt
                                    field_1924: Float32Array;
                                    // 831 obf: bootstrap.level
                                    level: unknown;
                                    // 831 obf: bootstrap._urx
                                    field_1742: boolean;
                                    // 831 obf: bootstrap._urz
                                    field_1743: number;
                                    // 831 obf: bootstrap._usa
                                    field_1744: number;

                                    // 831 obf: bootstrap._kci
                                    method_1301: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 831 obf: bootstrap._usc
                                    field_1745: unknown;
                                    // 831 obf: bootstrap._krm
                                    field_1925: number[];
                                }
                            ) => void,
                            arg1: {
                                // 831 obf: bootstrap.bpo.aa._kqy
                                field_1926: unknown;
                                // 831 obf: bootstrap.bpo.aa._krg
                                field_1921: number;
                                // 831 obf: bootstrap.bpo.aa._kri
                                field_1923: number;
                                // 831 obf: bootstrap.bpo.aa._krj
                                field_1922: number;
                                // 831 obf: bootstrap.bpo.aa.level
                                level: number;
                                // 831 obf: bootstrap.bpo.aa.width
                                width: number;
                                // 831 obf: bootstrap.bpo.aa.length
                                length: number;
                                // 831 obf: bootstrap.bpo.aa._jv
                                field_1759: number;
                                // 831 obf: bootstrap.bpo.aa.maxDistance
                                maxDistance: number;
                                // 831 obf: bootstrap.bpo.aa._krk
                                field_1746: boolean;
                                // 831 obf: bootstrap.bpo.aa._krm
                                field_1925: unknown[];
                                // 831 obf: bootstrap.bpo.aa._krn
                                field_1931: boolean;
                            }
                        ) => void;
                    }
                ).method_1218(method_4612, var9);
            }
        }
        (var3 as typeof var3 & { method_1213: (arg0: number) => void }).method_1213(arg3 / 255);
        (var3 as typeof var3 & { method_1222: (arg0: number) => void }).method_1222(arg10 / 255);
        (var3 as typeof var3 & { method_1216: (arg0: boolean, arg1: number) => void }).method_1216(
            arg2 > 1 || arg2 < 0,
            arg2 > 0 ? arg2 - 1 : arg2
        );
        (
            var3 as typeof var3 & {
                method_1219: (arg0: {
                    // 831 obf: bootstrap.bpo.e._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.e._kra
                    field_1932: {
                        method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1452: (
                            arg0: unknown,
                            arg1: {
                                field_1919: unknown;
                                method_1235: (arg0: number, arg1: boolean) => void;
                                method_1223: (arg0: {
                                    method_1451: unknown;
                                    method_1452: unknown;
                                    method_1453: unknown;
                                    method_1454: unknown;
                                    method_1455: unknown;
                                    method_1456: unknown;
                                    method_1457: unknown;
                                    method_1458: unknown;
                                    method_1459: unknown;
                                    method_1460: unknown;
                                    method_1461: unknown;
                                    method_1462: unknown;
                                    method_1463: unknown;
                                    method_1464: unknown;
                                    method_21: unknown;
                                    addBuss: unknown;
                                    method_1465: unknown;
                                    method_1466: unknown;
                                    method_1179: unknown;
                                    service: unknown;
                                    method_1467: unknown;
                                    method_1468: unknown;
                                    method_1469: unknown;
                                    method_1470: unknown;
                                    method_1471: unknown;
                                    method_1472: unknown;
                                    method_1473: unknown;
                                    method_1474: unknown;
                                    method_1475: unknown;
                                    method_1476: unknown;
                                    method_1477: unknown;
                                    method_1478: unknown;
                                    method_1479: unknown;
                                    method_1480: unknown;
                                    method_1481: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1220: () => { type: unknown };
                                method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                method_1236: () => unknown;
                                start: () => void;
                                method_1210: () => number;
                                method_1229: () => void;
                                method_1231: () => void;
                                method_1237: () => void;
                                method_1238: () => void;
                                method_1177: () => void;
                                method_1232: () => void;
                                method_1226: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1453: (arg0: unknown) => undefined;
                        method_1454: (arg0: unknown) => undefined;
                        method_1455: (arg0: unknown) => undefined;
                        method_1456: () => void;
                        method_1457: (arg0: boolean) => void;
                        method_1458: () => void;
                        method_1459: () => void;
                        method_1460: () => void;
                        method_1461: () => void;
                        method_1462: () => void;
                        method_1463: () => void;
                        method_1464: () => void;
                        method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1465: (arg0: unknown, arg1: number) => void;
                        method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1179: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 831 obf: bootstrap._kb
                                ready: () => unknown;

                                // 831 obf: bootstrap._kuw
                                method_1278: (arg0: Float32Array) => void;

                                // 831 obf: bootstrap._kuv
                                method_1277: (arg0: Float32Array) => void;

                                // 831 obf: bootstrap._kvg
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1467: (arg0: number, arg1?: boolean) => void;
                        method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
                        method_1469: (arg0?: {
                            method_1220: () => { is3D: unknown; maxDistance: unknown };
                            method_942: () => unknown;
                            field_1919: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1470: (arg0: number) => void;
                        method_1471: (arg0: boolean) => void;
                        method_1472: (arg0: boolean) => undefined;
                        method_1473: (arg0?: number[]) => undefined;
                        method_1474: (arg0: number) => undefined;
                        method_1475: (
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
                        method_1476: (arg0: number, arg1: number) => undefined;
                        method_1477: (arg0: number, arg1?: number) => undefined;
                        method_1478: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1453: (arg0: unknown) => unknown;
                                method_1454: (arg0: unknown) => unknown;
                                method_1455: (arg0: unknown) => unknown;
                                method_1456: () => unknown;
                                method_1457: (arg0: unknown) => unknown;
                                method_1458: () => unknown;
                                method_1459: () => unknown;
                                method_1460: () => unknown;
                                method_1461: () => unknown;
                                method_1462: () => unknown;
                                method_1463: () => unknown;
                                method_1464: () => unknown;
                                method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1465: (arg0: unknown, arg1: unknown) => unknown;
                                method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1179: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1468: (arg0?: unknown) => unknown;
                                method_1469: (arg0?: unknown) => unknown;
                                method_1470: (arg0: unknown) => unknown;
                                method_1471: (arg0: unknown) => unknown;
                                method_1472: (arg0: unknown) => unknown;
                                method_1473: (arg0?: unknown) => unknown;
                                method_1474: (arg0: unknown) => unknown;
                                method_1475: (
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
                                method_1476: (arg0: unknown, arg1: unknown) => unknown;
                                method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1478: (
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
                                method_1479: (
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
                                method_1480: (arg0: unknown) => unknown;
                                method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1479: (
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
                        method_1480: (
                            arg0:
                                | {
                                      method_1223: (arg0: {
                                          method_1451: unknown;
                                          method_1452: unknown;
                                          method_1453: unknown;
                                          method_1454: unknown;
                                          method_1455: unknown;
                                          method_1456: unknown;
                                          method_1457: unknown;
                                          method_1458: unknown;
                                          method_1459: unknown;
                                          method_1460: unknown;
                                          method_1461: unknown;
                                          method_1462: unknown;
                                          method_1463: unknown;
                                          method_1464: unknown;
                                          method_21: unknown;
                                          addBuss: unknown;
                                          method_1465: unknown;
                                          method_1466: unknown;
                                          method_1179: unknown;
                                          service: unknown;
                                          method_1467: unknown;
                                          method_1468: unknown;
                                          method_1469: unknown;
                                          method_1470: unknown;
                                          method_1471: unknown;
                                          method_1472: unknown;
                                          method_1473: unknown;
                                          method_1474: unknown;
                                          method_1475: unknown;
                                          method_1476: unknown;
                                          method_1477: unknown;
                                          method_1478: unknown;
                                          method_1479: unknown;
                                          method_1480: unknown;
                                          method_1481: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1220: () => { type: unknown };
                                      method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                      field_1919: unknown;
                                      method_1236: () => unknown;
                                      start: () => void;
                                      method_1210: () => number;
                                      method_1229: () => void;
                                      method_1231: () => void;
                                      method_1237: () => void;
                                      method_1238: () => void;
                                      method_1177: () => void;
                                      method_1232: () => void;
                                      method_1226: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 831 obf: bootstrap.bpo.e.type
                    type: unknown;
                    // 831 obf: bootstrap.bpo.e._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.e.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1219(
            new (
                method_4628 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 831 obf: bootstrap.bpo.e._kqy
                    field_1926: unknown;
                    // 831 obf: bootstrap.bpo.e._kra
                    field_1932: {
                        method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1452: (
                            arg0: unknown,
                            arg1: {
                                field_1919: unknown;
                                method_1235: (arg0: number, arg1: boolean) => void;
                                method_1223: (arg0: {
                                    method_1451: unknown;
                                    method_1452: unknown;
                                    method_1453: unknown;
                                    method_1454: unknown;
                                    method_1455: unknown;
                                    method_1456: unknown;
                                    method_1457: unknown;
                                    method_1458: unknown;
                                    method_1459: unknown;
                                    method_1460: unknown;
                                    method_1461: unknown;
                                    method_1462: unknown;
                                    method_1463: unknown;
                                    method_1464: unknown;
                                    method_21: unknown;
                                    addBuss: unknown;
                                    method_1465: unknown;
                                    method_1466: unknown;
                                    method_1179: unknown;
                                    service: unknown;
                                    method_1467: unknown;
                                    method_1468: unknown;
                                    method_1469: unknown;
                                    method_1470: unknown;
                                    method_1471: unknown;
                                    method_1472: unknown;
                                    method_1473: unknown;
                                    method_1474: unknown;
                                    method_1475: unknown;
                                    method_1476: unknown;
                                    method_1477: unknown;
                                    method_1478: unknown;
                                    method_1479: unknown;
                                    method_1480: unknown;
                                    method_1481: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1220: () => { type: unknown };
                                method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                method_1236: () => unknown;
                                start: () => void;
                                method_1210: () => number;
                                method_1229: () => void;
                                method_1231: () => void;
                                method_1237: () => void;
                                method_1238: () => void;
                                method_1177: () => void;
                                method_1232: () => void;
                                method_1226: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1453: (arg0: unknown) => undefined;
                        method_1454: (arg0: unknown) => undefined;
                        method_1455: (arg0: unknown) => undefined;
                        method_1456: () => void;
                        method_1457: (arg0: boolean) => void;
                        method_1458: () => void;
                        method_1459: () => void;
                        method_1460: () => void;
                        method_1461: () => void;
                        method_1462: () => void;
                        method_1463: () => void;
                        method_1464: () => void;
                        method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1465: (arg0: unknown, arg1: number) => void;
                        method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1179: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 831 obf: bootstrap._kb
                                ready: () => unknown;

                                // 831 obf: bootstrap._kuw
                                method_1278: (arg0: Float32Array) => void;

                                // 831 obf: bootstrap._kuv
                                method_1277: (arg0: Float32Array) => void;

                                // 831 obf: bootstrap._kvg
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1467: (arg0: number, arg1?: boolean) => void;
                        method_1468: (arg0?: { method_1220: () => { type: unknown }; method_1229: () => void }) => undefined;
                        method_1469: (arg0?: {
                            method_1220: () => { is3D: unknown; maxDistance: unknown };
                            method_942: () => unknown;
                            field_1919: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1470: (arg0: number) => void;
                        method_1471: (arg0: boolean) => void;
                        method_1472: (arg0: boolean) => undefined;
                        method_1473: (arg0?: number[]) => undefined;
                        method_1474: (arg0: number) => undefined;
                        method_1475: (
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
                        method_1476: (arg0: number, arg1: number) => undefined;
                        method_1477: (arg0: number, arg1?: number) => undefined;
                        method_1478: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1451: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1452: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1453: (arg0: unknown) => unknown;
                                method_1454: (arg0: unknown) => unknown;
                                method_1455: (arg0: unknown) => unknown;
                                method_1456: () => unknown;
                                method_1457: (arg0: unknown) => unknown;
                                method_1458: () => unknown;
                                method_1459: () => unknown;
                                method_1460: () => unknown;
                                method_1461: () => unknown;
                                method_1462: () => unknown;
                                method_1463: () => unknown;
                                method_1464: () => unknown;
                                method_21: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1465: (arg0: unknown, arg1: unknown) => unknown;
                                method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1179: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1467: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1468: (arg0?: unknown) => unknown;
                                method_1469: (arg0?: unknown) => unknown;
                                method_1470: (arg0: unknown) => unknown;
                                method_1471: (arg0: unknown) => unknown;
                                method_1472: (arg0: unknown) => unknown;
                                method_1473: (arg0?: unknown) => unknown;
                                method_1474: (arg0: unknown) => unknown;
                                method_1475: (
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
                                method_1476: (arg0: unknown, arg1: unknown) => unknown;
                                method_1477: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1478: (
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
                                method_1479: (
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
                                method_1480: (arg0: unknown) => unknown;
                                method_1481: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1479: (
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
                        method_1480: (
                            arg0:
                                | {
                                      method_1223: (arg0: {
                                          method_1451: unknown;
                                          method_1452: unknown;
                                          method_1453: unknown;
                                          method_1454: unknown;
                                          method_1455: unknown;
                                          method_1456: unknown;
                                          method_1457: unknown;
                                          method_1458: unknown;
                                          method_1459: unknown;
                                          method_1460: unknown;
                                          method_1461: unknown;
                                          method_1462: unknown;
                                          method_1463: unknown;
                                          method_1464: unknown;
                                          method_21: unknown;
                                          addBuss: unknown;
                                          method_1465: unknown;
                                          method_1466: unknown;
                                          method_1179: unknown;
                                          service: unknown;
                                          method_1467: unknown;
                                          method_1468: unknown;
                                          method_1469: unknown;
                                          method_1470: unknown;
                                          method_1471: unknown;
                                          method_1472: unknown;
                                          method_1473: unknown;
                                          method_1474: unknown;
                                          method_1475: unknown;
                                          method_1476: unknown;
                                          method_1477: unknown;
                                          method_1478: unknown;
                                          method_1479: unknown;
                                          method_1480: unknown;
                                          method_1481: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1220: () => { type: unknown };
                                      method_1212: () => { method_1248: unknown } | { method_1211: unknown };
                                      field_1919: unknown;
                                      method_1236: () => unknown;
                                      start: () => void;
                                      method_1210: () => number;
                                      method_1229: () => void;
                                      method_1231: () => void;
                                      method_1237: () => void;
                                      method_1238: () => void;
                                      method_1177: () => void;
                                      method_1232: () => void;
                                      method_1226: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 831 obf: bootstrap.bpo.e.type
                    type: unknown;
                    // 831 obf: bootstrap.bpo.e._jv
                    field_1759: number;
                    // 831 obf: bootstrap.bpo.e.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4628
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 831 obf: bootstrap.bpo._krr
    static method_1479(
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
        if (!field_5436) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1478 as ((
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
            ) => { method_1210: () => number } | undefined) &
                typeof SoundSystem.method_1478
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1235: (arg0: number | undefined, arg1: boolean) => void }).method_1235(arg10, false);
            }
            (method_4614 as ((arg0: typeof var1) => void) & typeof method_4614)(var1);
        }
    }

    // 831 obf: bootstrap.bpo._ksc
    static readonly method_1480: (
        arg0:
            | {
                  // 831 obf: bootstrap._qgi
                  method_1223: (arg0: {
                      method_1451: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1452: (
                          arg0: unknown,
                          arg1: {
                              field_1919: unknown;
                              method_1235: (arg0: unknown, arg1: unknown) => unknown;
                              method_1223: unknown;
                              method_1220: () => unknown;
                              method_1212: () => unknown;
                              method_1236: () => unknown;
                              start: () => unknown;
                              method_1210: () => unknown;
                              method_1229: () => unknown;
                              method_1231: () => unknown;
                              method_1237: () => unknown;
                              method_1238: () => unknown;
                              method_1177: () => unknown;
                              method_1232: () => unknown;
                              method_1226: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1453: (arg0: unknown) => undefined;
                      method_1454: (arg0: unknown) => undefined;
                      method_1455: (arg0: unknown) => undefined;
                      method_1456: () => void;
                      method_1457: (arg0: boolean) => void;
                      method_1458: () => void;
                      method_1459: () => void;
                      method_1460: () => void;
                      method_1461: () => void;
                      method_1462: () => void;
                      method_1463: () => void;
                      method_1464: () => void;
                      method_21: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1465: (arg0: unknown, arg1: number) => void;
                      method_1466: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1179: (arg0?: unknown) => void;
                      service: (
                          arg0: {
                              ready: () => unknown;
                              method_1278: (arg0: unknown) => unknown;
                              method_1277: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1467: (arg0: number, arg1?: boolean) => void;
                      method_1468: (arg0?: SoundInstance) => undefined;
                      method_1469: (arg0?: {
                          method_1220: () => unknown;
                          method_942: () => unknown;
                          field_1919: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1470: (arg0: number) => void;
                      method_1471: (arg0: boolean) => void;
                      method_1472: (arg0: boolean) => undefined;
                      method_1473: (arg0?: number[]) => undefined;
                      method_1474: (arg0: number) => undefined;
                      method_1475: (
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
                      method_1476: (arg0: number, arg1: number) => undefined;
                      method_1477: (arg0: number, arg1?: number) => undefined;
                      method_1478: (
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
                      method_1479: (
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
                      method_1480: (arg0: unknown) => undefined;
                      method_1481: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  }) => void;

                  // 831 obf: bootstrap._qgc
                  method_1220: () => { type: number };

                  // 831 obf: bootstrap._qfs
                  method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };
                  // 831 obf: bootstrap._kpf
                  field_1919: unknown;

                  // 831 obf: bootstrap._qhb
                  method_1236: () => unknown;

                  // 831 obf: bootstrap.start
                  start: () => void;

                  // 831 obf: bootstrap._buu
                  method_1210: () => number;

                  // 831 obf: bootstrap._qgp
                  method_1229: () => void;

                  // 831 obf: bootstrap._qgs
                  method_1231: () => void;

                  // 831 obf: bootstrap._qhd
                  method_1237: () => void;

                  // 831 obf: bootstrap._qhf
                  method_1238: () => void;

                  // 831 obf: bootstrap._bvb
                  method_1177: () => void;

                  // 831 obf: bootstrap._qgu
                  method_1232: () => void;

                  // 831 obf: bootstrap._qgl
                  method_1226: () => unknown;
              }
            | undefined
    ) => void = method_4614;

    // 831 obf: bootstrap.bpo._ksd
    static method_1481(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5436) {
            return;
        }
        let var1:
            | typeof field_5453
            | (
                  | {
                        method_1220: () => { type: number };
                        method_1212: () => { method_1248: () => unknown } | { method_1248: () => number } | { method_1211: () => boolean };
                        field_1919: unknown;
                        method_1236: () => unknown;
                        start: () => void;
                        method_1210: () => number;
                        method_1229: () => void;
                        method_1231: () => void;
                        method_1237: () => void;
                        method_1238: () => void;
                        method_1177: () => void;
                        method_1232: () => void;
                        method_1226: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5452;
        } else {
            var1 = field_5453;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1210();
            const var5 = (
                var3 as { method_1210: () => number; method_1228: (arg0: { method_1247: () => { method_1210: unknown } }) => void } & {
                    method_1226: () => unknown;
                }
            ).method_1226();
            const var6 = SoundManager.method_1334(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as { method_1210: () => number; method_1228: (arg0: { method_1247: () => { method_1210: unknown } }) => void } & {
                        method_1229: (arg0: number) => void;
                    }
                ).method_1229(0.15);
            }
        }
    }

    // 831 obf: bootstrap.bpo._iv
    static mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}
}

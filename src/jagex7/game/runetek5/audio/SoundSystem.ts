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

// 855 obf: bootstrap.bbo.aa

// 855 obf: bootstrap.bbo.aa

// 855 obf: bootstrap.bbo.c

// 855 obf: bootstrap.bbo.c

// 855 obf: bootstrap.bbo.aa
let method_4658: {
    // 855 obf: bootstrap.bbo.aa.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 855 obf: bootstrap.bbo.aa._kpi
        field_1948: unknown;
        // 855 obf: bootstrap.bbo.aa._kpr
        field_1943: number;
        // 855 obf: bootstrap.bbo.aa._kpt
        field_1945: number;
        // 855 obf: bootstrap.bbo.aa._kpu
        field_1944: number;
        // 855 obf: bootstrap.bbo.aa.level
        level: number;
        // 855 obf: bootstrap.bbo.aa.width
        width: number;
        // 855 obf: bootstrap.bbo.aa.length
        length: number;
        // 855 obf: bootstrap.bbo.aa._js
        field_1941: number;
        // 855 obf: bootstrap.bbo.aa.maxDistance
        maxDistance: number;
        // 855 obf: bootstrap.bbo.aa._kpw
        field_1661: boolean;
        // 855 obf: bootstrap.bbo.aa._kpy
        field_1947: unknown[];
        // 855 obf: bootstrap.bbo.aa._kqa
        field_1953: boolean;
    };

    // 855 obf: bootstrap.bbo.aa.<init>
    (
        this: {
            // 855 obf: bootstrap.bbo.aa._kpi
            field_1948: unknown;
            // 855 obf: bootstrap.bbo.aa._kpr
            field_1943: number;
            // 855 obf: bootstrap.bbo.aa._kpt
            field_1945: number;
            // 855 obf: bootstrap.bbo.aa._kpu
            field_1944: number;
            // 855 obf: bootstrap.bbo.aa.level
            level: number;
            // 855 obf: bootstrap.bbo.aa.width
            width: number;
            // 855 obf: bootstrap.bbo.aa.length
            length: number;
            // 855 obf: bootstrap.bbo.aa._js
            field_1941: number;
            // 855 obf: bootstrap.bbo.aa.maxDistance
            maxDistance: number;
            // 855 obf: bootstrap.bbo.aa._kpw
            field_1661: boolean;
            // 855 obf: bootstrap.bbo.aa._kpy
            field_1947: unknown[];
            // 855 obf: bootstrap.bbo.aa._kqa
            field_1953: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 855 mapped synthetic member
    prototype: object;
};
// 855 obf: bootstrap.bbo.g
let method_4659: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._uus
        field_1656: unknown;

        // 855 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 855 obf: bootstrap._kpr
        field_1943: number;
        // 855 obf: bootstrap._kpu
        field_1944: number;
        // 855 obf: bootstrap._kpt
        field_1945: unknown;
        // 855 obf: bootstrap._js
        field_1941: number;
        // 855 obf: bootstrap.maxDistance
        maxDistance: number;
        // 855 obf: bootstrap.width
        width: number;
        // 855 obf: bootstrap.length
        length: number;

        // 855 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 855 obf: bootstrap._kat
        method_1430: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 855 obf: bootstrap._jzk
        field_1669: number;
        // 855 obf: bootstrap._kqg
        field_1946: Float32Array;
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._uuu
        field_1657: boolean;
        // 855 obf: bootstrap._uuv
        field_1658: number;
        // 855 obf: bootstrap._uuw
        field_1659: number;

        // 855 obf: bootstrap._kah
        method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 855 obf: bootstrap._uux
        field_1660: unknown;
        // 855 obf: bootstrap._kpy
        field_1947: number[];
    }
) => void;
// 855 obf: bootstrap.bbo.a
let method_4660: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._kpi
        field_1948: { method_1478: () => { type: number } };
        // 855 obf: bootstrap._uus
        field_1656: unknown;

        // 855 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 855 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 855 obf: bootstrap._kat
        method_1430: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 855 obf: bootstrap._js
        field_1941: unknown;
        // 855 obf: bootstrap.maxDistance
        maxDistance: number;
        // 855 obf: bootstrap._jzk
        field_1669: number;
        // 855 obf: bootstrap._kqh
        field_1949: Float32Array;
        // 855 obf: bootstrap._kqi
        field_1950: Float32Array;
        // 855 obf: bootstrap._kqk
        field_1951: Float32Array;
        // 855 obf: bootstrap._kqm
        field_1952: Float32Array;
        // 855 obf: bootstrap.level
        level: unknown;
        // 855 obf: bootstrap._uuu
        field_1657: boolean;
        // 855 obf: bootstrap._uuv
        field_1658: number;
        // 855 obf: bootstrap._uuw
        field_1659: number;

        // 855 obf: bootstrap._kah
        method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 855 obf: bootstrap._uux
        field_1660: unknown;
        // 855 obf: bootstrap._kqa
        field_1953: boolean;

        // 855 obf: bootstrap._kaf
        method_1431: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 855 obf: bootstrap._kpy
        field_1947: number[];
    }
) => void;
// 855 obf: bootstrap.bbo.Q
let method_4661: (
    arg0:
        | {
              // 855 obf: bootstrap._qii
              method_1480: (arg0: {
                  method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1658: (
                      arg0: unknown,
                      arg1: {
                          field_1942: unknown;
                          method_1487: (arg0: unknown, arg1: unknown) => unknown;
                          method_1480: unknown;
                          method_1478: () => unknown;
                          method_1424: () => unknown;
                          method_1488: () => unknown;
                          start: () => unknown;
                          method_1471: () => unknown;
                          method_1422: () => unknown;
                          method_1485: () => unknown;
                          method_1489: () => unknown;
                          method_1490: () => unknown;
                          method_1407: () => unknown;
                          method_1486: () => unknown;
                          method_1483: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1659: (arg0: unknown) => undefined;
                  method_1660: (arg0: unknown) => undefined;
                  method_1661: (arg0: unknown) => undefined;
                  method_1662: () => void;
                  method_1663: (arg0: boolean) => void;
                  method_1664: () => void;
                  method_1665: () => void;
                  method_1666: () => void;
                  method_1667: () => void;
                  method_1668: () => void;
                  method_1669: () => void;
                  method_1670: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1671: (arg0: unknown, arg1: number) => void;
                  method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1409: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1513: (arg0: unknown) => unknown;
                          method_1512: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1673: (arg0: number, arg1?: boolean) => void;
                  method_1674: (arg0?: SoundInstance) => undefined;
                  method_1675: (arg0?: {
                      method_1478: () => unknown;
                      method_229: () => unknown;
                      field_1942: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1676: (arg0: number) => void;
                  method_1677: (arg0: boolean) => void;
                  method_1678: (arg0: boolean) => undefined;
                  method_1679: (arg0?: number[]) => undefined;
                  method_1680: (arg0: number) => undefined;
                  method_1681: (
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
                  method_1682: (arg0: number, arg1: number) => undefined;
                  method_1683: (arg0: number, arg1?: number) => undefined;
                  method_1684: (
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
                  method_1685: (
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
                  method_1686: (arg0: unknown) => undefined;
                  method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 855 obf: bootstrap._qie
              method_1478: () => { type: number };

              // 855 obf: bootstrap._qhr
              method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };
              // 855 obf: bootstrap._knl
              field_1942: unknown;

              // 855 obf: bootstrap._qja
              method_1488: () => unknown;

              // 855 obf: bootstrap.start
              start: () => void;

              // 855 obf: bootstrap._btu
              method_1471: () => number;

              // 855 obf: bootstrap._qir
              method_1422: () => void;

              // 855 obf: bootstrap._qit
              method_1485: () => void;

              // 855 obf: bootstrap._qjb
              method_1489: () => void;

              // 855 obf: bootstrap._qjc
              method_1490: () => void;

              // 855 obf: bootstrap._bub
              method_1407: () => void;

              // 855 obf: bootstrap._qiv
              method_1486: () => void;

              // 855 obf: bootstrap._qin
              method_1483: () => unknown;
          }
        | undefined
) => void;

// Candidate method: _bg = init
// Candidate method: _knm = startGroup
// Candidate method: _knn = stopGroup
// Candidate method: _koe = setMixBussLevel
// Candidate method: _kpl = preloadSong
// Candidate method: _kpn = stopSong
// Candidate method: _kpp = playJingle
// Candidate method: _kqb = createSound
// Candidate method: _kqe = playSound

// 855 obf: bootstrap.bbo.N
let field_5548 = false;
// 855 obf: bootstrap.bbo.R
let field_5549 = true;
// 855 obf: bootstrap.bbo.C
let field_5550 = false;
// 855 obf: bootstrap.bbo.F
let field_5551 = false;
// 855 obf: bootstrap.bbo.y
let field_5552 = false;
// 855 obf: bootstrap.bbo.n
let field_5553 = false;
// 855 obf: bootstrap.bbo.o
let field_5554 = false;
// 855 obf: bootstrap.bbo.h
let field_5555 = false;
// 855 obf: bootstrap.bbo.ad
let field_5556 = false;
// 855 obf: bootstrap.bbo.ai
let field_5557 = false;
// 855 obf: bootstrap.bbo.z
let field_5558 = false;
// 855 obf: bootstrap.bbo.J
let method_4662: (arg0: unknown) => unknown;
// 855 obf: bootstrap.bbo.L
let method_4663: (arg0: unknown) => unknown;
// 855 obf: bootstrap.bbo.V
const field_5559: unknown[] = [];
// 855 obf: bootstrap.bbo.m
let field_5560 = false;
// 855 obf: bootstrap.bbo.q
let field_5561: { method_1471: () => number } | undefined;
// 855 obf: bootstrap.bbo.T
let field_5562: number;
// 855 obf: bootstrap.bbo.ae
let field_5563: number;
// 855 obf: bootstrap.bbo.B
let field_5564 = 4e3;
// 855 obf: bootstrap.bbo.b
let field_5565 = 2;
// 855 obf: bootstrap.bbo.v
let field_5566 = 7 * MapConstants.field_1418;
// 855 obf: bootstrap.bbo.ag
let field_5567 = 15 * MapConstants.field_1418;
// 855 obf: bootstrap.bbo.Y
let field_5568 = false;
// 855 obf: bootstrap.bbo.O
let field_5569:
    | {
          method_1471: () => number;
          method_1424: () => { method_1493: () => unknown } | { method_1493: () => number };
          start: () => void;
          method_1422: () => void;
      }
    | null
    | undefined = null;
// 855 obf: bootstrap.bbo.D
let field_5570 = false;

// 855 obf: bootstrap.bbo.X
const field_5571 = new Float32Array(3);
// 855 obf: bootstrap.bbo.af
let field_5572 = 32;
// 855 obf: bootstrap.bbo.K
let field_5573 = 0;
// 855 obf: bootstrap.bbo.i
const field_5574: (
    | {
          method_1478: () => { type: number };
          method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };
          field_1942: unknown;
          method_1488: () => unknown;
          start: () => void;
          method_1471: () => number;
          method_1422: () => void;
          method_1485: () => void;
          method_1489: () => void;
          method_1490: () => void;
          method_1407: () => void;
          method_1486: () => void;
          method_1483: () => unknown;
      }
    | undefined
)[] = [];
// 855 obf: bootstrap.bbo.A
const field_5575: { method_1471: () => number; method_1423: (arg0: { method_1492: () => { method_1471: unknown } }) => void }[] = [];
// 855 obf: bootstrap.bbo.e
const field_5576: ({ field_1955: { method_1407: () => void; method_1493: () => number } | undefined; field_1956: boolean } | undefined)[] =
    [];
// 855 obf: bootstrap.bbo.P
let field_5577: Float32Array | undefined = undefined;
// 855 obf: bootstrap.bbo.Z
let field_5578: ClientOptions;
// 855 obf: bootstrap.bbo.I
let field_5579: Float32Array;
// 855 obf: bootstrap.bbo.U
let field_5580:
    | {
          // 855 obf: bootstrap._gxm
          field_1638: unknown;
          // 855 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 855 obf: bootstrap.bbo.u
let field_5581: Float32Array;
// 855 obf: bootstrap.bbo.S
let field_5582: Float32Array;
// 855 obf: bootstrap.bbo.E
let field_5583: LRUCache;
// 855 obf: bootstrap.bbo.s
let field_5584 = -1;
// 855 obf: bootstrap.bbo.G
let field_5585 = true;

// 855 obf: bootstrap.bbo.r
const method_4664 = (): void => {
    SoundManager.addBuss(BussType.field_1933, undefined, 0.5, {
        field_1643: field_5578.field_1922,
        method_1390: field_5578.field_1922.getValue,
        field_1644: 255
    });
    SoundManager.addBuss(BussType.field_1934, undefined, 1, {
        field_1643: field_5578.field_1925,
        method_1390: field_5578.field_1925.getValue,
        field_1644: 255
    });
    SoundManager.addBuss(BussType.field_1935, undefined, 1, {
        field_1643: field_5578.field_1926,
        method_1390: field_5578.field_1926.getValue,
        field_1644: 255
    });
    SoundManager.addBuss(BussType.field_1936, undefined, 0.8, {
        field_1643: field_5578.field_1923,
        method_1390: field_5578.field_1923.getValue,
        field_1644: 255
    });
    SoundManager.addBuss(BussType.field_1937, undefined, 1, {
        field_1643: field_5578.field_1924,
        method_1390: field_5578.field_1924.getValue,
        field_1644: 255
    });
    SoundManager.addBuss(SubBussType.field_1712, BussType.field_1934, 1);
    SoundManager.addBuss(SubBussType.field_1713, BussType.field_1937, 1);
    SoundManager.addBuss(SubBussType.field_1711, BussType.field_1933, 1);
    SoundManager.addBuss(SubBussType.field_1714, BussType.field_1933, 1);
    SoundManager.addBuss(SubBussType.field_1715, BussType.field_1933, 1);
    SoundManager.addBuss(SubBussType.field_1716, BussType.field_1933, 1);
    SoundManager.addBuss(SubBussType.field_1717, BussType.field_1933, 1);
    SoundManager.addBuss(SubBussType.field_1718, BussType.field_1936, 1);
    SoundManager.addBuss(SubBussType.field_1720, SubBussType.field_1718, 1);
    SoundManager.addBuss(SubBussType.field_1719, SubBussType.field_1718, 1);
    (SoundManager.method_1410(SubBussType.field_1712) as { method_1396: (arg0: number) => void }).method_1396(0.75);
    (SoundManager.method_1410(SubBussType.field_1713) as { method_1396: (arg0: number) => void }).method_1396(0.5);
};

// 855 obf: bootstrap.bbo.t
const method_4665 = (
    arg0:
        | {
              // 855 obf: bootstrap._gxm
              field_1638: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_325 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5571) => number[]) & typeof vec3.method_325)(
        arg0!.field_1638 as number[],
        arg1,
        field_5571
    );
    const var1 = arg2 * MapConstants.field_1418;
    if ((vec3.length as ((arg0: typeof field_5571) => number) & typeof vec3.length)(field_5571) > var1) {
        return false;
    }
    return true;
};

// 855 obf: bootstrap.bbo.x
const method_4666 = (arg0: { method_1492: () => { method_1471: () => number } }) => {
    for (let var1 = 0; var1 < field_5575.length; var1++) {
        const var2 = field_5575[var1];
        if (var2.method_1471() === SoundInstanceState.field_1675) {
            var2.method_1423(arg0);
            return var2;
        }
    }
    if (field_5575.length >= field_5572) {
        return undefined;
    }
    const var3 = arg0.method_1492();
    field_5575.push(var3 as { method_1471: () => number; method_1423: (arg0: { method_1492: () => { method_1471: unknown } }) => void });
    return var3;
};

// 855 obf: bootstrap.bbo.M
const method_4667 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1410(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1406: () => number }).method_1406() > 0.01;
    }
    return false;
};

// 855 obf: bootstrap.bbo.H
const method_4668 = (arg0: number, arg1: boolean) => {
    const var1 = field_5583.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5576.length; var2++) {
            if (field_5576[var2]!.field_1955!.method_1493() === arg0 && field_5576[var2]!.field_1956 === arg1) {
                return field_5576[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 855 obf: bootstrap.bbo.j
const method_4670 = (arg0: number) => {
    if (!field_5558) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4671(arg0, false);
};

// 855 obf: bootstrap.bbo.ab
const method_4671 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5585) {
        return undefined;
    }
    let var1 = method_4668(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_419;
        } else {
            var2 = Js5Archive.field_398;
        }
        var1 = SoundManager.method_1500(Js5ResourceProvider, var2, arg0, method_4672, arg1) as
            { field_1955: { method_1407: () => void; method_1493: () => number } | undefined; field_1956: boolean } | undefined;
        var1 = {
            field_1955: var1,
            field_1956: arg1
        };
        (field_5576.push as ((arg0: typeof var1) => number) & typeof field_5576.push)(var1);
    }
    return var1;
};

// 855 obf: bootstrap.bbo.ah
const method_4672 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5576.length; var1++) {
        if (field_5576[var1]!.field_1955 === arg0) {
            field_5576.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5583.put as ((arg0: { field_1955: unknown; field_1956: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5583.put
        )(
            {
                field_1955: arg0,
                field_1956: arg3
            },
            arg1,
            arg2
        );
    }
};

// 855 obf: bootstrap.bbo.d
const method_4673 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5574.length; var1++) {
        if ((field_5574[var1]!.method_1424() as ({ method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean }) & { method_1493: () => number }).method_1493() === arg0 && (field_5574[var1]!.method_1424() as ({ method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean }) & { method_1472: () => boolean }).method_1472() === arg1 && field_5574[var1] !== field_5569) {
            return true;
        }
    }
    return false;
};

// 855 obf: bootstrap.bbo.W
const method_4674 = (arg0: number) => {
    const var1: (
        | { method_1422: (arg0: number) => void; method_1424: () => { method_1493: () => unknown }; method_1484: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5574.length; var2++) {
        const var3 = field_5574[var2]!.method_1478();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5574[var2]);
        }
    }
    return var1;
};

// 855 obf: bootstrap.bbo.aa
method_4658 = function method_4676(
    this: {
        // 855 obf: bootstrap.bbo.aa._kpi
        field_1948: unknown;
        // 855 obf: bootstrap.bbo.aa._kpr
        field_1943: number;
        // 855 obf: bootstrap.bbo.aa._kpt
        field_1945: number;
        // 855 obf: bootstrap.bbo.aa._kpu
        field_1944: number;
        // 855 obf: bootstrap.bbo.aa.level
        level: number;
        // 855 obf: bootstrap.bbo.aa.width
        width: number;
        // 855 obf: bootstrap.bbo.aa.length
        length: number;
        // 855 obf: bootstrap.bbo.aa._js
        field_1941: number;
        // 855 obf: bootstrap.bbo.aa.maxDistance
        maxDistance: number;
        // 855 obf: bootstrap.bbo.aa._kpw
        field_1661: boolean;
        // 855 obf: bootstrap.bbo.aa._kpy
        field_1947: unknown[];
        // 855 obf: bootstrap.bbo.aa._kqa
        field_1953: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1948 = arg0;
    this.field_1943 = arg1[0];
    this.field_1945 = arg1[1];
    this.field_1944 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1938 : 0;
    this.length = arg3 !== undefined ? arg3.field_1940 : 0;
    this.field_1941 = arg3 !== undefined ? arg3.field_1941 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1661 = true;
    this.field_1947 = [];
    this.field_1953 = true;
} as {
    // 855 obf: bootstrap.bbo.aa.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 855 obf: bootstrap.bbo.aa._kpi
        field_1948: unknown;
        // 855 obf: bootstrap.bbo.aa._kpr
        field_1943: number;
        // 855 obf: bootstrap.bbo.aa._kpt
        field_1945: number;
        // 855 obf: bootstrap.bbo.aa._kpu
        field_1944: number;
        // 855 obf: bootstrap.bbo.aa.level
        level: number;
        // 855 obf: bootstrap.bbo.aa.width
        width: number;
        // 855 obf: bootstrap.bbo.aa.length
        length: number;
        // 855 obf: bootstrap.bbo.aa._js
        field_1941: number;
        // 855 obf: bootstrap.bbo.aa.maxDistance
        maxDistance: number;
        // 855 obf: bootstrap.bbo.aa._kpw
        field_1661: boolean;
        // 855 obf: bootstrap.bbo.aa._kpy
        field_1947: unknown[];
        // 855 obf: bootstrap.bbo.aa._kqa
        field_1953: boolean;
    };

    // 855 obf: bootstrap.bbo.aa.<init>
    (
        this: {
            // 855 obf: bootstrap.bbo.aa._kpi
            field_1948: unknown;
            // 855 obf: bootstrap.bbo.aa._kpr
            field_1943: number;
            // 855 obf: bootstrap.bbo.aa._kpt
            field_1945: number;
            // 855 obf: bootstrap.bbo.aa._kpu
            field_1944: number;
            // 855 obf: bootstrap.bbo.aa.level
            level: number;
            // 855 obf: bootstrap.bbo.aa.width
            width: number;
            // 855 obf: bootstrap.bbo.aa.length
            length: number;
            // 855 obf: bootstrap.bbo.aa._js
            field_1941: number;
            // 855 obf: bootstrap.bbo.aa.maxDistance
            maxDistance: number;
            // 855 obf: bootstrap.bbo.aa._kpw
            field_1661: boolean;
            // 855 obf: bootstrap.bbo.aa._kpy
            field_1947: unknown[];
            // 855 obf: bootstrap.bbo.aa._kqa
            field_1953: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 855 mapped synthetic member
    prototype: object;
};

// 855 obf: bootstrap.bbo.c
const method_4675 = function initializeSoundSystemCInstance(
    this: {
        // 855 obf: bootstrap.bbo.c._kpi
        field_1948: unknown;
        // 855 obf: bootstrap.bbo.c._kpk
        field_1954: typeof SoundSystem;
        // 855 obf: bootstrap.bbo.c.type
        type: unknown;
        // 855 obf: bootstrap.bbo.c._js
        field_1941: number;
        // 855 obf: bootstrap.bbo.c.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1948 = arg0;
    this.field_1954 = SoundSystem;
    this.type = arg1;
    this.field_1941 = arg2 !== undefined ? arg2.field_1941 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 855 obf: bootstrap.bbo.c.<init>
    new (
        arg0:
            | {
                  method_1482: (arg0: unknown) => void;
                  method_1480: (arg0: {
                      method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1659: (arg0: unknown) => unknown;
                      method_1660: (arg0: unknown) => unknown;
                      method_1661: (arg0: unknown) => unknown;
                      method_1662: () => unknown;
                      method_1663: (arg0: unknown) => unknown;
                      method_1664: () => unknown;
                      method_1665: () => unknown;
                      method_1666: () => unknown;
                      method_1667: () => unknown;
                      method_1668: () => unknown;
                      method_1669: () => unknown;
                      method_1670: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1671: (arg0: unknown, arg1: unknown) => unknown;
                      method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1409: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1674: (arg0?: unknown) => unknown;
                      method_1675: (arg0?: unknown) => unknown;
                      method_1676: (arg0: unknown) => unknown;
                      method_1677: (arg0: unknown) => unknown;
                      method_1678: (arg0: unknown) => unknown;
                      method_1679: (arg0?: unknown) => unknown;
                      method_1680: (arg0: unknown) => unknown;
                      method_1681: (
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
                      method_1682: (arg0: unknown, arg1: unknown) => unknown;
                      method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1684: (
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
                      method_1685: (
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
                      method_1686: (arg0: unknown) => unknown;
                      method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1473: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1435: (arg0: number, arg1: number) => void;
                  method_1429: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1948: { method_1478: unknown };
                                    field_1656: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1430: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1941: unknown;
                                    maxDistance: number;
                                    field_1669: number;
                                    field_1949: Float32Array;
                                    field_1950: Float32Array;
                                    field_1951: Float32Array;
                                    field_1952: Float32Array;
                                    level: unknown;
                                    field_1657: boolean;
                                    field_1658: number;
                                    field_1659: number;
                                    method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1660: unknown;
                                    field_1953: boolean;
                                    method_1431: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1947: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1656: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1943: number;
                                    field_1944: number;
                                    field_1945: unknown;
                                    field_1941: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1430: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1669: number;
                                    field_1946: Float32Array;
                                    level: unknown;
                                    field_1657: boolean;
                                    field_1658: number;
                                    field_1659: number;
                                    method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1660: unknown;
                                    field_1947: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 855 obf: bootstrap.bbo.aa._kpi
                          field_1948: unknown;
                          // 855 obf: bootstrap.bbo.aa._kpr
                          field_1943: number;
                          // 855 obf: bootstrap.bbo.aa._kpt
                          field_1945: number;
                          // 855 obf: bootstrap.bbo.aa._kpu
                          field_1944: number;
                          // 855 obf: bootstrap.bbo.aa.level
                          level: number;
                          // 855 obf: bootstrap.bbo.aa.width
                          width: number;
                          // 855 obf: bootstrap.bbo.aa.length
                          length: number;
                          // 855 obf: bootstrap.bbo.aa._js
                          field_1941: number;
                          // 855 obf: bootstrap.bbo.aa.maxDistance
                          maxDistance: number;
                          // 855 obf: bootstrap.bbo.aa._kpw
                          field_1661: boolean;
                          // 855 obf: bootstrap.bbo.aa._kpy
                          field_1947: unknown[];
                          // 855 obf: bootstrap.bbo.aa._kqa
                          field_1953: boolean;
                      }
                  ) => void;
                  method_1418: (arg0: number) => void;
                  method_1479: (arg0: number) => void;
                  method_1475: (arg0: boolean, arg1: number) => void;
                  method_1477: (arg0: {
                      // 855 obf: bootstrap.bbo.c._kpi
                      field_1948: unknown;
                      // 855 obf: bootstrap.bbo.c._kpk
                      field_1954: {
                          method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1658: (
                              arg0: unknown,
                              arg1: {
                                  field_1942: unknown;
                                  method_1487: (arg0: number, arg1: boolean) => void;
                                  method_1480: (arg0: {
                                      method_1657: unknown;
                                      method_1658: unknown;
                                      method_1659: unknown;
                                      method_1660: unknown;
                                      method_1661: unknown;
                                      method_1662: unknown;
                                      method_1663: unknown;
                                      method_1664: unknown;
                                      method_1665: unknown;
                                      method_1666: unknown;
                                      method_1667: unknown;
                                      method_1668: unknown;
                                      method_1669: unknown;
                                      method_1670: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1671: unknown;
                                      method_1672: unknown;
                                      method_1409: unknown;
                                      service: unknown;
                                      method_1673: unknown;
                                      method_1674: unknown;
                                      method_1675: unknown;
                                      method_1676: unknown;
                                      method_1677: unknown;
                                      method_1678: unknown;
                                      method_1679: unknown;
                                      method_1680: unknown;
                                      method_1681: unknown;
                                      method_1682: unknown;
                                      method_1683: unknown;
                                      method_1684: unknown;
                                      method_1685: unknown;
                                      method_1686: unknown;
                                      method_1687: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1478: () => { type: unknown };
                                  method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                  method_1488: () => unknown;
                                  start: () => void;
                                  method_1471: () => number;
                                  method_1422: () => void;
                                  method_1485: () => void;
                                  method_1489: () => void;
                                  method_1490: () => void;
                                  method_1407: () => void;
                                  method_1486: () => void;
                                  method_1483: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1659: (arg0: unknown) => undefined;
                          method_1660: (arg0: unknown) => undefined;
                          method_1661: (arg0: unknown) => undefined;
                          method_1662: () => void;
                          method_1663: (arg0: boolean) => void;
                          method_1664: () => void;
                          method_1665: () => void;
                          method_1666: () => void;
                          method_1667: () => void;
                          method_1668: () => void;
                          method_1669: () => void;
                          method_1670: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1671: (arg0: unknown, arg1: number) => void;
                          method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1409: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 855 obf: bootstrap._jw
                                  ready: () => unknown;

                                  // 855 obf: bootstrap._ktt
                                  method_1513: (arg0: Float32Array) => void;

                                  // 855 obf: bootstrap._kts
                                  method_1512: (arg0: Float32Array) => void;

                                  // 855 obf: bootstrap._kuc
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1673: (arg0: number, arg1?: boolean) => void;
                          method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
                          method_1675: (arg0?: {
                              method_1478: () => { is3D: unknown; maxDistance: unknown };
                              method_229: () => unknown;
                              field_1942: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1676: (arg0: number) => void;
                          method_1677: (arg0: boolean) => void;
                          method_1678: (arg0: boolean) => undefined;
                          method_1679: (arg0?: number[]) => undefined;
                          method_1680: (arg0: number) => undefined;
                          method_1681: (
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
                          method_1682: (arg0: number, arg1: number) => undefined;
                          method_1683: (arg0: number, arg1?: number) => undefined;
                          method_1684: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1659: (arg0: unknown) => unknown;
                                  method_1660: (arg0: unknown) => unknown;
                                  method_1661: (arg0: unknown) => unknown;
                                  method_1662: () => unknown;
                                  method_1663: (arg0: unknown) => unknown;
                                  method_1664: () => unknown;
                                  method_1665: () => unknown;
                                  method_1666: () => unknown;
                                  method_1667: () => unknown;
                                  method_1668: () => unknown;
                                  method_1669: () => unknown;
                                  method_1670: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1671: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1409: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1674: (arg0?: unknown) => unknown;
                                  method_1675: (arg0?: unknown) => unknown;
                                  method_1676: (arg0: unknown) => unknown;
                                  method_1677: (arg0: unknown) => unknown;
                                  method_1678: (arg0: unknown) => unknown;
                                  method_1679: (arg0?: unknown) => unknown;
                                  method_1680: (arg0: unknown) => unknown;
                                  method_1681: (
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
                                  method_1682: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1684: (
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
                                  method_1685: (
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
                                  method_1686: (arg0: unknown) => unknown;
                                  method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1685: (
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
                          method_1686: (
                              arg0:
                                  | {
                                        method_1480: (arg0: {
                                            method_1657: unknown;
                                            method_1658: unknown;
                                            method_1659: unknown;
                                            method_1660: unknown;
                                            method_1661: unknown;
                                            method_1662: unknown;
                                            method_1663: unknown;
                                            method_1664: unknown;
                                            method_1665: unknown;
                                            method_1666: unknown;
                                            method_1667: unknown;
                                            method_1668: unknown;
                                            method_1669: unknown;
                                            method_1670: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1671: unknown;
                                            method_1672: unknown;
                                            method_1409: unknown;
                                            service: unknown;
                                            method_1673: unknown;
                                            method_1674: unknown;
                                            method_1675: unknown;
                                            method_1676: unknown;
                                            method_1677: unknown;
                                            method_1678: unknown;
                                            method_1679: unknown;
                                            method_1680: unknown;
                                            method_1681: unknown;
                                            method_1682: unknown;
                                            method_1683: unknown;
                                            method_1684: unknown;
                                            method_1685: unknown;
                                            method_1686: unknown;
                                            method_1687: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1478: () => { type: unknown };
                                        method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                        field_1942: unknown;
                                        method_1488: () => unknown;
                                        start: () => void;
                                        method_1471: () => number;
                                        method_1422: () => void;
                                        method_1485: () => void;
                                        method_1489: () => void;
                                        method_1490: () => void;
                                        method_1407: () => void;
                                        method_1486: () => void;
                                        method_1483: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 855 obf: bootstrap.bbo.c.type
                      type: unknown;
                      // 855 obf: bootstrap.bbo.c._js
                      field_1941: number;
                      // 855 obf: bootstrap.bbo.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 855 obf: bootstrap.bbo.c._kpi
        field_1948: unknown;
        // 855 obf: bootstrap.bbo.c._kpk
        field_1954: {
            method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1658: (
                arg0: unknown,
                arg1: {
                    field_1942: unknown;
                    method_1487: (arg0: number, arg1: boolean) => void;
                    method_1480: (arg0: {
                        method_1657: unknown;
                        method_1658: unknown;
                        method_1659: unknown;
                        method_1660: unknown;
                        method_1661: unknown;
                        method_1662: unknown;
                        method_1663: unknown;
                        method_1664: unknown;
                        method_1665: unknown;
                        method_1666: unknown;
                        method_1667: unknown;
                        method_1668: unknown;
                        method_1669: unknown;
                        method_1670: unknown;
                        method_1: unknown;
                        addBuss: unknown;
                        method_1671: unknown;
                        method_1672: unknown;
                        method_1409: unknown;
                        service: unknown;
                        method_1673: unknown;
                        method_1674: unknown;
                        method_1675: unknown;
                        method_1676: unknown;
                        method_1677: unknown;
                        method_1678: unknown;
                        method_1679: unknown;
                        method_1680: unknown;
                        method_1681: unknown;
                        method_1682: unknown;
                        method_1683: unknown;
                        method_1684: unknown;
                        method_1685: unknown;
                        method_1686: unknown;
                        method_1687: unknown;
                        mainDraw: unknown;
                    }) => void;
                    method_1478: () => { type: unknown };
                    method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                    method_1488: () => unknown;
                    start: () => void;
                    method_1471: () => number;
                    method_1422: () => void;
                    method_1485: () => void;
                    method_1489: () => void;
                    method_1490: () => void;
                    method_1407: () => void;
                    method_1486: () => void;
                    method_1483: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1659: (arg0: unknown) => undefined;
            method_1660: (arg0: unknown) => undefined;
            method_1661: (arg0: unknown) => undefined;
            method_1662: () => void;
            method_1663: (arg0: boolean) => void;
            method_1664: () => void;
            method_1665: () => void;
            method_1666: () => void;
            method_1667: () => void;
            method_1668: () => void;
            method_1669: () => void;
            method_1670: () => void;
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1671: (arg0: unknown, arg1: number) => void;
            method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1409: (arg0?: unknown) => void;
            service: (
                arg0: {
                    // 855 obf: bootstrap._jw
                    ready: () => unknown;

                    // 855 obf: bootstrap._ktt
                    method_1513: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._kts
                    method_1512: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._kuc
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1673: (arg0: number, arg1?: boolean) => void;
            method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
            method_1675: (arg0?: {
                method_1478: () => { is3D: unknown; maxDistance: unknown };
                method_229: () => unknown;
                field_1942: unknown;
                start: () => void;
            }) => undefined;
            method_1676: (arg0: number) => void;
            method_1677: (arg0: boolean) => void;
            method_1678: (arg0: boolean) => undefined;
            method_1679: (arg0?: number[]) => undefined;
            method_1680: (arg0: number) => undefined;
            method_1681: (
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
            method_1682: (arg0: number, arg1: number) => undefined;
            method_1683: (arg0: number, arg1?: number) => undefined;
            method_1684: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1659: (arg0: unknown) => unknown;
                    method_1660: (arg0: unknown) => unknown;
                    method_1661: (arg0: unknown) => unknown;
                    method_1662: () => unknown;
                    method_1663: (arg0: unknown) => unknown;
                    method_1664: () => unknown;
                    method_1665: () => unknown;
                    method_1666: () => unknown;
                    method_1667: () => unknown;
                    method_1668: () => unknown;
                    method_1669: () => unknown;
                    method_1670: () => unknown;
                    method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1671: (arg0: unknown, arg1: unknown) => unknown;
                    method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1409: (arg0?: unknown) => unknown;
                    service: (arg0: unknown, arg1: unknown) => unknown;
                    method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1674: (arg0?: unknown) => unknown;
                    method_1675: (arg0?: unknown) => unknown;
                    method_1676: (arg0: unknown) => unknown;
                    method_1677: (arg0: unknown) => unknown;
                    method_1678: (arg0: unknown) => unknown;
                    method_1679: (arg0?: unknown) => unknown;
                    method_1680: (arg0: unknown) => unknown;
                    method_1681: (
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
                    method_1682: (arg0: unknown, arg1: unknown) => unknown;
                    method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1684: (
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
                    method_1685: (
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
                    method_1686: (arg0: unknown) => unknown;
                    method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1685: (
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
            method_1686: (
                arg0:
                    | {
                          method_1480: (arg0: {
                              method_1657: unknown;
                              method_1658: unknown;
                              method_1659: unknown;
                              method_1660: unknown;
                              method_1661: unknown;
                              method_1662: unknown;
                              method_1663: unknown;
                              method_1664: unknown;
                              method_1665: unknown;
                              method_1666: unknown;
                              method_1667: unknown;
                              method_1668: unknown;
                              method_1669: unknown;
                              method_1670: unknown;
                              method_1: unknown;
                              addBuss: unknown;
                              method_1671: unknown;
                              method_1672: unknown;
                              method_1409: unknown;
                              service: unknown;
                              method_1673: unknown;
                              method_1674: unknown;
                              method_1675: unknown;
                              method_1676: unknown;
                              method_1677: unknown;
                              method_1678: unknown;
                              method_1679: unknown;
                              method_1680: unknown;
                              method_1681: unknown;
                              method_1682: unknown;
                              method_1683: unknown;
                              method_1684: unknown;
                              method_1685: unknown;
                              method_1686: unknown;
                              method_1687: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1478: () => { type: unknown };
                          method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                          field_1942: unknown;
                          method_1488: () => unknown;
                          start: () => void;
                          method_1471: () => number;
                          method_1422: () => void;
                          method_1485: () => void;
                          method_1489: () => void;
                          method_1490: () => void;
                          method_1407: () => void;
                          method_1486: () => void;
                          method_1483: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1687: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        };
        // 855 obf: bootstrap.bbo.c.type
        type: unknown;
        // 855 obf: bootstrap.bbo.c._js
        field_1941: number;
        // 855 obf: bootstrap.bbo.c.maxDistance
        maxDistance: number;
    };

    // 855 obf: bootstrap.bbo.c.<init>
    (
        this: {
            // 855 obf: bootstrap.bbo.c._kpi
            field_1948: unknown;
            // 855 obf: bootstrap.bbo.c._kpk
            field_1954: {
                method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1658: (
                    arg0: unknown,
                    arg1: {
                        field_1942: unknown;
                        method_1487: (arg0: number, arg1: boolean) => void;
                        method_1480: (arg0: {
                            method_1657: unknown;
                            method_1658: unknown;
                            method_1659: unknown;
                            method_1660: unknown;
                            method_1661: unknown;
                            method_1662: unknown;
                            method_1663: unknown;
                            method_1664: unknown;
                            method_1665: unknown;
                            method_1666: unknown;
                            method_1667: unknown;
                            method_1668: unknown;
                            method_1669: unknown;
                            method_1670: unknown;
                            method_1: unknown;
                            addBuss: unknown;
                            method_1671: unknown;
                            method_1672: unknown;
                            method_1409: unknown;
                            service: unknown;
                            method_1673: unknown;
                            method_1674: unknown;
                            method_1675: unknown;
                            method_1676: unknown;
                            method_1677: unknown;
                            method_1678: unknown;
                            method_1679: unknown;
                            method_1680: unknown;
                            method_1681: unknown;
                            method_1682: unknown;
                            method_1683: unknown;
                            method_1684: unknown;
                            method_1685: unknown;
                            method_1686: unknown;
                            method_1687: unknown;
                            mainDraw: unknown;
                        }) => void;
                        method_1478: () => { type: unknown };
                        method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                        method_1488: () => unknown;
                        start: () => void;
                        method_1471: () => number;
                        method_1422: () => void;
                        method_1485: () => void;
                        method_1489: () => void;
                        method_1490: () => void;
                        method_1407: () => void;
                        method_1486: () => void;
                        method_1483: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1659: (arg0: unknown) => undefined;
                method_1660: (arg0: unknown) => undefined;
                method_1661: (arg0: unknown) => undefined;
                method_1662: () => void;
                method_1663: (arg0: boolean) => void;
                method_1664: () => void;
                method_1665: () => void;
                method_1666: () => void;
                method_1667: () => void;
                method_1668: () => void;
                method_1669: () => void;
                method_1670: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1671: (arg0: unknown, arg1: number) => void;
                method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1409: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        // 855 obf: bootstrap._jw
                        ready: () => unknown;

                        // 855 obf: bootstrap._ktt
                        method_1513: (arg0: Float32Array) => void;

                        // 855 obf: bootstrap._kts
                        method_1512: (arg0: Float32Array) => void;

                        // 855 obf: bootstrap._kuc
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1673: (arg0: number, arg1?: boolean) => void;
                method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
                method_1675: (arg0?: {
                    method_1478: () => { is3D: unknown; maxDistance: unknown };
                    method_229: () => unknown;
                    field_1942: unknown;
                    start: () => void;
                }) => undefined;
                method_1676: (arg0: number) => void;
                method_1677: (arg0: boolean) => void;
                method_1678: (arg0: boolean) => undefined;
                method_1679: (arg0?: number[]) => undefined;
                method_1680: (arg0: number) => undefined;
                method_1681: (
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
                method_1682: (arg0: number, arg1: number) => undefined;
                method_1683: (arg0: number, arg1?: number) => undefined;
                method_1684: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1659: (arg0: unknown) => unknown;
                        method_1660: (arg0: unknown) => unknown;
                        method_1661: (arg0: unknown) => unknown;
                        method_1662: () => unknown;
                        method_1663: (arg0: unknown) => unknown;
                        method_1664: () => unknown;
                        method_1665: () => unknown;
                        method_1666: () => unknown;
                        method_1667: () => unknown;
                        method_1668: () => unknown;
                        method_1669: () => unknown;
                        method_1670: () => unknown;
                        method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1671: (arg0: unknown, arg1: unknown) => unknown;
                        method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1409: (arg0?: unknown) => unknown;
                        service: (arg0: unknown, arg1: unknown) => unknown;
                        method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1674: (arg0?: unknown) => unknown;
                        method_1675: (arg0?: unknown) => unknown;
                        method_1676: (arg0: unknown) => unknown;
                        method_1677: (arg0: unknown) => unknown;
                        method_1678: (arg0: unknown) => unknown;
                        method_1679: (arg0?: unknown) => unknown;
                        method_1680: (arg0: unknown) => unknown;
                        method_1681: (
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
                        method_1682: (arg0: unknown, arg1: unknown) => unknown;
                        method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1684: (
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
                        method_1685: (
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
                        method_1686: (arg0: unknown) => unknown;
                        method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1685: (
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
                method_1686: (
                    arg0:
                        | {
                              method_1480: (arg0: {
                                  method_1657: unknown;
                                  method_1658: unknown;
                                  method_1659: unknown;
                                  method_1660: unknown;
                                  method_1661: unknown;
                                  method_1662: unknown;
                                  method_1663: unknown;
                                  method_1664: unknown;
                                  method_1665: unknown;
                                  method_1666: unknown;
                                  method_1667: unknown;
                                  method_1668: unknown;
                                  method_1669: unknown;
                                  method_1670: unknown;
                                  method_1: unknown;
                                  addBuss: unknown;
                                  method_1671: unknown;
                                  method_1672: unknown;
                                  method_1409: unknown;
                                  service: unknown;
                                  method_1673: unknown;
                                  method_1674: unknown;
                                  method_1675: unknown;
                                  method_1676: unknown;
                                  method_1677: unknown;
                                  method_1678: unknown;
                                  method_1679: unknown;
                                  method_1680: unknown;
                                  method_1681: unknown;
                                  method_1682: unknown;
                                  method_1683: unknown;
                                  method_1684: unknown;
                                  method_1685: unknown;
                                  method_1686: unknown;
                                  method_1687: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1478: () => { type: unknown };
                              method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                              field_1942: unknown;
                              method_1488: () => unknown;
                              start: () => void;
                              method_1471: () => number;
                              method_1422: () => void;
                              method_1485: () => void;
                              method_1489: () => void;
                              method_1490: () => void;
                              method_1407: () => void;
                              method_1486: () => void;
                              method_1483: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            };
            // 855 obf: bootstrap.bbo.c.type
            type: unknown;
            // 855 obf: bootstrap.bbo.c._js
            field_1941: number;
            // 855 obf: bootstrap.bbo.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1482: (arg0: unknown) => void;
                  method_1480: (arg0: {
                      method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1659: (arg0: unknown) => unknown;
                      method_1660: (arg0: unknown) => unknown;
                      method_1661: (arg0: unknown) => unknown;
                      method_1662: () => unknown;
                      method_1663: (arg0: unknown) => unknown;
                      method_1664: () => unknown;
                      method_1665: () => unknown;
                      method_1666: () => unknown;
                      method_1667: () => unknown;
                      method_1668: () => unknown;
                      method_1669: () => unknown;
                      method_1670: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1671: (arg0: unknown, arg1: unknown) => unknown;
                      method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1409: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1674: (arg0?: unknown) => unknown;
                      method_1675: (arg0?: unknown) => unknown;
                      method_1676: (arg0: unknown) => unknown;
                      method_1677: (arg0: unknown) => unknown;
                      method_1678: (arg0: unknown) => unknown;
                      method_1679: (arg0?: unknown) => unknown;
                      method_1680: (arg0: unknown) => unknown;
                      method_1681: (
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
                      method_1682: (arg0: unknown, arg1: unknown) => unknown;
                      method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1684: (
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
                      method_1685: (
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
                      method_1686: (arg0: unknown) => unknown;
                      method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1473: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1435: (arg0: number, arg1: number) => void;
                  method_1429: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1948: { method_1478: unknown };
                                    field_1656: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1430: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1941: unknown;
                                    maxDistance: number;
                                    field_1669: number;
                                    field_1949: Float32Array;
                                    field_1950: Float32Array;
                                    field_1951: Float32Array;
                                    field_1952: Float32Array;
                                    level: unknown;
                                    field_1657: boolean;
                                    field_1658: number;
                                    field_1659: number;
                                    method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1660: unknown;
                                    field_1953: boolean;
                                    method_1431: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1947: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1656: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1943: number;
                                    field_1944: number;
                                    field_1945: unknown;
                                    field_1941: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1430: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1669: number;
                                    field_1946: Float32Array;
                                    level: unknown;
                                    field_1657: boolean;
                                    field_1658: number;
                                    field_1659: number;
                                    method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1660: unknown;
                                    field_1947: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 855 obf: bootstrap.bbo.aa._kpi
                          field_1948: unknown;
                          // 855 obf: bootstrap.bbo.aa._kpr
                          field_1943: number;
                          // 855 obf: bootstrap.bbo.aa._kpt
                          field_1945: number;
                          // 855 obf: bootstrap.bbo.aa._kpu
                          field_1944: number;
                          // 855 obf: bootstrap.bbo.aa.level
                          level: number;
                          // 855 obf: bootstrap.bbo.aa.width
                          width: number;
                          // 855 obf: bootstrap.bbo.aa.length
                          length: number;
                          // 855 obf: bootstrap.bbo.aa._js
                          field_1941: number;
                          // 855 obf: bootstrap.bbo.aa.maxDistance
                          maxDistance: number;
                          // 855 obf: bootstrap.bbo.aa._kpw
                          field_1661: boolean;
                          // 855 obf: bootstrap.bbo.aa._kpy
                          field_1947: unknown[];
                          // 855 obf: bootstrap.bbo.aa._kqa
                          field_1953: boolean;
                      }
                  ) => void;
                  method_1418: (arg0: number) => void;
                  method_1479: (arg0: number) => void;
                  method_1475: (arg0: boolean, arg1: number) => void;
                  method_1477: (arg0: {
                      // 855 obf: bootstrap.bbo.c._kpi
                      field_1948: unknown;
                      // 855 obf: bootstrap.bbo.c._kpk
                      field_1954: {
                          method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1658: (
                              arg0: unknown,
                              arg1: {
                                  field_1942: unknown;
                                  method_1487: (arg0: number, arg1: boolean) => void;
                                  method_1480: (arg0: {
                                      method_1657: unknown;
                                      method_1658: unknown;
                                      method_1659: unknown;
                                      method_1660: unknown;
                                      method_1661: unknown;
                                      method_1662: unknown;
                                      method_1663: unknown;
                                      method_1664: unknown;
                                      method_1665: unknown;
                                      method_1666: unknown;
                                      method_1667: unknown;
                                      method_1668: unknown;
                                      method_1669: unknown;
                                      method_1670: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1671: unknown;
                                      method_1672: unknown;
                                      method_1409: unknown;
                                      service: unknown;
                                      method_1673: unknown;
                                      method_1674: unknown;
                                      method_1675: unknown;
                                      method_1676: unknown;
                                      method_1677: unknown;
                                      method_1678: unknown;
                                      method_1679: unknown;
                                      method_1680: unknown;
                                      method_1681: unknown;
                                      method_1682: unknown;
                                      method_1683: unknown;
                                      method_1684: unknown;
                                      method_1685: unknown;
                                      method_1686: unknown;
                                      method_1687: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1478: () => { type: unknown };
                                  method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                  method_1488: () => unknown;
                                  start: () => void;
                                  method_1471: () => number;
                                  method_1422: () => void;
                                  method_1485: () => void;
                                  method_1489: () => void;
                                  method_1490: () => void;
                                  method_1407: () => void;
                                  method_1486: () => void;
                                  method_1483: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1659: (arg0: unknown) => undefined;
                          method_1660: (arg0: unknown) => undefined;
                          method_1661: (arg0: unknown) => undefined;
                          method_1662: () => void;
                          method_1663: (arg0: boolean) => void;
                          method_1664: () => void;
                          method_1665: () => void;
                          method_1666: () => void;
                          method_1667: () => void;
                          method_1668: () => void;
                          method_1669: () => void;
                          method_1670: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1671: (arg0: unknown, arg1: number) => void;
                          method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1409: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 855 obf: bootstrap._jw
                                  ready: () => unknown;

                                  // 855 obf: bootstrap._ktt
                                  method_1513: (arg0: Float32Array) => void;

                                  // 855 obf: bootstrap._kts
                                  method_1512: (arg0: Float32Array) => void;

                                  // 855 obf: bootstrap._kuc
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1673: (arg0: number, arg1?: boolean) => void;
                          method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
                          method_1675: (arg0?: {
                              method_1478: () => { is3D: unknown; maxDistance: unknown };
                              method_229: () => unknown;
                              field_1942: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1676: (arg0: number) => void;
                          method_1677: (arg0: boolean) => void;
                          method_1678: (arg0: boolean) => undefined;
                          method_1679: (arg0?: number[]) => undefined;
                          method_1680: (arg0: number) => undefined;
                          method_1681: (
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
                          method_1682: (arg0: number, arg1: number) => undefined;
                          method_1683: (arg0: number, arg1?: number) => undefined;
                          method_1684: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1659: (arg0: unknown) => unknown;
                                  method_1660: (arg0: unknown) => unknown;
                                  method_1661: (arg0: unknown) => unknown;
                                  method_1662: () => unknown;
                                  method_1663: (arg0: unknown) => unknown;
                                  method_1664: () => unknown;
                                  method_1665: () => unknown;
                                  method_1666: () => unknown;
                                  method_1667: () => unknown;
                                  method_1668: () => unknown;
                                  method_1669: () => unknown;
                                  method_1670: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1671: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1409: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1674: (arg0?: unknown) => unknown;
                                  method_1675: (arg0?: unknown) => unknown;
                                  method_1676: (arg0: unknown) => unknown;
                                  method_1677: (arg0: unknown) => unknown;
                                  method_1678: (arg0: unknown) => unknown;
                                  method_1679: (arg0?: unknown) => unknown;
                                  method_1680: (arg0: unknown) => unknown;
                                  method_1681: (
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
                                  method_1682: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1684: (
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
                                  method_1685: (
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
                                  method_1686: (arg0: unknown) => unknown;
                                  method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1685: (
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
                          method_1686: (
                              arg0:
                                  | {
                                        method_1480: (arg0: {
                                            method_1657: unknown;
                                            method_1658: unknown;
                                            method_1659: unknown;
                                            method_1660: unknown;
                                            method_1661: unknown;
                                            method_1662: unknown;
                                            method_1663: unknown;
                                            method_1664: unknown;
                                            method_1665: unknown;
                                            method_1666: unknown;
                                            method_1667: unknown;
                                            method_1668: unknown;
                                            method_1669: unknown;
                                            method_1670: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1671: unknown;
                                            method_1672: unknown;
                                            method_1409: unknown;
                                            service: unknown;
                                            method_1673: unknown;
                                            method_1674: unknown;
                                            method_1675: unknown;
                                            method_1676: unknown;
                                            method_1677: unknown;
                                            method_1678: unknown;
                                            method_1679: unknown;
                                            method_1680: unknown;
                                            method_1681: unknown;
                                            method_1682: unknown;
                                            method_1683: unknown;
                                            method_1684: unknown;
                                            method_1685: unknown;
                                            method_1686: unknown;
                                            method_1687: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1478: () => { type: unknown };
                                        method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                        field_1942: unknown;
                                        method_1488: () => unknown;
                                        start: () => void;
                                        method_1471: () => number;
                                        method_1422: () => void;
                                        method_1485: () => void;
                                        method_1489: () => void;
                                        method_1490: () => void;
                                        method_1407: () => void;
                                        method_1486: () => void;
                                        method_1483: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 855 obf: bootstrap.bbo.c.type
                      type: unknown;
                      // 855 obf: bootstrap.bbo.c._js
                      field_1941: number;
                      // 855 obf: bootstrap.bbo.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 855 mapped synthetic member
    prototype: object;
};

// 855 obf: bootstrap.bbo.g
method_4659 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1656 === undefined || arg2.setPosition === undefined || arg2.field_1943 === undefined || arg2.field_1944 === undefined || arg2.field_1945 === undefined || arg2.field_1941 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1430 === undefined || arg2.field_1669 === undefined) {
    }
    arg2.setPosition(arg2.field_1656, arg0);
    arg2.setVelocity(arg2.field_1656, arg1);
    const var1 = arg2.field_1943;
    const var2 = arg2.field_1944;
    const var3 = arg2.width * MapConstants.field_1418;
    const var4 = arg2.length * MapConstants.field_1418;
    const var5 = arg2.field_1941 * MapConstants.field_1418;
    const var6 = arg2.maxDistance * MapConstants.field_1418;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1946 === undefined) {
        arg2.field_1946 = vec3.create();
    }
    vec3.set(field_5580!.field_1638 as unknown[], arg2.field_1946);
    if (field_5580!.level === arg2.level) {
        if (arg2.field_1946[0] > var1 - var7 / 2 && arg2.field_1946[0] < var1 + var7 / 2) {
            if (arg2.field_1946[2] > var2 - var8 / 2 && arg2.field_1946[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1946[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1946[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1946[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1946[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1657 === true) {
                    const var19 = arg2.field_1658;
                    const var20 = arg2.field_1659;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1432(arg2.field_1656, var21, arg2.field_1660, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1947;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1669; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1430(arg2.field_1656, var22, arg2);
};

// 855 obf: bootstrap.bbo.a
method_4660 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1948 === undefined || arg2.field_1656 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1430 === undefined || arg2.field_1941 === undefined || arg2.maxDistance === undefined || arg2.field_1669 === undefined) {
    }
    arg2.setPosition(arg2.field_1656, arg0);
    arg2.setVelocity(arg2.field_1656, arg1);
    if (arg2.field_1949 === undefined) {
        arg2.field_1949 = vec3.create();
    }
    if (arg2.field_1950 === undefined) {
        arg2.field_1950 = vec3.create();
    }
    if (arg2.field_1951 === undefined) {
        arg2.field_1951 = vec3.create();
    }
    if (arg2.field_1952 === undefined) {
        arg2.field_1952 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5580!.level === arg2.level) {
        vec3.set(field_5580!.field_1638 as unknown[], arg2.field_1950);
        (vec3.set as ((arg0: typeof field_5577, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5577,
            arg2.field_1951
        );
        vec3.set(arg0 as unknown[], arg2.field_1952);
        arg2.field_1950[1] = 0;
        arg2.field_1951[1] = 0;
        arg2.field_1952[1] = 0;
        (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_325
        )(arg2.field_1950, arg2.field_1952, arg2.field_1949);
        const var3 = arg2.maxDistance * MapConstants.field_1418;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1949);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1657 === true) {
            const var5 = arg2.field_1658;
            const var6 = arg2.field_1659;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_1418));
            arg2.method_1432(arg2.field_1656, var7, arg2.field_1660, 0);
        }
        if (field_5568 === true && arg2.field_1953 === true) {
            if ((var4 as number) > field_5566) {
                let var8 = field_5564;
                const var9 = field_5565;
                const var10 = field_5567;
                if ((var4 as number) < field_5566 + var10) {
                    const var11 = (var4 as number) - field_5566;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1431(arg2.field_1656, var8, var9, 0);
            } else {
                arg2.method_1431(arg2.field_1656, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1432(arg2.field_1656, 0, 0, 0);
    }
    const var13 = arg2.field_1947;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1669; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1948.method_1478();
    arg2.method_1430(arg2.field_1656, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1677 ? 0.25 : undefined);
};

// 855 obf: bootstrap.bbo.Q
method_4661 = (
    arg0:
        | {
              // 855 obf: bootstrap._qii
              method_1480: (arg0: {
                  method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1658: (
                      arg0: unknown,
                      arg1: {
                          field_1942: unknown;
                          method_1487: (arg0: unknown, arg1: unknown) => unknown;
                          method_1480: unknown;
                          method_1478: () => unknown;
                          method_1424: () => unknown;
                          method_1488: () => unknown;
                          start: () => unknown;
                          method_1471: () => unknown;
                          method_1422: () => unknown;
                          method_1485: () => unknown;
                          method_1489: () => unknown;
                          method_1490: () => unknown;
                          method_1407: () => unknown;
                          method_1486: () => unknown;
                          method_1483: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1659: (arg0: unknown) => undefined;
                  method_1660: (arg0: unknown) => undefined;
                  method_1661: (arg0: unknown) => undefined;
                  method_1662: () => void;
                  method_1663: (arg0: boolean) => void;
                  method_1664: () => void;
                  method_1665: () => void;
                  method_1666: () => void;
                  method_1667: () => void;
                  method_1668: () => void;
                  method_1669: () => void;
                  method_1670: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1671: (arg0: unknown, arg1: number) => void;
                  method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1409: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_1513: (arg0: unknown) => unknown;
                          method_1512: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1673: (arg0: number, arg1?: boolean) => void;
                  method_1674: (arg0?: SoundInstance) => undefined;
                  method_1675: (arg0?: {
                      method_1478: () => unknown;
                      method_229: () => unknown;
                      field_1942: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1676: (arg0: number) => void;
                  method_1677: (arg0: boolean) => void;
                  method_1678: (arg0: boolean) => undefined;
                  method_1679: (arg0?: number[]) => undefined;
                  method_1680: (arg0: number) => undefined;
                  method_1681: (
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
                  method_1682: (arg0: number, arg1: number) => undefined;
                  method_1683: (arg0: number, arg1?: number) => undefined;
                  method_1684: (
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
                  method_1685: (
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
                  method_1686: (arg0: unknown) => undefined;
                  method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 855 obf: bootstrap._qie
              method_1478: () => { type: number };

              // 855 obf: bootstrap._qhr
              method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };
              // 855 obf: bootstrap._knl
              field_1942: unknown;

              // 855 obf: bootstrap._qja
              method_1488: () => unknown;

              // 855 obf: bootstrap.start
              start: () => void;

              // 855 obf: bootstrap._btu
              method_1471: () => number;

              // 855 obf: bootstrap._qir
              method_1422: () => void;

              // 855 obf: bootstrap._qit
              method_1485: () => void;

              // 855 obf: bootstrap._qjb
              method_1489: () => void;

              // 855 obf: bootstrap._qjc
              method_1490: () => void;

              // 855 obf: bootstrap._bub
              method_1407: () => void;

              // 855 obf: bootstrap._qiv
              method_1486: () => void;

              // 855 obf: bootstrap._qin
              method_1483: () => unknown;
          }
        | undefined
) => {
    if (!field_5558) {
        return;
    }
    (arg0!.method_1480 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5574.push(arg0);
};

// 855 obf: bootstrap.bbo.ac
// 855 obf: bootstrap.bbo
export class SoundSystem {
    private constructor() {}

    // 855 obf: bootstrap.bbo._kni
    static method_1657(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5568 = arg0;
        field_5564 = arg1;
        field_5565 = arg2;
        field_5566 = arg3;
        field_5567 = arg4;
    }

    // 855 obf: bootstrap.bbo._knj
    static method_1658(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._knl
            field_1942: unknown;

            // 855 obf: bootstrap._qiz
            method_1487: (arg0: number, arg1: boolean) => void;

            // 855 obf: bootstrap._qii
            method_1480: (arg0: {
                method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1658: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1659: (arg0: unknown) => undefined;
                method_1660: (arg0: unknown) => undefined;
                method_1661: (arg0: unknown) => undefined;
                method_1662: () => void;
                method_1663: (arg0: boolean) => void;
                method_1664: () => void;
                method_1665: () => void;
                method_1666: () => void;
                method_1667: () => void;
                method_1668: () => void;
                method_1669: () => void;
                method_1670: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1671: (arg0: unknown, arg1: number) => void;
                method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1409: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        ready: () => unknown;
                        method_1513: (arg0: unknown) => unknown;
                        method_1512: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1673: (arg0: number, arg1?: boolean) => void;
                method_1674: (arg0?: SoundInstance) => undefined;
                method_1675: (arg0?: {
                    method_1478: () => unknown;
                    method_229: () => unknown;
                    field_1942: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1676: (arg0: number) => void;
                method_1677: (arg0: boolean) => void;
                method_1678: (arg0: boolean) => undefined;
                method_1679: (arg0?: number[]) => undefined;
                method_1680: (arg0: number) => undefined;
                method_1681: (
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
                method_1682: (arg0: number, arg1: number) => undefined;
                method_1683: (arg0: number, arg1?: number) => undefined;
                method_1684: (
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
                method_1685: (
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
                method_1686: (
                    arg0:
                        | {
                              method_1480: unknown;
                              method_1478: () => unknown;
                              method_1424: () => unknown;
                              field_1942: unknown;
                              method_1488: () => unknown;
                              start: () => unknown;
                              method_1471: () => unknown;
                              method_1422: () => unknown;
                              method_1485: () => unknown;
                              method_1489: () => unknown;
                              method_1490: () => unknown;
                              method_1407: () => unknown;
                              method_1486: () => unknown;
                              method_1483: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            }) => void;

            // 855 obf: bootstrap._qie
            method_1478: () => { type: number };

            // 855 obf: bootstrap._qhr
            method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };

            // 855 obf: bootstrap._qja
            method_1488: () => unknown;

            // 855 obf: bootstrap.start
            start: () => void;

            // 855 obf: bootstrap._btu
            method_1471: () => number;

            // 855 obf: bootstrap._qir
            method_1422: () => void;

            // 855 obf: bootstrap._qit
            method_1485: () => void;

            // 855 obf: bootstrap._qjb
            method_1489: () => void;

            // 855 obf: bootstrap._qjc
            method_1490: () => void;

            // 855 obf: bootstrap._bub
            method_1407: () => void;

            // 855 obf: bootstrap._qiv
            method_1486: () => void;

            // 855 obf: bootstrap._qin
            method_1483: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5558) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1942 = arg0;
            if (arg2 !== 0) {
                arg1.method_1487(arg2, true);
            }
            (method_4661 as ((arg0: typeof arg1) => void) & typeof method_4661)(arg1);
        }
    }

    // 855 obf: bootstrap.bbo._knm
    static method_1659(arg0: unknown): undefined {
        if (!field_5558) {
            return;
        }
        for (let var1 = 0; var1 < field_5574.length; var1++) {
            const var2 = field_5574[var1];
            if (var2!.field_1942 !== undefined && var2!.field_1942 == arg0) {
                if (!var2!.method_1488()) {
                    var2!.start();
                }
            }
        }
    }

    // 855 obf: bootstrap.bbo._knn
    static method_1660(arg0: unknown): undefined {
        if (!field_5558) {
            return;
        }
        for (let var1 = 0; var1 < field_5574.length; var1++) {
            const var2 = field_5574[var1];
            if (var2!.field_1942 !== undefined && var2!.field_1942 == arg0 && var2!.method_1471() !== SoundInstanceState.field_1654 && var2!.method_1471() !== SoundInstanceState.STOPPED) {
                var2!.method_1422();
            }
        }
    }

    // 855 obf: bootstrap.bbo._knp
    static method_1661(arg0: unknown): undefined {
        if (!field_5558) {
            return;
        }
        for (let var1 = 0; var1 < field_5574.length; var1++) {
            const var2 = field_5574[var1];
            if (var2!.field_1942 !== undefined && var2!.field_1942 == arg0) {
                var2!.method_1485();
            }
        }
    }

    // 855 obf: bootstrap.bbo._knq
    static method_1662(): void {
        field_5548 = !field_5548;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5548 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5548 ? 'green' : 'red';
    }

    // 855 obf: bootstrap.bbo._kns
    static method_1663(arg0: boolean): void {
        field_5549 = arg0;
    }

    // 855 obf: bootstrap.bbo._knu
    static method_1664(): void {
        field_5551 = !field_5551;
        field_5550 = !field_5550;
        field_5555 = !field_5555;
    }

    // 855 obf: bootstrap.bbo._knw
    static method_1665(): void {
        field_5552 = !field_5552;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5552 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 855 obf: bootstrap.bbo._knx
    static method_1666(): void {
        field_5554 = !field_5554;
    }

    // 855 obf: bootstrap.bbo._kny
    static method_1667(): void {
        field_5553 = !field_5553;
    }

    // 855 obf: bootstrap.bbo._koa
    static method_1668(): void {
        field_5555 = !field_5555;
    }

    // 855 obf: bootstrap.bbo._kob
    static method_1669(): void {
        field_5556 = !field_5556;
    }

    // 855 obf: bootstrap.bbo._kod
    static method_1670(): void {
        field_5557 = !field_5557;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5557 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 855 obf: bootstrap.bbo._bg
    static method_1(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_17(document, 'audioContext');
        field_5572 = arg0;
        field_5578 = arg2;
        field_5573 = field_5572;
        field_5579 = vec3.create();
        field_5581 = vec3.create();
        field_5582 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1655();
        field_5558 = SoundManager.method_1497(var2);
        if (field_5558) {
            method_4664();
            field_5583 = new LRUCache({ cacheSize: arg1 });
        }
        method_4663 = arg3;
        method_4662 = arg4;
    }

    // 855 obf: bootstrap.bbo._eha
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1410(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 855 obf: bootstrap.bbo._koe
    static method_1671(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1410(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1396: (arg0: number) => void }).method_1396(var2);
        }
    }

    // 855 obf: bootstrap.bbo._kof
    static method_1672(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1410(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1402: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1402(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 855 obf: bootstrap.bbo._kog
    static method_1409(arg0?: unknown): void {}

    // 855 obf: bootstrap.bbo._pn
    static service(
        arg0: {
            // 855 obf: bootstrap._jw
            ready: () => unknown;

            // 855 obf: bootstrap._ktt
            method_1513: (arg0: Float32Array) => void;

            // 855 obf: bootstrap._kts
            method_1512: (arg0: Float32Array) => void;

            // 855 obf: bootstrap._kuc
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5558) {
            return;
        }
        field_5580 = arg1;
        SoundManager.method_1468();
        if (arg0.ready()) {
            arg0.method_1513(field_5579);
            arg0.method_1512(field_5581);
            arg0.getViewMatrix(field_5582);
            field_5577 = field_5579;
            SoundManager.method_1470(field_5579, field_5581);
        }
        for (let var1 = 0; var1 < field_5576.length; var1++) {
            field_5576[var1]!.field_1955!.method_1407();
        }
        if (field_5569 !== null && field_5570 === false) {
            if (field_5569!.method_1471() === SoundInstanceState.field_1653) {
                if (method_4663 !== undefined) {
                    method_4663(field_5569!.method_1424().method_1493());
                }
                field_5570 = true;
            }
        }
        for (let var2 = 0; var2 < field_5574.length; var2++) {
            const var3 = field_5574[var2];
            var3!.method_1489();
            var3!.method_1490();
            var3!.method_1407();
            if (var3!.method_1471() === SoundInstanceState.field_1654 || var3!.method_1471() === SoundInstanceState.STOPPED) {
                if (var3 === field_5561) {
                    field_5561 = undefined;
                    field_5560 = false;
                    var3!.method_1486();
                    field_5574.splice(var2, 1);
                    --var2;
                    if (field_5563 >= 0) {
                        SoundSystem.method_1673(field_5563);
                        field_5563 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1483();
                    const var5 = method_4667(var4);
                    if (var4 === SubBussType.field_1712) {
                        if (var5) {
                            if (method_4662 !== undefined && (var3!.method_1424() as ({ method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean }) & { method_1493: () => number }).method_1493() === field_5562) {
                                const var6 = field_5574[var2]!.method_1478();
                                if (var6 !== undefined && var6.type === SoundType.field_1685) {
                                    method_4662(
                                        (
                                            field_5574[var2]!.method_1424() as (
                                                | { method_1493: () => unknown }
                                                | { method_1493: () => number }
                                                | { method_1472: () => boolean }
                                            ) & { method_1493: () => unknown }
                                        ).method_1493()
                                    );
                                }
                            }
                            var3!.method_1486();
                            field_5574.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1486();
                        field_5574.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1483();
                if (var7 === SubBussType.field_1712) {
                    const var8 = method_4667(var7);
                    if (var8 === false) {
                        (var3!.method_1422 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5572;
        for (let var10 = 0; var10 < field_5575.length; var10++) {
            const var11 = field_5575[var10].method_1471();
            if (var11 !== SoundInstanceState.field_1675) {
                --var9;
            }
        }
    }

    // 855 obf: bootstrap.bbo._koo
    static method_1674(arg0?: {
        // 855 obf: bootstrap._qie
        method_1478: () => { type: number };

        // 855 obf: bootstrap._qir
        method_1422: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1478();
        if (var1.type === SoundType.field_1677) {
            arg0.method_1422();
        } else {
            arg0.method_1422();
        }
    }

    // 855 obf: bootstrap.bbo._koq
    static method_1675(arg0?: {
        // 855 obf: bootstrap._qie
        method_1478: () => { is3D: unknown; maxDistance: number };

        // 855 obf: bootstrap._bda
        method_229: () => unknown;
        // 855 obf: bootstrap._knl
        field_1942: unknown;

        // 855 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1478();
        if (var1.is3D) {
            if (method_4665(field_5580, arg0.method_229() as number[], var1.maxDistance)) {
                if (arg0.field_1942 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 855 obf: bootstrap.bbo._kos
    static method_1676(arg0: number): void {
        field_5584 = arg0;
    }

    // 855 obf: bootstrap.bbo._kot
    static method_1677(arg0: boolean): void {
        field_5585 = arg0;
        if (!field_5585) {
            SoundSystem.method_1678(true);
        }
    }

    // 855 obf: bootstrap.bbo._kou
    // 855 obf: bootstrap.bbo.k
    static method_1679(arg0?: number[]): void {
        if (!field_5558) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4670(arg0[var1]);
        }
    }

    // 855 obf: bootstrap.bbo._kov
    static readonly method_1680: (arg0: number) => void = method_4670;

    // 855 obf: bootstrap.bbo._kpe
    static method_1673(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1681(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 855 obf: bootstrap.bbo._kpg
    static method_1681(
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
        if (!field_5558) {
            return;
        }
        if (!field_5549) {
            return;
        }
        if (field_5560) {
            field_5563 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1678(false);
            return;
        }
        if (method_4673(arg0, true)) {
            return;
        }
        const var1 = method_4674(SoundType.field_1685);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5569) {
                var1[var2]!.method_1422(2);
            }
        }
        if (field_5569 != null && field_5569.method_1424().method_1493() === arg0) {
            field_5569.start();
            field_5569 = null;
            field_5562 = arg0;
            return;
        }
        const var3 = method_4671(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1955: unknown }).field_1955;
        const var5 = (method_4666 as ((arg0: typeof var4) => { method_1471: () => number } | undefined) & typeof method_4666)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1482: (arg0: number) => void }).method_1482(
            arg1 === undefined || arg1 === false ? SubBussType.field_1712 : BussType.field_1935
        );
        (var5 as typeof var5 & { method_1418: (arg0: number) => void }).method_1418(arg2 / 255);
        (var5 as typeof var5 & { method_1475: (arg0: boolean, arg1: number) => void }).method_1475(false, 0);
        const var6 = {
            field_1948: var5,
            field_1954: SoundSystem,
            type: SoundType.field_1685
        };
        (
            var5 as typeof var5 & {
                method_1477: (arg0: { field_1948: { method_1471: () => number }; field_1954: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1477(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1473: (arg0: boolean) => void }).method_1473(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_1418;
            const var9 = arg8 * MapConstants.field_1418;
            (var5 as typeof var5 & { method_1435: (arg0: number, arg1: number) => void }).method_1435(var8, var9);
            const var10 = new method_4658(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1429: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 855 obf: bootstrap._kpi
                                field_1948: { method_1478: () => { type: number } };
                                // 855 obf: bootstrap._uus
                                field_1656: unknown;

                                // 855 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 855 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 855 obf: bootstrap._kat
                                method_1430: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 855 obf: bootstrap._js
                                field_1941: unknown;
                                // 855 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 855 obf: bootstrap._jzk
                                field_1669: number;
                                // 855 obf: bootstrap._kqh
                                field_1949: Float32Array;
                                // 855 obf: bootstrap._kqi
                                field_1950: Float32Array;
                                // 855 obf: bootstrap._kqk
                                field_1951: Float32Array;
                                // 855 obf: bootstrap._kqm
                                field_1952: Float32Array;
                                // 855 obf: bootstrap.level
                                level: unknown;
                                // 855 obf: bootstrap._uuu
                                field_1657: boolean;
                                // 855 obf: bootstrap._uuv
                                field_1658: number;
                                // 855 obf: bootstrap._uuw
                                field_1659: number;

                                // 855 obf: bootstrap._kah
                                method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 855 obf: bootstrap._uux
                                field_1660: unknown;
                                // 855 obf: bootstrap._kqa
                                field_1953: boolean;

                                // 855 obf: bootstrap._kaf
                                method_1431: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 855 obf: bootstrap._kpy
                                field_1947: number[];
                            }
                        ) => void,
                        arg1: {
                            // 855 obf: bootstrap.bbo.aa._kpi
                            field_1948: unknown;
                            // 855 obf: bootstrap.bbo.aa._kpr
                            field_1943: number;
                            // 855 obf: bootstrap.bbo.aa._kpt
                            field_1945: number;
                            // 855 obf: bootstrap.bbo.aa._kpu
                            field_1944: number;
                            // 855 obf: bootstrap.bbo.aa.level
                            level: number;
                            // 855 obf: bootstrap.bbo.aa.width
                            width: number;
                            // 855 obf: bootstrap.bbo.aa.length
                            length: number;
                            // 855 obf: bootstrap.bbo.aa._js
                            field_1941: number;
                            // 855 obf: bootstrap.bbo.aa.maxDistance
                            maxDistance: number;
                            // 855 obf: bootstrap.bbo.aa._kpw
                            field_1661: boolean;
                            // 855 obf: bootstrap.bbo.aa._kpy
                            field_1947: unknown[];
                            // 855 obf: bootstrap.bbo.aa._kqa
                            field_1953: boolean;
                        }
                    ) => void;
                }
            ).method_1429(method_4660, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5562 = arg0;
        (method_4661 as ((arg0: typeof var5) => void) & typeof method_4661)(var5);
        if (method_4663 !== undefined) {
            method_4663(field_5562);
        }
    }

    // 855 obf: bootstrap.bbo._kpl
    static method_1682(arg0: number, arg1: number): undefined {
        if (!field_5558) {
            return;
        }
        if (!field_5549) {
            return;
        }
        const var1 = method_4671(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1955: unknown }).field_1955;
        const var3 = (method_4666 as ((arg0: typeof var2) => { method_1471: () => number } | undefined) & typeof method_4666)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1482: (arg0: number) => void }).method_1482(SubBussType.field_1712);
        (var3 as typeof var3 & { method_1418: (arg0: number) => void }).method_1418(arg1 / 255);
        (var3 as typeof var3 & { method_1475: (arg0: boolean, arg1: number) => void }).method_1475(false, 0);
        const var4 = {
            field_1948: var3,
            field_1954: SoundSystem,
            type: SoundType.field_1685
        };
        (
            var3 as typeof var3 & {
                method_1477: (arg0: { field_1948: { method_1471: () => number }; field_1954: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1477(var4);
        (var3 as typeof var3 & { method_1485: () => void }).method_1485();
        if (field_5569 !== null) {
            field_5569!.method_1422();
        }
        (field_5569 as
            | {
                  method_1471: () => number;
                  method_1424: () => { method_1493: () => unknown } | { method_1493: () => number };
                  start: () => void;
                  method_1422: () => void;
              }
            | { method_1471: () => number }
            | null
            | undefined) = var3;
        field_5570 = false;
        (method_4661 as ((arg0: typeof var3) => void) & typeof method_4661)(var3);
    }

    // 855 obf: bootstrap.bbo._kpn
    static method_1678(arg0: boolean): undefined {
        if (!field_5558) {
            return;
        }
        if (!field_5549) {
            return;
        }
        const var1 = method_4674(SoundType.field_1685);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1424().method_1493();
            var1[var2]!.method_1422(2);
            if (method_4662 !== undefined && arg0) {
                method_4662(
                    (
                        field_5574[var2]!.method_1424() as (
                            { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean }
                        ) & {
                            method_1493: () => unknown;
                        }
                    ).method_1493()
                );
            }
        }
        field_5562 = -1;
        field_5563 = -1;
    }

    // 855 obf: bootstrap.bbo._kpp
    static method_1683(arg0: number, arg1?: number): undefined {
        if (!field_5558) {
            return;
        }
        if (field_5560) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4674(SoundType.field_1685);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1484(150);
                }
            }
            field_5563 = field_5562;
            field_5562 = -1;
            const var3 = method_4671(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1955: unknown }).field_1955;
            const var5 = (method_4666 as ((arg0: typeof var4) => { method_1471: () => number } | undefined) & typeof method_4666)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1482: (arg0: number) => void }).method_1482(SubBussType.field_1712);
            (var5 as typeof var5 & { method_1418: (arg0: number) => void }).method_1418(1);
            (var5 as typeof var5 & { method_1475: (arg0: boolean, arg1: number) => void }).method_1475(false, 0);
            const var6 = {
                field_1948: var5,
                field_1954: SoundSystem,
                type: SoundType.field_1685
            };
            (
                var5 as typeof var5 & {
                    method_1477: (arg0: { field_1948: { method_1471: () => number }; field_1954: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1477(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5560 = true;
            field_5561 = var5;
            (method_4661 as ((arg0: typeof var5) => void) & typeof method_4661)(var5);
        }
    }

    // 855 obf: bootstrap.bbo._kqb
    static method_1684(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._kni
            method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 855 obf: bootstrap._knj
            method_1658: (
                arg0: unknown,
                arg1: {
                    field_1942: unknown;
                    method_1487: (arg0: number, arg1: boolean) => void;
                    method_1480: (arg0: unknown) => void;
                    method_1478: () => { type: unknown };
                    method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                    method_1488: () => unknown;
                    start: () => void;
                    method_1471: () => number;
                    method_1422: () => void;
                    method_1485: () => void;
                    method_1489: () => void;
                    method_1490: () => void;
                    method_1407: () => void;
                    method_1486: () => void;
                    method_1483: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 855 obf: bootstrap._knm
            method_1659: (arg0: unknown) => undefined;

            // 855 obf: bootstrap._knn
            method_1660: (arg0: unknown) => undefined;

            // 855 obf: bootstrap._knp
            method_1661: (arg0: unknown) => undefined;

            // 855 obf: bootstrap._knq
            method_1662: () => void;

            // 855 obf: bootstrap._kns
            method_1663: (arg0: boolean) => void;

            // 855 obf: bootstrap._knu
            method_1664: () => void;

            // 855 obf: bootstrap._knw
            method_1665: () => void;

            // 855 obf: bootstrap._knx
            method_1666: () => void;

            // 855 obf: bootstrap._kny
            method_1667: () => void;

            // 855 obf: bootstrap._koa
            method_1668: () => void;

            // 855 obf: bootstrap._kob
            method_1669: () => void;

            // 855 obf: bootstrap._kod
            method_1670: () => void;

            // 855 obf: bootstrap._bg
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 855 obf: bootstrap._eha
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 855 obf: bootstrap._koe
            method_1671: (arg0: unknown, arg1: number) => void;

            // 855 obf: bootstrap._kof
            method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 855 obf: bootstrap._kog
            method_1409: (arg0?: unknown) => void;

            // 855 obf: bootstrap._pn
            service: (
                arg0: {
                    // 855 obf: bootstrap._jw
                    ready: () => unknown;

                    // 855 obf: bootstrap._ktt
                    method_1513: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._kts
                    method_1512: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._kuc
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 855 obf: bootstrap._kpe
            method_1673: (arg0: number, arg1?: boolean) => void;

            // 855 obf: bootstrap._koo
            method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;

            // 855 obf: bootstrap._koq
            method_1675: (arg0?: {
                method_1478: () => { is3D: unknown; maxDistance: unknown };
                method_229: () => unknown;
                field_1942: unknown;
                start: () => void;
            }) => undefined;

            // 855 obf: bootstrap._kos
            method_1676: (arg0: number) => void;

            // 855 obf: bootstrap._kot
            method_1677: (arg0: boolean) => void;

            // 855 obf: bootstrap._kpn
            method_1678: (arg0: boolean) => undefined;

            // 855 obf: bootstrap._kou
            method_1679: (arg0?: number[]) => undefined;

            // 855 obf: bootstrap._kov
            method_1680: (arg0: number) => undefined;

            // 855 obf: bootstrap._kpg
            method_1681: (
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

            // 855 obf: bootstrap._kpl
            method_1682: (arg0: number, arg1: number) => undefined;

            // 855 obf: bootstrap._kpp
            method_1683: (arg0: number, arg1?: number) => undefined;

            // 855 obf: bootstrap._kqb
            method_1684: (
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

            // 855 obf: bootstrap._kqe
            method_1685: (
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

            // 855 obf: bootstrap._kqq
            method_1686: (
                arg0:
                    | {
                          method_1480: (arg0: unknown) => void;
                          method_1478: () => { type: unknown };
                          method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                          field_1942: unknown;
                          method_1488: () => unknown;
                          start: () => void;
                          method_1471: () => number;
                          method_1422: () => void;
                          method_1485: () => void;
                          method_1489: () => void;
                          method_1490: () => void;
                          method_1407: () => void;
                          method_1486: () => void;
                          method_1483: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 855 obf: bootstrap._kqr
            method_1687: (arg0: unknown, arg1?: boolean) => undefined;

            // 855 obf: bootstrap._iu
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1471: () => number } | undefined {
        if (!field_5558) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, arg10!);
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1700;
        }
        if (arg6 !== SoundShape.field_1700) {
            if (!method_4665(field_5580, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0 || isNaN(arg10)) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1711;
        }
        const var1 = method_4671(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1955: unknown }).field_1955;
        const var3 = (method_4666 as ((arg0: typeof var2) => { method_1471: () => number } | undefined) & typeof method_4666)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1482: (arg0: unknown) => void }).method_1482(arg4);
        (
            var3 as typeof var3 & {
                method_1480: (arg0: {
                    // 855 obf: bootstrap._kni
                    method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 855 obf: bootstrap._knj
                    method_1658: (
                        arg0: unknown,
                        arg1: {
                            field_1942: unknown;
                            method_1487: (arg0: number, arg1: boolean) => void;
                            method_1480: (arg0: unknown) => void;
                            method_1478: () => { type: unknown };
                            method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                            method_1488: () => unknown;
                            start: () => void;
                            method_1471: () => number;
                            method_1422: () => void;
                            method_1485: () => void;
                            method_1489: () => void;
                            method_1490: () => void;
                            method_1407: () => void;
                            method_1486: () => void;
                            method_1483: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 855 obf: bootstrap._knm
                    method_1659: (arg0: unknown) => undefined;

                    // 855 obf: bootstrap._knn
                    method_1660: (arg0: unknown) => undefined;

                    // 855 obf: bootstrap._knp
                    method_1661: (arg0: unknown) => undefined;

                    // 855 obf: bootstrap._knq
                    method_1662: () => void;

                    // 855 obf: bootstrap._kns
                    method_1663: (arg0: boolean) => void;

                    // 855 obf: bootstrap._knu
                    method_1664: () => void;

                    // 855 obf: bootstrap._knw
                    method_1665: () => void;

                    // 855 obf: bootstrap._knx
                    method_1666: () => void;

                    // 855 obf: bootstrap._kny
                    method_1667: () => void;

                    // 855 obf: bootstrap._koa
                    method_1668: () => void;

                    // 855 obf: bootstrap._kob
                    method_1669: () => void;

                    // 855 obf: bootstrap._kod
                    method_1670: () => void;

                    // 855 obf: bootstrap._bg
                    method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 855 obf: bootstrap._eha
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 855 obf: bootstrap._koe
                    method_1671: (arg0: unknown, arg1: number) => void;

                    // 855 obf: bootstrap._kof
                    method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 855 obf: bootstrap._kog
                    method_1409: (arg0?: unknown) => void;

                    // 855 obf: bootstrap._pn
                    service: (
                        arg0: {
                            // 855 obf: bootstrap._jw
                            ready: () => unknown;

                            // 855 obf: bootstrap._ktt
                            method_1513: (arg0: Float32Array) => void;

                            // 855 obf: bootstrap._kts
                            method_1512: (arg0: Float32Array) => void;

                            // 855 obf: bootstrap._kuc
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 855 obf: bootstrap._kpe
                    method_1673: (arg0: number, arg1?: boolean) => void;

                    // 855 obf: bootstrap._koo
                    method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;

                    // 855 obf: bootstrap._koq
                    method_1675: (arg0?: {
                        method_1478: () => { is3D: unknown; maxDistance: unknown };
                        method_229: () => unknown;
                        field_1942: unknown;
                        start: () => void;
                    }) => undefined;

                    // 855 obf: bootstrap._kos
                    method_1676: (arg0: number) => void;

                    // 855 obf: bootstrap._kot
                    method_1677: (arg0: boolean) => void;

                    // 855 obf: bootstrap._kpn
                    method_1678: (arg0: boolean) => undefined;

                    // 855 obf: bootstrap._kou
                    method_1679: (arg0?: number[]) => undefined;

                    // 855 obf: bootstrap._kov
                    method_1680: (arg0: number) => undefined;

                    // 855 obf: bootstrap._kpg
                    method_1681: (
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

                    // 855 obf: bootstrap._kpl
                    method_1682: (arg0: number, arg1: number) => undefined;

                    // 855 obf: bootstrap._kpp
                    method_1683: (arg0: number, arg1?: number) => undefined;

                    // 855 obf: bootstrap._kqb
                    method_1684: (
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

                    // 855 obf: bootstrap._kqe
                    method_1685: (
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

                    // 855 obf: bootstrap._kqq
                    method_1686: (
                        arg0:
                            | {
                                  method_1480: (arg0: unknown) => void;
                                  method_1478: () => { type: unknown };
                                  method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                  field_1942: unknown;
                                  method_1488: () => unknown;
                                  start: () => void;
                                  method_1471: () => number;
                                  method_1422: () => void;
                                  method_1485: () => void;
                                  method_1489: () => void;
                                  method_1490: () => void;
                                  method_1407: () => void;
                                  method_1486: () => void;
                                  method_1483: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 855 obf: bootstrap._kqr
                    method_1687: (arg0: unknown, arg1?: boolean) => undefined;

                    // 855 obf: bootstrap._iu
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                }) => void;
            }
        ).method_1480(arg5);
        if (arg6 !== SoundShape.field_1700) {
            (var3 as typeof var3 & { method_1473: (arg0: boolean) => void }).method_1473(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1941 * MapConstants.field_1418 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_1418 : 0;
            (var3 as typeof var3 & { method_1435: (arg0: number, arg1: number) => void }).method_1435(var4, var5);
            if (arg6 === SoundShape.field_1696) {
                const var6: {
                    // 855 obf: bootstrap.bbo.aa._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.aa._kpr
                    field_1943: number;
                    // 855 obf: bootstrap.bbo.aa._kpt
                    field_1945: number;
                    // 855 obf: bootstrap.bbo.aa._kpu
                    field_1944: number;
                    // 855 obf: bootstrap.bbo.aa.level
                    level: number;
                    // 855 obf: bootstrap.bbo.aa.width
                    width: number;
                    // 855 obf: bootstrap.bbo.aa.length
                    length: number;
                    // 855 obf: bootstrap.bbo.aa._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.aa.maxDistance
                    maxDistance: number;
                    // 855 obf: bootstrap.bbo.aa._kpw
                    field_1661: boolean;
                    // 855 obf: bootstrap.bbo.aa._kpy
                    field_1947: unknown[];
                    // 855 obf: bootstrap.bbo.aa._kqa
                    field_1953: boolean;
                } = new (
                    method_4658 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 855 obf: bootstrap.bbo.aa._kpi
                        field_1948: unknown;
                        // 855 obf: bootstrap.bbo.aa._kpr
                        field_1943: number;
                        // 855 obf: bootstrap.bbo.aa._kpt
                        field_1945: number;
                        // 855 obf: bootstrap.bbo.aa._kpu
                        field_1944: number;
                        // 855 obf: bootstrap.bbo.aa.level
                        level: number;
                        // 855 obf: bootstrap.bbo.aa.width
                        width: number;
                        // 855 obf: bootstrap.bbo.aa.length
                        length: number;
                        // 855 obf: bootstrap.bbo.aa._js
                        field_1941: number;
                        // 855 obf: bootstrap.bbo.aa.maxDistance
                        maxDistance: number;
                        // 855 obf: bootstrap.bbo.aa._kpw
                        field_1661: boolean;
                        // 855 obf: bootstrap.bbo.aa._kpy
                        field_1947: unknown[];
                        // 855 obf: bootstrap.bbo.aa._kqa
                        field_1953: boolean;
                    }) &
                        typeof method_4658
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1429: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 855 obf: bootstrap._kpi
                                    field_1948: { method_1478: () => { type: number } };
                                    // 855 obf: bootstrap._uus
                                    field_1656: unknown;

                                    // 855 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap._kat
                                    method_1430: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 855 obf: bootstrap._js
                                    field_1941: unknown;
                                    // 855 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 855 obf: bootstrap._jzk
                                    field_1669: number;
                                    // 855 obf: bootstrap._kqh
                                    field_1949: Float32Array;
                                    // 855 obf: bootstrap._kqi
                                    field_1950: Float32Array;
                                    // 855 obf: bootstrap._kqk
                                    field_1951: Float32Array;
                                    // 855 obf: bootstrap._kqm
                                    field_1952: Float32Array;
                                    // 855 obf: bootstrap.level
                                    level: unknown;
                                    // 855 obf: bootstrap._uuu
                                    field_1657: boolean;
                                    // 855 obf: bootstrap._uuv
                                    field_1658: number;
                                    // 855 obf: bootstrap._uuw
                                    field_1659: number;

                                    // 855 obf: bootstrap._kah
                                    method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 855 obf: bootstrap._uux
                                    field_1660: unknown;
                                    // 855 obf: bootstrap._kqa
                                    field_1953: boolean;

                                    // 855 obf: bootstrap._kaf
                                    method_1431: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 855 obf: bootstrap._kpy
                                    field_1947: number[];
                                }
                            ) => void,
                            arg1: {
                                // 855 obf: bootstrap.bbo.aa._kpi
                                field_1948: unknown;
                                // 855 obf: bootstrap.bbo.aa._kpr
                                field_1943: number;
                                // 855 obf: bootstrap.bbo.aa._kpt
                                field_1945: number;
                                // 855 obf: bootstrap.bbo.aa._kpu
                                field_1944: number;
                                // 855 obf: bootstrap.bbo.aa.level
                                level: number;
                                // 855 obf: bootstrap.bbo.aa.width
                                width: number;
                                // 855 obf: bootstrap.bbo.aa.length
                                length: number;
                                // 855 obf: bootstrap.bbo.aa._js
                                field_1941: number;
                                // 855 obf: bootstrap.bbo.aa.maxDistance
                                maxDistance: number;
                                // 855 obf: bootstrap.bbo.aa._kpw
                                field_1661: boolean;
                                // 855 obf: bootstrap.bbo.aa._kpy
                                field_1947: unknown[];
                                // 855 obf: bootstrap.bbo.aa._kqa
                                field_1953: boolean;
                            }
                        ) => void;
                    }
                ).method_1429(method_4660, var6);
            } else if (arg6 === SoundShape.field_1697) {
                const var7: {
                    // 855 obf: bootstrap.bbo.aa._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.aa._kpr
                    field_1943: number;
                    // 855 obf: bootstrap.bbo.aa._kpt
                    field_1945: number;
                    // 855 obf: bootstrap.bbo.aa._kpu
                    field_1944: number;
                    // 855 obf: bootstrap.bbo.aa.level
                    level: number;
                    // 855 obf: bootstrap.bbo.aa.width
                    width: number;
                    // 855 obf: bootstrap.bbo.aa.length
                    length: number;
                    // 855 obf: bootstrap.bbo.aa._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.aa.maxDistance
                    maxDistance: number;
                    // 855 obf: bootstrap.bbo.aa._kpw
                    field_1661: boolean;
                    // 855 obf: bootstrap.bbo.aa._kpy
                    field_1947: unknown[];
                    // 855 obf: bootstrap.bbo.aa._kqa
                    field_1953: boolean;
                } = new (
                    method_4658 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 855 obf: bootstrap.bbo.aa._kpi
                        field_1948: unknown;
                        // 855 obf: bootstrap.bbo.aa._kpr
                        field_1943: number;
                        // 855 obf: bootstrap.bbo.aa._kpt
                        field_1945: number;
                        // 855 obf: bootstrap.bbo.aa._kpu
                        field_1944: number;
                        // 855 obf: bootstrap.bbo.aa.level
                        level: number;
                        // 855 obf: bootstrap.bbo.aa.width
                        width: number;
                        // 855 obf: bootstrap.bbo.aa.length
                        length: number;
                        // 855 obf: bootstrap.bbo.aa._js
                        field_1941: number;
                        // 855 obf: bootstrap.bbo.aa.maxDistance
                        maxDistance: number;
                        // 855 obf: bootstrap.bbo.aa._kpw
                        field_1661: boolean;
                        // 855 obf: bootstrap.bbo.aa._kpy
                        field_1947: unknown[];
                        // 855 obf: bootstrap.bbo.aa._kqa
                        field_1953: boolean;
                    }) &
                        typeof method_4658
                )(var3, arg8, arg9, arg7);
                var7.field_1953 = false;
                (
                    var3 as typeof var3 & {
                        method_1429: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 855 obf: bootstrap._uus
                                    field_1656: unknown;

                                    // 855 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 855 obf: bootstrap._kpr
                                    field_1943: number;
                                    // 855 obf: bootstrap._kpu
                                    field_1944: number;
                                    // 855 obf: bootstrap._kpt
                                    field_1945: unknown;
                                    // 855 obf: bootstrap._js
                                    field_1941: number;
                                    // 855 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 855 obf: bootstrap.width
                                    width: number;
                                    // 855 obf: bootstrap.length
                                    length: number;

                                    // 855 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap._kat
                                    method_1430: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 855 obf: bootstrap._jzk
                                    field_1669: number;
                                    // 855 obf: bootstrap._kqg
                                    field_1946: Float32Array;
                                    // 855 obf: bootstrap.level
                                    level: unknown;
                                    // 855 obf: bootstrap._uuu
                                    field_1657: boolean;
                                    // 855 obf: bootstrap._uuv
                                    field_1658: number;
                                    // 855 obf: bootstrap._uuw
                                    field_1659: number;

                                    // 855 obf: bootstrap._kah
                                    method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 855 obf: bootstrap._uux
                                    field_1660: unknown;
                                    // 855 obf: bootstrap._kpy
                                    field_1947: number[];
                                }
                            ) => void,
                            arg1: {
                                // 855 obf: bootstrap.bbo.aa._kpi
                                field_1948: unknown;
                                // 855 obf: bootstrap.bbo.aa._kpr
                                field_1943: number;
                                // 855 obf: bootstrap.bbo.aa._kpt
                                field_1945: number;
                                // 855 obf: bootstrap.bbo.aa._kpu
                                field_1944: number;
                                // 855 obf: bootstrap.bbo.aa.level
                                level: number;
                                // 855 obf: bootstrap.bbo.aa.width
                                width: number;
                                // 855 obf: bootstrap.bbo.aa.length
                                length: number;
                                // 855 obf: bootstrap.bbo.aa._js
                                field_1941: number;
                                // 855 obf: bootstrap.bbo.aa.maxDistance
                                maxDistance: number;
                                // 855 obf: bootstrap.bbo.aa._kpw
                                field_1661: boolean;
                                // 855 obf: bootstrap.bbo.aa._kpy
                                field_1947: unknown[];
                                // 855 obf: bootstrap.bbo.aa._kqa
                                field_1953: boolean;
                            }
                        ) => void;
                    }
                ).method_1429(method_4659, var7);
            } else if (arg6 === SoundShape.field_1698) {
                const var8: {
                    // 855 obf: bootstrap.bbo.aa._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.aa._kpr
                    field_1943: number;
                    // 855 obf: bootstrap.bbo.aa._kpt
                    field_1945: number;
                    // 855 obf: bootstrap.bbo.aa._kpu
                    field_1944: number;
                    // 855 obf: bootstrap.bbo.aa.level
                    level: number;
                    // 855 obf: bootstrap.bbo.aa.width
                    width: number;
                    // 855 obf: bootstrap.bbo.aa.length
                    length: number;
                    // 855 obf: bootstrap.bbo.aa._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.aa.maxDistance
                    maxDistance: number;
                    // 855 obf: bootstrap.bbo.aa._kpw
                    field_1661: boolean;
                    // 855 obf: bootstrap.bbo.aa._kpy
                    field_1947: unknown[];
                    // 855 obf: bootstrap.bbo.aa._kqa
                    field_1953: boolean;
                } = new (
                    method_4658 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 855 obf: bootstrap.bbo.aa._kpi
                        field_1948: unknown;
                        // 855 obf: bootstrap.bbo.aa._kpr
                        field_1943: number;
                        // 855 obf: bootstrap.bbo.aa._kpt
                        field_1945: number;
                        // 855 obf: bootstrap.bbo.aa._kpu
                        field_1944: number;
                        // 855 obf: bootstrap.bbo.aa.level
                        level: number;
                        // 855 obf: bootstrap.bbo.aa.width
                        width: number;
                        // 855 obf: bootstrap.bbo.aa.length
                        length: number;
                        // 855 obf: bootstrap.bbo.aa._js
                        field_1941: number;
                        // 855 obf: bootstrap.bbo.aa.maxDistance
                        maxDistance: number;
                        // 855 obf: bootstrap.bbo.aa._kpw
                        field_1661: boolean;
                        // 855 obf: bootstrap.bbo.aa._kpy
                        field_1947: unknown[];
                        // 855 obf: bootstrap.bbo.aa._kqa
                        field_1953: boolean;
                    }) &
                        typeof method_4658
                )(var3, arg8, arg9, arg7);
                var8.field_1661 = false;
                (
                    var3 as typeof var3 & {
                        method_1429: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 855 obf: bootstrap._kpi
                                    field_1948: { method_1478: () => { type: number } };
                                    // 855 obf: bootstrap._uus
                                    field_1656: unknown;

                                    // 855 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap._kat
                                    method_1430: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 855 obf: bootstrap._js
                                    field_1941: unknown;
                                    // 855 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 855 obf: bootstrap._jzk
                                    field_1669: number;
                                    // 855 obf: bootstrap._kqh
                                    field_1949: Float32Array;
                                    // 855 obf: bootstrap._kqi
                                    field_1950: Float32Array;
                                    // 855 obf: bootstrap._kqk
                                    field_1951: Float32Array;
                                    // 855 obf: bootstrap._kqm
                                    field_1952: Float32Array;
                                    // 855 obf: bootstrap.level
                                    level: unknown;
                                    // 855 obf: bootstrap._uuu
                                    field_1657: boolean;
                                    // 855 obf: bootstrap._uuv
                                    field_1658: number;
                                    // 855 obf: bootstrap._uuw
                                    field_1659: number;

                                    // 855 obf: bootstrap._kah
                                    method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 855 obf: bootstrap._uux
                                    field_1660: unknown;
                                    // 855 obf: bootstrap._kqa
                                    field_1953: boolean;

                                    // 855 obf: bootstrap._kaf
                                    method_1431: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 855 obf: bootstrap._kpy
                                    field_1947: number[];
                                }
                            ) => void,
                            arg1: {
                                // 855 obf: bootstrap.bbo.aa._kpi
                                field_1948: unknown;
                                // 855 obf: bootstrap.bbo.aa._kpr
                                field_1943: number;
                                // 855 obf: bootstrap.bbo.aa._kpt
                                field_1945: number;
                                // 855 obf: bootstrap.bbo.aa._kpu
                                field_1944: number;
                                // 855 obf: bootstrap.bbo.aa.level
                                level: number;
                                // 855 obf: bootstrap.bbo.aa.width
                                width: number;
                                // 855 obf: bootstrap.bbo.aa.length
                                length: number;
                                // 855 obf: bootstrap.bbo.aa._js
                                field_1941: number;
                                // 855 obf: bootstrap.bbo.aa.maxDistance
                                maxDistance: number;
                                // 855 obf: bootstrap.bbo.aa._kpw
                                field_1661: boolean;
                                // 855 obf: bootstrap.bbo.aa._kpy
                                field_1947: unknown[];
                                // 855 obf: bootstrap.bbo.aa._kqa
                                field_1953: boolean;
                            }
                        ) => void;
                    }
                ).method_1429(method_4660, var8);
            } else if (arg6 === SoundShape.field_1699) {
                const var9: {
                    // 855 obf: bootstrap.bbo.aa._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.aa._kpr
                    field_1943: number;
                    // 855 obf: bootstrap.bbo.aa._kpt
                    field_1945: number;
                    // 855 obf: bootstrap.bbo.aa._kpu
                    field_1944: number;
                    // 855 obf: bootstrap.bbo.aa.level
                    level: number;
                    // 855 obf: bootstrap.bbo.aa.width
                    width: number;
                    // 855 obf: bootstrap.bbo.aa.length
                    length: number;
                    // 855 obf: bootstrap.bbo.aa._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.aa.maxDistance
                    maxDistance: number;
                    // 855 obf: bootstrap.bbo.aa._kpw
                    field_1661: boolean;
                    // 855 obf: bootstrap.bbo.aa._kpy
                    field_1947: unknown[];
                    // 855 obf: bootstrap.bbo.aa._kqa
                    field_1953: boolean;
                } = new (
                    method_4658 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 855 obf: bootstrap.bbo.aa._kpi
                        field_1948: unknown;
                        // 855 obf: bootstrap.bbo.aa._kpr
                        field_1943: number;
                        // 855 obf: bootstrap.bbo.aa._kpt
                        field_1945: number;
                        // 855 obf: bootstrap.bbo.aa._kpu
                        field_1944: number;
                        // 855 obf: bootstrap.bbo.aa.level
                        level: number;
                        // 855 obf: bootstrap.bbo.aa.width
                        width: number;
                        // 855 obf: bootstrap.bbo.aa.length
                        length: number;
                        // 855 obf: bootstrap.bbo.aa._js
                        field_1941: number;
                        // 855 obf: bootstrap.bbo.aa.maxDistance
                        maxDistance: number;
                        // 855 obf: bootstrap.bbo.aa._kpw
                        field_1661: boolean;
                        // 855 obf: bootstrap.bbo.aa._kpy
                        field_1947: unknown[];
                        // 855 obf: bootstrap.bbo.aa._kqa
                        field_1953: boolean;
                    }) &
                        typeof method_4658
                )(var3, arg8, arg9, arg7);
                var9.field_1953 = false;
                var9.field_1661 = false;
                (
                    var3 as typeof var3 & {
                        method_1429: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 855 obf: bootstrap._uus
                                    field_1656: unknown;

                                    // 855 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 855 obf: bootstrap._kpr
                                    field_1943: number;
                                    // 855 obf: bootstrap._kpu
                                    field_1944: number;
                                    // 855 obf: bootstrap._kpt
                                    field_1945: unknown;
                                    // 855 obf: bootstrap._js
                                    field_1941: number;
                                    // 855 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 855 obf: bootstrap.width
                                    width: number;
                                    // 855 obf: bootstrap.length
                                    length: number;

                                    // 855 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 855 obf: bootstrap._kat
                                    method_1430: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 855 obf: bootstrap._jzk
                                    field_1669: number;
                                    // 855 obf: bootstrap._kqg
                                    field_1946: Float32Array;
                                    // 855 obf: bootstrap.level
                                    level: unknown;
                                    // 855 obf: bootstrap._uuu
                                    field_1657: boolean;
                                    // 855 obf: bootstrap._uuv
                                    field_1658: number;
                                    // 855 obf: bootstrap._uuw
                                    field_1659: number;

                                    // 855 obf: bootstrap._kah
                                    method_1432: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 855 obf: bootstrap._uux
                                    field_1660: unknown;
                                    // 855 obf: bootstrap._kpy
                                    field_1947: number[];
                                }
                            ) => void,
                            arg1: {
                                // 855 obf: bootstrap.bbo.aa._kpi
                                field_1948: unknown;
                                // 855 obf: bootstrap.bbo.aa._kpr
                                field_1943: number;
                                // 855 obf: bootstrap.bbo.aa._kpt
                                field_1945: number;
                                // 855 obf: bootstrap.bbo.aa._kpu
                                field_1944: number;
                                // 855 obf: bootstrap.bbo.aa.level
                                level: number;
                                // 855 obf: bootstrap.bbo.aa.width
                                width: number;
                                // 855 obf: bootstrap.bbo.aa.length
                                length: number;
                                // 855 obf: bootstrap.bbo.aa._js
                                field_1941: number;
                                // 855 obf: bootstrap.bbo.aa.maxDistance
                                maxDistance: number;
                                // 855 obf: bootstrap.bbo.aa._kpw
                                field_1661: boolean;
                                // 855 obf: bootstrap.bbo.aa._kpy
                                field_1947: unknown[];
                                // 855 obf: bootstrap.bbo.aa._kqa
                                field_1953: boolean;
                            }
                        ) => void;
                    }
                ).method_1429(method_4659, var9);
            }
        }
        (var3 as typeof var3 & { method_1418: (arg0: number) => void }).method_1418(arg3 / 255);
        (var3 as typeof var3 & { method_1479: (arg0: number) => void }).method_1479(arg10 / 255);
        (var3 as typeof var3 & { method_1475: (arg0: boolean, arg1: number) => void }).method_1475(
            arg2 > 1 || arg2 < 0,
            arg2 > 0 ? arg2 - 1 : arg2
        );
        (
            var3 as typeof var3 & {
                method_1477: (arg0: {
                    // 855 obf: bootstrap.bbo.c._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.c._kpk
                    field_1954: {
                        method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1658: (
                            arg0: unknown,
                            arg1: {
                                field_1942: unknown;
                                method_1487: (arg0: number, arg1: boolean) => void;
                                method_1480: (arg0: {
                                    method_1657: unknown;
                                    method_1658: unknown;
                                    method_1659: unknown;
                                    method_1660: unknown;
                                    method_1661: unknown;
                                    method_1662: unknown;
                                    method_1663: unknown;
                                    method_1664: unknown;
                                    method_1665: unknown;
                                    method_1666: unknown;
                                    method_1667: unknown;
                                    method_1668: unknown;
                                    method_1669: unknown;
                                    method_1670: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1671: unknown;
                                    method_1672: unknown;
                                    method_1409: unknown;
                                    service: unknown;
                                    method_1673: unknown;
                                    method_1674: unknown;
                                    method_1675: unknown;
                                    method_1676: unknown;
                                    method_1677: unknown;
                                    method_1678: unknown;
                                    method_1679: unknown;
                                    method_1680: unknown;
                                    method_1681: unknown;
                                    method_1682: unknown;
                                    method_1683: unknown;
                                    method_1684: unknown;
                                    method_1685: unknown;
                                    method_1686: unknown;
                                    method_1687: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1478: () => { type: unknown };
                                method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                method_1488: () => unknown;
                                start: () => void;
                                method_1471: () => number;
                                method_1422: () => void;
                                method_1485: () => void;
                                method_1489: () => void;
                                method_1490: () => void;
                                method_1407: () => void;
                                method_1486: () => void;
                                method_1483: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1659: (arg0: unknown) => undefined;
                        method_1660: (arg0: unknown) => undefined;
                        method_1661: (arg0: unknown) => undefined;
                        method_1662: () => void;
                        method_1663: (arg0: boolean) => void;
                        method_1664: () => void;
                        method_1665: () => void;
                        method_1666: () => void;
                        method_1667: () => void;
                        method_1668: () => void;
                        method_1669: () => void;
                        method_1670: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1671: (arg0: unknown, arg1: number) => void;
                        method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1409: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 855 obf: bootstrap._jw
                                ready: () => unknown;

                                // 855 obf: bootstrap._ktt
                                method_1513: (arg0: Float32Array) => void;

                                // 855 obf: bootstrap._kts
                                method_1512: (arg0: Float32Array) => void;

                                // 855 obf: bootstrap._kuc
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1673: (arg0: number, arg1?: boolean) => void;
                        method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
                        method_1675: (arg0?: {
                            method_1478: () => { is3D: unknown; maxDistance: unknown };
                            method_229: () => unknown;
                            field_1942: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1676: (arg0: number) => void;
                        method_1677: (arg0: boolean) => void;
                        method_1678: (arg0: boolean) => undefined;
                        method_1679: (arg0?: number[]) => undefined;
                        method_1680: (arg0: number) => undefined;
                        method_1681: (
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
                        method_1682: (arg0: number, arg1: number) => undefined;
                        method_1683: (arg0: number, arg1?: number) => undefined;
                        method_1684: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1659: (arg0: unknown) => unknown;
                                method_1660: (arg0: unknown) => unknown;
                                method_1661: (arg0: unknown) => unknown;
                                method_1662: () => unknown;
                                method_1663: (arg0: unknown) => unknown;
                                method_1664: () => unknown;
                                method_1665: () => unknown;
                                method_1666: () => unknown;
                                method_1667: () => unknown;
                                method_1668: () => unknown;
                                method_1669: () => unknown;
                                method_1670: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1671: (arg0: unknown, arg1: unknown) => unknown;
                                method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1409: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1674: (arg0?: unknown) => unknown;
                                method_1675: (arg0?: unknown) => unknown;
                                method_1676: (arg0: unknown) => unknown;
                                method_1677: (arg0: unknown) => unknown;
                                method_1678: (arg0: unknown) => unknown;
                                method_1679: (arg0?: unknown) => unknown;
                                method_1680: (arg0: unknown) => unknown;
                                method_1681: (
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
                                method_1682: (arg0: unknown, arg1: unknown) => unknown;
                                method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1684: (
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
                                method_1685: (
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
                                method_1686: (arg0: unknown) => unknown;
                                method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1685: (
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
                        method_1686: (
                            arg0:
                                | {
                                      method_1480: (arg0: {
                                          method_1657: unknown;
                                          method_1658: unknown;
                                          method_1659: unknown;
                                          method_1660: unknown;
                                          method_1661: unknown;
                                          method_1662: unknown;
                                          method_1663: unknown;
                                          method_1664: unknown;
                                          method_1665: unknown;
                                          method_1666: unknown;
                                          method_1667: unknown;
                                          method_1668: unknown;
                                          method_1669: unknown;
                                          method_1670: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1671: unknown;
                                          method_1672: unknown;
                                          method_1409: unknown;
                                          service: unknown;
                                          method_1673: unknown;
                                          method_1674: unknown;
                                          method_1675: unknown;
                                          method_1676: unknown;
                                          method_1677: unknown;
                                          method_1678: unknown;
                                          method_1679: unknown;
                                          method_1680: unknown;
                                          method_1681: unknown;
                                          method_1682: unknown;
                                          method_1683: unknown;
                                          method_1684: unknown;
                                          method_1685: unknown;
                                          method_1686: unknown;
                                          method_1687: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1478: () => { type: unknown };
                                      method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                      field_1942: unknown;
                                      method_1488: () => unknown;
                                      start: () => void;
                                      method_1471: () => number;
                                      method_1422: () => void;
                                      method_1485: () => void;
                                      method_1489: () => void;
                                      method_1490: () => void;
                                      method_1407: () => void;
                                      method_1486: () => void;
                                      method_1483: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 855 obf: bootstrap.bbo.c.type
                    type: unknown;
                    // 855 obf: bootstrap.bbo.c._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1477(
            new (
                method_4675 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 855 obf: bootstrap.bbo.c._kpi
                    field_1948: unknown;
                    // 855 obf: bootstrap.bbo.c._kpk
                    field_1954: {
                        method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1658: (
                            arg0: unknown,
                            arg1: {
                                field_1942: unknown;
                                method_1487: (arg0: number, arg1: boolean) => void;
                                method_1480: (arg0: {
                                    method_1657: unknown;
                                    method_1658: unknown;
                                    method_1659: unknown;
                                    method_1660: unknown;
                                    method_1661: unknown;
                                    method_1662: unknown;
                                    method_1663: unknown;
                                    method_1664: unknown;
                                    method_1665: unknown;
                                    method_1666: unknown;
                                    method_1667: unknown;
                                    method_1668: unknown;
                                    method_1669: unknown;
                                    method_1670: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1671: unknown;
                                    method_1672: unknown;
                                    method_1409: unknown;
                                    service: unknown;
                                    method_1673: unknown;
                                    method_1674: unknown;
                                    method_1675: unknown;
                                    method_1676: unknown;
                                    method_1677: unknown;
                                    method_1678: unknown;
                                    method_1679: unknown;
                                    method_1680: unknown;
                                    method_1681: unknown;
                                    method_1682: unknown;
                                    method_1683: unknown;
                                    method_1684: unknown;
                                    method_1685: unknown;
                                    method_1686: unknown;
                                    method_1687: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1478: () => { type: unknown };
                                method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                method_1488: () => unknown;
                                start: () => void;
                                method_1471: () => number;
                                method_1422: () => void;
                                method_1485: () => void;
                                method_1489: () => void;
                                method_1490: () => void;
                                method_1407: () => void;
                                method_1486: () => void;
                                method_1483: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1659: (arg0: unknown) => undefined;
                        method_1660: (arg0: unknown) => undefined;
                        method_1661: (arg0: unknown) => undefined;
                        method_1662: () => void;
                        method_1663: (arg0: boolean) => void;
                        method_1664: () => void;
                        method_1665: () => void;
                        method_1666: () => void;
                        method_1667: () => void;
                        method_1668: () => void;
                        method_1669: () => void;
                        method_1670: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1671: (arg0: unknown, arg1: number) => void;
                        method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1409: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 855 obf: bootstrap._jw
                                ready: () => unknown;

                                // 855 obf: bootstrap._ktt
                                method_1513: (arg0: Float32Array) => void;

                                // 855 obf: bootstrap._kts
                                method_1512: (arg0: Float32Array) => void;

                                // 855 obf: bootstrap._kuc
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1673: (arg0: number, arg1?: boolean) => void;
                        method_1674: (arg0?: { method_1478: () => { type: unknown }; method_1422: () => void }) => undefined;
                        method_1675: (arg0?: {
                            method_1478: () => { is3D: unknown; maxDistance: unknown };
                            method_229: () => unknown;
                            field_1942: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1676: (arg0: number) => void;
                        method_1677: (arg0: boolean) => void;
                        method_1678: (arg0: boolean) => undefined;
                        method_1679: (arg0?: number[]) => undefined;
                        method_1680: (arg0: number) => undefined;
                        method_1681: (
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
                        method_1682: (arg0: number, arg1: number) => undefined;
                        method_1683: (arg0: number, arg1?: number) => undefined;
                        method_1684: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1657: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1658: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1659: (arg0: unknown) => unknown;
                                method_1660: (arg0: unknown) => unknown;
                                method_1661: (arg0: unknown) => unknown;
                                method_1662: () => unknown;
                                method_1663: (arg0: unknown) => unknown;
                                method_1664: () => unknown;
                                method_1665: () => unknown;
                                method_1666: () => unknown;
                                method_1667: () => unknown;
                                method_1668: () => unknown;
                                method_1669: () => unknown;
                                method_1670: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1671: (arg0: unknown, arg1: unknown) => unknown;
                                method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1409: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1673: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1674: (arg0?: unknown) => unknown;
                                method_1675: (arg0?: unknown) => unknown;
                                method_1676: (arg0: unknown) => unknown;
                                method_1677: (arg0: unknown) => unknown;
                                method_1678: (arg0: unknown) => unknown;
                                method_1679: (arg0?: unknown) => unknown;
                                method_1680: (arg0: unknown) => unknown;
                                method_1681: (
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
                                method_1682: (arg0: unknown, arg1: unknown) => unknown;
                                method_1683: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1684: (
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
                                method_1685: (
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
                                method_1686: (arg0: unknown) => unknown;
                                method_1687: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1685: (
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
                        method_1686: (
                            arg0:
                                | {
                                      method_1480: (arg0: {
                                          method_1657: unknown;
                                          method_1658: unknown;
                                          method_1659: unknown;
                                          method_1660: unknown;
                                          method_1661: unknown;
                                          method_1662: unknown;
                                          method_1663: unknown;
                                          method_1664: unknown;
                                          method_1665: unknown;
                                          method_1666: unknown;
                                          method_1667: unknown;
                                          method_1668: unknown;
                                          method_1669: unknown;
                                          method_1670: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1671: unknown;
                                          method_1672: unknown;
                                          method_1409: unknown;
                                          service: unknown;
                                          method_1673: unknown;
                                          method_1674: unknown;
                                          method_1675: unknown;
                                          method_1676: unknown;
                                          method_1677: unknown;
                                          method_1678: unknown;
                                          method_1679: unknown;
                                          method_1680: unknown;
                                          method_1681: unknown;
                                          method_1682: unknown;
                                          method_1683: unknown;
                                          method_1684: unknown;
                                          method_1685: unknown;
                                          method_1686: unknown;
                                          method_1687: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1478: () => { type: unknown };
                                      method_1424: () => { method_1493: unknown } | { method_1472: unknown };
                                      field_1942: unknown;
                                      method_1488: () => unknown;
                                      start: () => void;
                                      method_1471: () => number;
                                      method_1422: () => void;
                                      method_1485: () => void;
                                      method_1489: () => void;
                                      method_1490: () => void;
                                      method_1407: () => void;
                                      method_1486: () => void;
                                      method_1483: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 855 obf: bootstrap.bbo.c.type
                    type: unknown;
                    // 855 obf: bootstrap.bbo.c._js
                    field_1941: number;
                    // 855 obf: bootstrap.bbo.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4675
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 855 obf: bootstrap.bbo._kqe
    static method_1685(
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
        if (!field_5558) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1684 as ((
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
            ) => { method_1471: () => number } | undefined) &
                typeof SoundSystem.method_1684
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1487: (arg0: number | undefined, arg1: boolean) => void }).method_1487(arg10, false);
            }
            (method_4661 as ((arg0: typeof var1) => void) & typeof method_4661)(var1);
        }
    }

    // 855 obf: bootstrap.bbo._kqq
    static readonly method_1686: (
        arg0:
            | {
                  // 855 obf: bootstrap._qii
                  method_1480: (arg0: {
                      method_1657: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1658: (
                          arg0: unknown,
                          arg1: {
                              field_1942: unknown;
                              method_1487: (arg0: unknown, arg1: unknown) => unknown;
                              method_1480: unknown;
                              method_1478: () => unknown;
                              method_1424: () => unknown;
                              method_1488: () => unknown;
                              start: () => unknown;
                              method_1471: () => unknown;
                              method_1422: () => unknown;
                              method_1485: () => unknown;
                              method_1489: () => unknown;
                              method_1490: () => unknown;
                              method_1407: () => unknown;
                              method_1486: () => unknown;
                              method_1483: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1659: (arg0: unknown) => undefined;
                      method_1660: (arg0: unknown) => undefined;
                      method_1661: (arg0: unknown) => undefined;
                      method_1662: () => void;
                      method_1663: (arg0: boolean) => void;
                      method_1664: () => void;
                      method_1665: () => void;
                      method_1666: () => void;
                      method_1667: () => void;
                      method_1668: () => void;
                      method_1669: () => void;
                      method_1670: () => void;
                      method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1671: (arg0: unknown, arg1: number) => void;
                      method_1672: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1409: (arg0?: unknown) => void;
                      service: (
                          arg0: {
                              ready: () => unknown;
                              method_1513: (arg0: unknown) => unknown;
                              method_1512: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1673: (arg0: number, arg1?: boolean) => void;
                      method_1674: (arg0?: SoundInstance) => undefined;
                      method_1675: (arg0?: {
                          method_1478: () => unknown;
                          method_229: () => unknown;
                          field_1942: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1676: (arg0: number) => void;
                      method_1677: (arg0: boolean) => void;
                      method_1678: (arg0: boolean) => undefined;
                      method_1679: (arg0?: number[]) => undefined;
                      method_1680: (arg0: number) => undefined;
                      method_1681: (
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
                      method_1682: (arg0: number, arg1: number) => undefined;
                      method_1683: (arg0: number, arg1?: number) => undefined;
                      method_1684: (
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
                      method_1685: (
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
                      method_1686: (arg0: unknown) => undefined;
                      method_1687: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  }) => void;

                  // 855 obf: bootstrap._qie
                  method_1478: () => { type: number };

                  // 855 obf: bootstrap._qhr
                  method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };
                  // 855 obf: bootstrap._knl
                  field_1942: unknown;

                  // 855 obf: bootstrap._qja
                  method_1488: () => unknown;

                  // 855 obf: bootstrap.start
                  start: () => void;

                  // 855 obf: bootstrap._btu
                  method_1471: () => number;

                  // 855 obf: bootstrap._qir
                  method_1422: () => void;

                  // 855 obf: bootstrap._qit
                  method_1485: () => void;

                  // 855 obf: bootstrap._qjb
                  method_1489: () => void;

                  // 855 obf: bootstrap._qjc
                  method_1490: () => void;

                  // 855 obf: bootstrap._bub
                  method_1407: () => void;

                  // 855 obf: bootstrap._qiv
                  method_1486: () => void;

                  // 855 obf: bootstrap._qin
                  method_1483: () => unknown;
              }
            | undefined
    ) => void = method_4661;

    // 855 obf: bootstrap.bbo._kqr
    static method_1687(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5558) {
            return;
        }
        let var1:
            | typeof field_5575
            | (
                  | {
                        method_1478: () => { type: number };
                        method_1424: () => { method_1493: () => unknown } | { method_1493: () => number } | { method_1472: () => boolean };
                        field_1942: unknown;
                        method_1488: () => unknown;
                        start: () => void;
                        method_1471: () => number;
                        method_1422: () => void;
                        method_1485: () => void;
                        method_1489: () => void;
                        method_1490: () => void;
                        method_1407: () => void;
                        method_1486: () => void;
                        method_1483: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5574;
        } else {
            var1 = field_5575;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1471();
            const var5 = (
                var3 as { method_1471: () => number; method_1423: (arg0: { method_1492: () => { method_1471: unknown } }) => void } & {
                    method_1483: () => unknown;
                }
            ).method_1483();
            const var6 = SoundManager.method_1501(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as { method_1471: () => number; method_1423: (arg0: { method_1492: () => { method_1471: unknown } }) => void } & {
                        method_1422: (arg0: number) => void;
                    }
                ).method_1422(0.15);
            }
        }
    }

    // 855 obf: bootstrap.bbo._iu
    static mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}
}

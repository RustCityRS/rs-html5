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

// 822 obf: bootstrap.bgc.ab

// 822 obf: bootstrap.bgc.ab

// 822 obf: bootstrap.bgc.c

// 822 obf: bootstrap.bgc.c

// 822 obf: bootstrap.bgc.T
let method_4637: (arg0: number) => void;
// 822 obf: bootstrap.bgc.ab
let method_4638: {
    // 822 obf: bootstrap.bgc.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 822 obf: bootstrap.bgc.ab._kko
        field_1466: unknown;
        // 822 obf: bootstrap.bgc.ab._kky
        field_1461: number;
        // 822 obf: bootstrap.bgc.ab._kkz
        field_1463: number;
        // 822 obf: bootstrap.bgc.ab._klb
        field_1462: number;
        // 822 obf: bootstrap.bgc.ab.level
        level: number;
        // 822 obf: bootstrap.bgc.ab.width
        width: number;
        // 822 obf: bootstrap.bgc.ab.length
        length: number;
        // 822 obf: bootstrap.bgc.ab._jw
        field_1413: number;
        // 822 obf: bootstrap.bgc.ab.maxDistance
        maxDistance: number;
        // 822 obf: bootstrap.bgc.ab._klc
        field_1343: boolean;
        // 822 obf: bootstrap.bgc.ab._kld
        field_1465: unknown[];
        // 822 obf: bootstrap.bgc.ab._kle
        field_1471: boolean;
    };

    // 822 obf: bootstrap.bgc.ab.<init>
    (
        this: {
            // 822 obf: bootstrap.bgc.ab._kko
            field_1466: unknown;
            // 822 obf: bootstrap.bgc.ab._kky
            field_1461: number;
            // 822 obf: bootstrap.bgc.ab._kkz
            field_1463: number;
            // 822 obf: bootstrap.bgc.ab._klb
            field_1462: number;
            // 822 obf: bootstrap.bgc.ab.level
            level: number;
            // 822 obf: bootstrap.bgc.ab.width
            width: number;
            // 822 obf: bootstrap.bgc.ab.length
            length: number;
            // 822 obf: bootstrap.bgc.ab._jw
            field_1413: number;
            // 822 obf: bootstrap.bgc.ab.maxDistance
            maxDistance: number;
            // 822 obf: bootstrap.bgc.ab._klc
            field_1343: boolean;
            // 822 obf: bootstrap.bgc.ab._kld
            field_1465: unknown[];
            // 822 obf: bootstrap.bgc.ab._kle
            field_1471: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 822 mapped synthetic member
    prototype: object;
};
// 822 obf: bootstrap.bgc.g
let method_4639: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._uhs
        field_1338: unknown;

        // 822 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 822 obf: bootstrap._kky
        field_1461: number;
        // 822 obf: bootstrap._klb
        field_1462: number;
        // 822 obf: bootstrap._kkz
        field_1463: unknown;
        // 822 obf: bootstrap._jw
        field_1413: number;
        // 822 obf: bootstrap.maxDistance
        maxDistance: number;
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.length
        length: number;

        // 822 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 822 obf: bootstrap._jwy
        method_1364: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 822 obf: bootstrap._jvt
        field_1351: number;
        // 822 obf: bootstrap._klj
        field_1464: Float32Array;
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._uhu
        field_1339: boolean;
        // 822 obf: bootstrap._uhw
        field_1340: number;
        // 822 obf: bootstrap._uhx
        field_1341: number;

        // 822 obf: bootstrap._jwo
        method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 822 obf: bootstrap._uhz
        field_1342: unknown;
        // 822 obf: bootstrap._kld
        field_1465: number[];
    }
) => void;
// 822 obf: bootstrap.bgc.a
let method_4640: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._kko
        field_1466: { method_1304: () => { type: number } };
        // 822 obf: bootstrap._uhs
        field_1338: unknown;

        // 822 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 822 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 822 obf: bootstrap._jwy
        method_1364: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 822 obf: bootstrap._jw
        field_1413: unknown;
        // 822 obf: bootstrap.maxDistance
        maxDistance: number;
        // 822 obf: bootstrap._jvt
        field_1351: number;
        // 822 obf: bootstrap._klk
        field_1467: Float32Array;
        // 822 obf: bootstrap._klm
        field_1468: Float32Array;
        // 822 obf: bootstrap._kln
        field_1469: Float32Array;
        // 822 obf: bootstrap._klo
        field_1470: Float32Array;
        // 822 obf: bootstrap.level
        level: unknown;
        // 822 obf: bootstrap._uhu
        field_1339: boolean;
        // 822 obf: bootstrap._uhw
        field_1340: number;
        // 822 obf: bootstrap._uhx
        field_1341: number;

        // 822 obf: bootstrap._jwo
        method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 822 obf: bootstrap._uhz
        field_1342: unknown;
        // 822 obf: bootstrap._kle
        field_1471: boolean;

        // 822 obf: bootstrap._jwn
        method_1365: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 822 obf: bootstrap._kld
        field_1465: number[];
    }
) => void;
// 822 obf: bootstrap.bgc.m
let method_4641: (
    arg0:
        | {
              // 822 obf: bootstrap._pyt
              method_1307: (arg0: {
                  method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1472: (
                      arg0: unknown,
                      arg1: {
                          field_1459: unknown;
                          method_1319: (arg0: unknown, arg1: unknown) => unknown;
                          method_1307: unknown;
                          method_1304: () => unknown;
                          method_1296: () => unknown;
                          method_1320: () => unknown;
                          start: () => unknown;
                          method_1294: () => unknown;
                          method_1312: () => unknown;
                          method_1314: () => unknown;
                          method_1321: () => unknown;
                          method_1322: () => unknown;
                          method_1316: () => unknown;
                          method_1315: () => unknown;
                          method_1310: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1473: (arg0: unknown) => undefined;
                  method_1474: (arg0: unknown) => undefined;
                  method_1475: (arg0: unknown) => undefined;
                  method_1476: () => void;
                  method_1477: (arg0: boolean) => void;
                  method_1478: () => void;
                  method_1479: () => void;
                  method_1480: () => void;
                  method_1481: () => void;
                  method_1482: () => void;
                  method_1483: () => void;
                  method_1484: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1485: (arg0: unknown, arg1: number) => void;
                  method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1352: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_698: (arg0: unknown) => unknown;
                          method_697: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1487: (arg0: number, arg1?: boolean) => void;
                  method_1488: (arg0?: SoundInstance) => undefined;
                  method_1489: (arg0?: {
                      method_1304: () => unknown;
                      method_347: () => unknown;
                      field_1459: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1490: (arg0: number) => void;
                  method_1491: (arg0: boolean) => void;
                  method_1492: (arg0: boolean) => undefined;
                  method_1493: (arg0?: number[]) => undefined;
                  method_1494: (arg0: number) => undefined;
                  method_1495: (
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
                  method_1496: (arg0: number, arg1: number) => undefined;
                  method_1497: (arg0: number, arg1?: number) => undefined;
                  method_1498: (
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
                  method_1499: (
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
                  method_1500: (arg0: unknown) => undefined;
                  method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 822 obf: bootstrap._pyo
              method_1304: () => { type: number };

              // 822 obf: bootstrap._pya
              method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };
              // 822 obf: bootstrap._kiv
              field_1459: unknown;

              // 822 obf: bootstrap._pzo
              method_1320: () => unknown;

              // 822 obf: bootstrap.start
              start: () => void;

              // 822 obf: bootstrap._bue
              method_1294: () => number;

              // 822 obf: bootstrap._pzd
              method_1312: () => void;

              // 822 obf: bootstrap._pzg
              method_1314: () => void;

              // 822 obf: bootstrap._pzp
              method_1321: () => void;

              // 822 obf: bootstrap._pzq
              method_1322: () => void;

              // 822 obf: bootstrap._bul
              method_1316: () => void;

              // 822 obf: bootstrap._pzh
              method_1315: () => void;

              // 822 obf: bootstrap._pyz
              method_1310: () => unknown;
          }
        | undefined
) => void;

// Candidate method: _bg = init
// Candidate method: _kiw = startGroup
// Candidate method: _kiy = stopGroup
// Candidate method: _kjo = setMixBussLevel
// Candidate method: _kks = preloadSong
// Candidate method: _kku = stopSong
// Candidate method: _kkw = playJingle
// Candidate method: _kli = playSound

// 822 obf: bootstrap.bgc.O
let field_5362 = false;
// 822 obf: bootstrap.bgc.R
let field_5363 = true;
// 822 obf: bootstrap.bgc.F
let field_5364 = false;
// 822 obf: bootstrap.bgc.J
let field_5365 = false;
// 822 obf: bootstrap.bgc.B
let field_5366 = false;
// 822 obf: bootstrap.bgc.k
let field_5367 = false;
// 822 obf: bootstrap.bgc.n
let field_5368 = false;
// 822 obf: bootstrap.bgc.h
let field_5369 = false;
// 822 obf: bootstrap.bgc.ad
let field_5370 = false;
// 822 obf: bootstrap.bgc.ai
let field_5371 = false;
// 822 obf: bootstrap.bgc.z
let field_5372 = false;
// 822 obf: bootstrap.bgc.y
let method_4642: (arg0: unknown) => unknown;
// 822 obf: bootstrap.bgc.A
let method_4643: (arg0: unknown) => unknown;
// 822 obf: bootstrap.bgc.W
const field_5373: unknown[] = [];
// 822 obf: bootstrap.bgc.j
let field_5374 = false;
// 822 obf: bootstrap.bgc.o
let field_5375: { method_1294: () => number } | undefined;
// 822 obf: bootstrap.bgc.U
let field_5376: number;
// 822 obf: bootstrap.bgc.ae
let field_5377: number;
// 822 obf: bootstrap.bgc.D
let field_5378 = 4e3;
// 822 obf: bootstrap.bgc.b
let field_5379 = 2;
// 822 obf: bootstrap.bgc.v
let field_5380 = 7 * MapConstants.field_1133;
// 822 obf: bootstrap.bgc.ag
let field_5381 = 15 * MapConstants.field_1133;
// 822 obf: bootstrap.bgc.Z
let field_5382 = false;
// 822 obf: bootstrap.bgc.P
let field_5383:
    | {
          method_1294: () => number;
          method_1296: () => { method_1333: () => unknown } | { method_1333: () => number };
          start: () => void;
          method_1312: () => void;
      }
    | null
    | undefined = null;
// 822 obf: bootstrap.bgc.H
let field_5384 = false;

// 822 obf: bootstrap.bgc.Y
const field_5385 = new Float32Array(3);
// 822 obf: bootstrap.bgc.af
let field_5386 = 32;
// 822 obf: bootstrap.bgc.M
let field_5387 = 0;
// 822 obf: bootstrap.bgc.i
const field_5388: (
    | {
          method_1304: () => { type: number };
          method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };
          field_1459: unknown;
          method_1320: () => unknown;
          start: () => void;
          method_1294: () => number;
          method_1312: () => void;
          method_1314: () => void;
          method_1321: () => void;
          method_1322: () => void;
          method_1316: () => void;
          method_1315: () => void;
          method_1310: () => unknown;
      }
    | undefined
)[] = [];
// 822 obf: bootstrap.bgc.C
const field_5389: { method_1294: () => number; method_1311: (arg0: { method_1332: () => { method_1294: unknown } }) => void }[] = [];
// 822 obf: bootstrap.bgc.e
const field_5390: ({ field_1473: { method_1316: () => void; method_1333: () => number } | undefined; field_1474: boolean } | undefined)[] =
    [];
// 822 obf: bootstrap.bgc.Q
let field_5391: Float32Array | undefined = undefined;
// 822 obf: bootstrap.bgc.aa
let field_5392: ClientOptions;
// 822 obf: bootstrap.bgc.G
let field_5393: Float32Array;
// 822 obf: bootstrap.bgc.u
let field_5394:
    | {
          // 822 obf: bootstrap._gxd
          field_1460: unknown;
          // 822 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 822 obf: bootstrap.bgc.t
let field_5395: Float32Array;
// 822 obf: bootstrap.bgc.S
let field_5396: Float32Array;
// 822 obf: bootstrap.bgc.I
let field_5397: LRUCache;
// 822 obf: bootstrap.bgc.r
let field_5398 = -1;
// 822 obf: bootstrap.bgc.K
let field_5399 = true;

// 822 obf: bootstrap.bgc.q
const method_4644 = (): void => {
    SoundManager.addBuss(BussType.field_1433, undefined, 0.5, {
        field_1333: field_5392.field_1046,
        method_1334: field_5392.field_1046.getValue,
        field_1334: 255
    });
    SoundManager.addBuss(BussType.field_1434, undefined, 1, {
        field_1333: field_5392.field_1049,
        method_1334: field_5392.field_1049.getValue,
        field_1334: 255
    });
    SoundManager.addBuss(BussType.field_1435, undefined, 1, {
        field_1333: field_5392.field_1050,
        method_1334: field_5392.field_1050.getValue,
        field_1334: 255
    });
    SoundManager.addBuss(BussType.field_1436, undefined, 0.8, {
        field_1333: field_5392.field_1047,
        method_1334: field_5392.field_1047.getValue,
        field_1334: 255
    });
    SoundManager.addBuss(BussType.field_1437, undefined, 1, {
        field_1333: field_5392.field_1048,
        method_1334: field_5392.field_1048.getValue,
        field_1334: 255
    });
    SoundManager.addBuss(SubBussType.field_1439, BussType.field_1434, 1);
    SoundManager.addBuss(SubBussType.field_1440, BussType.field_1437, 1);
    SoundManager.addBuss(SubBussType.field_1438, BussType.field_1433, 1);
    SoundManager.addBuss(SubBussType.field_1441, BussType.field_1433, 1);
    SoundManager.addBuss(SubBussType.field_1442, BussType.field_1433, 1);
    SoundManager.addBuss(SubBussType.field_1443, BussType.field_1433, 1);
    SoundManager.addBuss(SubBussType.field_1444, BussType.field_1433, 1);
    SoundManager.addBuss(SubBussType.field_1445, BussType.field_1436, 1);
    SoundManager.addBuss(SubBussType.field_1447, SubBussType.field_1445, 1);
    SoundManager.addBuss(SubBussType.field_1446, SubBussType.field_1445, 1);
    (SoundManager.method_1328(SubBussType.field_1439) as { method_1340: (arg0: number) => void }).method_1340(0.75);
    (SoundManager.method_1328(SubBussType.field_1440) as { method_1340: (arg0: number) => void }).method_1340(0.5);
};

// 822 obf: bootstrap.bgc.s
const method_4645 = (
    arg0:
        | {
              // 822 obf: bootstrap._gxd
              field_1460: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_226 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5385) => number[]) & typeof vec3.method_226)(
        arg0!.field_1460 as number[],
        arg1,
        field_5385
    );
    const var1 = arg2 * MapConstants.field_1133;
    if ((vec3.length as ((arg0: typeof field_5385) => number) & typeof vec3.length)(field_5385) > var1) {
        return false;
    }
    return true;
};

// 822 obf: bootstrap.bgc.x
const method_4646 = (arg0: { method_1332: () => { method_1294: () => number } }) => {
    for (let var1 = 0; var1 < field_5389.length; var1++) {
        const var2 = field_5389[var1];
        if (var2.method_1294() === SoundInstanceState.field_1059) {
            var2.method_1311(arg0);
            return var2;
        }
    }
    if (field_5389.length >= field_5386) {
        return undefined;
    }
    const var3 = arg0.method_1332();
    field_5389.push(var3 as { method_1294: () => number; method_1311: (arg0: { method_1332: () => { method_1294: unknown } }) => void });
    return var3;
};

// 822 obf: bootstrap.bgc.N
const method_4647 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1328(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1350: () => number }).method_1350() > 0.01;
    }
    return false;
};

// 822 obf: bootstrap.bgc.L
const method_4648 = (arg0: number, arg1: boolean) => {
    const var1 = field_5397.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5390.length; var2++) {
            if (field_5390[var2]!.field_1473!.method_1333() === arg0 && field_5390[var2]!.field_1474 === arg1) {
                return field_5390[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 822 obf: bootstrap.bgc.T
method_4637 = (arg0: number) => {
    if (!field_5372) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4650(arg0, false);
};

// 822 obf: bootstrap.bgc.E
const method_4650 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5399) {
        return undefined;
    }
    let var1 = method_4648(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_597;
        } else {
            var2 = Js5Archive.field_573;
        }
        var1 = SoundManager.method_1398(Js5ResourceProvider, var2, arg0, method_4651, arg1) as
            { field_1473: { method_1316: () => void; method_1333: () => number } | undefined; field_1474: boolean } | undefined;
        var1 = {
            field_1473: var1,
            field_1474: arg1
        };
        (field_5390.push as ((arg0: typeof var1) => number) & typeof field_5390.push)(var1);
    }
    return var1;
};

// 822 obf: bootstrap.bgc.ah
const method_4651 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5390.length; var1++) {
        if (field_5390[var1]!.field_1473 === arg0) {
            field_5390.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5397.put as ((arg0: { field_1473: unknown; field_1474: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5397.put
        )(
            {
                field_1473: arg0,
                field_1474: arg3
            },
            arg1,
            arg2
        );
    }
};

// 822 obf: bootstrap.bgc.d
const method_4652 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5388.length; var1++) {
        if ((field_5388[var1]!.method_1296() as ({ method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean }) & { method_1333: () => number }).method_1333() === arg0 && (field_5388[var1]!.method_1296() as ({ method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean }) & { method_1295: () => boolean }).method_1295() === arg1 && field_5388[var1] !== field_5383) {
            return true;
        }
    }
    return false;
};

// 822 obf: bootstrap.bgc.X
const method_4653 = (arg0: number) => {
    const var1: (
        | { method_1312: (arg0: number) => void; method_1296: () => { method_1333: () => unknown }; method_1313: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5388.length; var2++) {
        const var3 = field_5388[var2]!.method_1304();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5388[var2]);
        }
    }
    return var1;
};

// 822 obf: bootstrap.bgc.ab
method_4638 = function method_4655(
    this: {
        // 822 obf: bootstrap.bgc.ab._kko
        field_1466: unknown;
        // 822 obf: bootstrap.bgc.ab._kky
        field_1461: number;
        // 822 obf: bootstrap.bgc.ab._kkz
        field_1463: number;
        // 822 obf: bootstrap.bgc.ab._klb
        field_1462: number;
        // 822 obf: bootstrap.bgc.ab.level
        level: number;
        // 822 obf: bootstrap.bgc.ab.width
        width: number;
        // 822 obf: bootstrap.bgc.ab.length
        length: number;
        // 822 obf: bootstrap.bgc.ab._jw
        field_1413: number;
        // 822 obf: bootstrap.bgc.ab.maxDistance
        maxDistance: number;
        // 822 obf: bootstrap.bgc.ab._klc
        field_1343: boolean;
        // 822 obf: bootstrap.bgc.ab._kld
        field_1465: unknown[];
        // 822 obf: bootstrap.bgc.ab._kle
        field_1471: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1466 = arg0;
    this.field_1461 = arg1[0];
    this.field_1463 = arg1[1];
    this.field_1462 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1410 : 0;
    this.length = arg3 !== undefined ? arg3.field_1412 : 0;
    this.field_1413 = arg3 !== undefined ? arg3.field_1413 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1343 = true;
    this.field_1465 = [];
    this.field_1471 = true;
} as {
    // 822 obf: bootstrap.bgc.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 822 obf: bootstrap.bgc.ab._kko
        field_1466: unknown;
        // 822 obf: bootstrap.bgc.ab._kky
        field_1461: number;
        // 822 obf: bootstrap.bgc.ab._kkz
        field_1463: number;
        // 822 obf: bootstrap.bgc.ab._klb
        field_1462: number;
        // 822 obf: bootstrap.bgc.ab.level
        level: number;
        // 822 obf: bootstrap.bgc.ab.width
        width: number;
        // 822 obf: bootstrap.bgc.ab.length
        length: number;
        // 822 obf: bootstrap.bgc.ab._jw
        field_1413: number;
        // 822 obf: bootstrap.bgc.ab.maxDistance
        maxDistance: number;
        // 822 obf: bootstrap.bgc.ab._klc
        field_1343: boolean;
        // 822 obf: bootstrap.bgc.ab._kld
        field_1465: unknown[];
        // 822 obf: bootstrap.bgc.ab._kle
        field_1471: boolean;
    };

    // 822 obf: bootstrap.bgc.ab.<init>
    (
        this: {
            // 822 obf: bootstrap.bgc.ab._kko
            field_1466: unknown;
            // 822 obf: bootstrap.bgc.ab._kky
            field_1461: number;
            // 822 obf: bootstrap.bgc.ab._kkz
            field_1463: number;
            // 822 obf: bootstrap.bgc.ab._klb
            field_1462: number;
            // 822 obf: bootstrap.bgc.ab.level
            level: number;
            // 822 obf: bootstrap.bgc.ab.width
            width: number;
            // 822 obf: bootstrap.bgc.ab.length
            length: number;
            // 822 obf: bootstrap.bgc.ab._jw
            field_1413: number;
            // 822 obf: bootstrap.bgc.ab.maxDistance
            maxDistance: number;
            // 822 obf: bootstrap.bgc.ab._klc
            field_1343: boolean;
            // 822 obf: bootstrap.bgc.ab._kld
            field_1465: unknown[];
            // 822 obf: bootstrap.bgc.ab._kle
            field_1471: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 822 mapped synthetic member
    prototype: object;
};

// 822 obf: bootstrap.bgc.c
const method_4654 = function initializeSoundSystemCInstance(
    this: {
        // 822 obf: bootstrap.bgc.c._kko
        field_1466: unknown;
        // 822 obf: bootstrap.bgc.c._kkq
        field_1472: typeof SoundSystem;
        // 822 obf: bootstrap.bgc.c.type
        type: unknown;
        // 822 obf: bootstrap.bgc.c._jw
        field_1413: number;
        // 822 obf: bootstrap.bgc.c.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1466 = arg0;
    this.field_1472 = SoundSystem;
    this.type = arg1;
    this.field_1413 = arg2 !== undefined ? arg2.field_1413 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 822 obf: bootstrap.bgc.c.<init>
    new (
        arg0:
            | {
                  method_1309: (arg0: unknown) => void;
                  method_1307: (arg0: {
                      method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1473: (arg0: unknown) => unknown;
                      method_1474: (arg0: unknown) => unknown;
                      method_1475: (arg0: unknown) => unknown;
                      method_1476: () => unknown;
                      method_1477: (arg0: unknown) => unknown;
                      method_1478: () => unknown;
                      method_1479: () => unknown;
                      method_1480: () => unknown;
                      method_1481: () => unknown;
                      method_1482: () => unknown;
                      method_1483: () => unknown;
                      method_1484: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1485: (arg0: unknown, arg1: unknown) => unknown;
                      method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1352: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1488: (arg0?: unknown) => unknown;
                      method_1489: (arg0?: unknown) => unknown;
                      method_1490: (arg0: unknown) => unknown;
                      method_1491: (arg0: unknown) => unknown;
                      method_1492: (arg0: unknown) => unknown;
                      method_1493: (arg0?: unknown) => unknown;
                      method_1494: (arg0: unknown) => unknown;
                      method_1495: (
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
                      method_1496: (arg0: unknown, arg1: unknown) => unknown;
                      method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1498: (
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
                      method_1499: (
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
                      method_1500: (arg0: unknown) => unknown;
                      method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1298: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1305: (arg0: number, arg1: number) => void;
                  method_1302: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1466: { method_1304: unknown };
                                    field_1338: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1413: unknown;
                                    maxDistance: number;
                                    field_1351: number;
                                    field_1467: Float32Array;
                                    field_1468: Float32Array;
                                    field_1469: Float32Array;
                                    field_1470: Float32Array;
                                    level: unknown;
                                    field_1339: boolean;
                                    field_1340: number;
                                    field_1341: number;
                                    method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    field_1471: boolean;
                                    method_1365: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1465: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1338: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1461: number;
                                    field_1462: number;
                                    field_1463: unknown;
                                    field_1413: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1364: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1351: number;
                                    field_1464: Float32Array;
                                    level: unknown;
                                    field_1339: boolean;
                                    field_1340: number;
                                    field_1341: number;
                                    method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    field_1465: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 822 obf: bootstrap.bgc.ab._kko
                          field_1466: unknown;
                          // 822 obf: bootstrap.bgc.ab._kky
                          field_1461: number;
                          // 822 obf: bootstrap.bgc.ab._kkz
                          field_1463: number;
                          // 822 obf: bootstrap.bgc.ab._klb
                          field_1462: number;
                          // 822 obf: bootstrap.bgc.ab.level
                          level: number;
                          // 822 obf: bootstrap.bgc.ab.width
                          width: number;
                          // 822 obf: bootstrap.bgc.ab.length
                          length: number;
                          // 822 obf: bootstrap.bgc.ab._jw
                          field_1413: number;
                          // 822 obf: bootstrap.bgc.ab.maxDistance
                          maxDistance: number;
                          // 822 obf: bootstrap.bgc.ab._klc
                          field_1343: boolean;
                          // 822 obf: bootstrap.bgc.ab._kld
                          field_1465: unknown[];
                          // 822 obf: bootstrap.bgc.ab._kle
                          field_1471: boolean;
                      }
                  ) => void;
                  method_1297: (arg0: number) => void;
                  method_1306: (arg0: number) => void;
                  method_1300: (arg0: boolean, arg1: number) => void;
                  method_1303: (arg0: {
                      // 822 obf: bootstrap.bgc.c._kko
                      field_1466: unknown;
                      // 822 obf: bootstrap.bgc.c._kkq
                      field_1472: {
                          method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1472: (
                              arg0: unknown,
                              arg1: {
                                  field_1459: unknown;
                                  method_1319: (arg0: number, arg1: boolean) => void;
                                  method_1307: (arg0: {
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
                                      method_1482: unknown;
                                      method_1483: unknown;
                                      method_1484: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1485: unknown;
                                      method_1486: unknown;
                                      method_1352: unknown;
                                      service: unknown;
                                      method_1487: unknown;
                                      method_1488: unknown;
                                      method_1489: unknown;
                                      method_1490: unknown;
                                      method_1491: unknown;
                                      method_1492: unknown;
                                      method_1493: unknown;
                                      method_1494: unknown;
                                      method_1495: unknown;
                                      method_1496: unknown;
                                      method_1497: unknown;
                                      method_1498: unknown;
                                      method_1499: unknown;
                                      method_1500: unknown;
                                      method_1501: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1304: () => { type: unknown };
                                  method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                  method_1320: () => unknown;
                                  start: () => void;
                                  method_1294: () => number;
                                  method_1312: () => void;
                                  method_1314: () => void;
                                  method_1321: () => void;
                                  method_1322: () => void;
                                  method_1316: () => void;
                                  method_1315: () => void;
                                  method_1310: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1473: (arg0: unknown) => undefined;
                          method_1474: (arg0: unknown) => undefined;
                          method_1475: (arg0: unknown) => undefined;
                          method_1476: () => void;
                          method_1477: (arg0: boolean) => void;
                          method_1478: () => void;
                          method_1479: () => void;
                          method_1480: () => void;
                          method_1481: () => void;
                          method_1482: () => void;
                          method_1483: () => void;
                          method_1484: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1485: (arg0: unknown, arg1: number) => void;
                          method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1352: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 822 obf: bootstrap._kb
                                  ready: () => unknown;

                                  // 822 obf: bootstrap._koo
                                  method_698: (arg0: Float32Array) => void;

                                  // 822 obf: bootstrap._kom
                                  method_697: (arg0: Float32Array) => void;

                                  // 822 obf: bootstrap._kpa
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1487: (arg0: number, arg1?: boolean) => void;
                          method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
                          method_1489: (arg0?: {
                              method_1304: () => { is3D: unknown; maxDistance: unknown };
                              method_347: () => unknown;
                              field_1459: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1490: (arg0: number) => void;
                          method_1491: (arg0: boolean) => void;
                          method_1492: (arg0: boolean) => undefined;
                          method_1493: (arg0?: number[]) => undefined;
                          method_1494: (arg0: number) => undefined;
                          method_1495: (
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
                          method_1496: (arg0: number, arg1: number) => undefined;
                          method_1497: (arg0: number, arg1?: number) => undefined;
                          method_1498: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1473: (arg0: unknown) => unknown;
                                  method_1474: (arg0: unknown) => unknown;
                                  method_1475: (arg0: unknown) => unknown;
                                  method_1476: () => unknown;
                                  method_1477: (arg0: unknown) => unknown;
                                  method_1478: () => unknown;
                                  method_1479: () => unknown;
                                  method_1480: () => unknown;
                                  method_1481: () => unknown;
                                  method_1482: () => unknown;
                                  method_1483: () => unknown;
                                  method_1484: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1485: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1352: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1488: (arg0?: unknown) => unknown;
                                  method_1489: (arg0?: unknown) => unknown;
                                  method_1490: (arg0: unknown) => unknown;
                                  method_1491: (arg0: unknown) => unknown;
                                  method_1492: (arg0: unknown) => unknown;
                                  method_1493: (arg0?: unknown) => unknown;
                                  method_1494: (arg0: unknown) => unknown;
                                  method_1495: (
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
                                  method_1496: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1498: (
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
                                  method_1499: (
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
                                  method_1500: (arg0: unknown) => unknown;
                                  method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1499: (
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
                          method_1500: (
                              arg0:
                                  | {
                                        method_1307: (arg0: {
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
                                            method_1482: unknown;
                                            method_1483: unknown;
                                            method_1484: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1485: unknown;
                                            method_1486: unknown;
                                            method_1352: unknown;
                                            service: unknown;
                                            method_1487: unknown;
                                            method_1488: unknown;
                                            method_1489: unknown;
                                            method_1490: unknown;
                                            method_1491: unknown;
                                            method_1492: unknown;
                                            method_1493: unknown;
                                            method_1494: unknown;
                                            method_1495: unknown;
                                            method_1496: unknown;
                                            method_1497: unknown;
                                            method_1498: unknown;
                                            method_1499: unknown;
                                            method_1500: unknown;
                                            method_1501: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1304: () => { type: unknown };
                                        method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                        field_1459: unknown;
                                        method_1320: () => unknown;
                                        start: () => void;
                                        method_1294: () => number;
                                        method_1312: () => void;
                                        method_1314: () => void;
                                        method_1321: () => void;
                                        method_1322: () => void;
                                        method_1316: () => void;
                                        method_1315: () => void;
                                        method_1310: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 822 obf: bootstrap.bgc.c.type
                      type: unknown;
                      // 822 obf: bootstrap.bgc.c._jw
                      field_1413: number;
                      // 822 obf: bootstrap.bgc.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 822 obf: bootstrap.bgc.c._kko
        field_1466: unknown;
        // 822 obf: bootstrap.bgc.c._kkq
        field_1472: {
            method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1472: (
                arg0: unknown,
                arg1: {
                    field_1459: unknown;
                    method_1319: (arg0: number, arg1: boolean) => void;
                    method_1307: (arg0: {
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
                        method_1482: unknown;
                        method_1483: unknown;
                        method_1484: unknown;
                        method_1: unknown;
                        addBuss: unknown;
                        method_1485: unknown;
                        method_1486: unknown;
                        method_1352: unknown;
                        service: unknown;
                        method_1487: unknown;
                        method_1488: unknown;
                        method_1489: unknown;
                        method_1490: unknown;
                        method_1491: unknown;
                        method_1492: unknown;
                        method_1493: unknown;
                        method_1494: unknown;
                        method_1495: unknown;
                        method_1496: unknown;
                        method_1497: unknown;
                        method_1498: unknown;
                        method_1499: unknown;
                        method_1500: unknown;
                        method_1501: unknown;
                        mainDraw: unknown;
                    }) => void;
                    method_1304: () => { type: unknown };
                    method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                    method_1320: () => unknown;
                    start: () => void;
                    method_1294: () => number;
                    method_1312: () => void;
                    method_1314: () => void;
                    method_1321: () => void;
                    method_1322: () => void;
                    method_1316: () => void;
                    method_1315: () => void;
                    method_1310: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1473: (arg0: unknown) => undefined;
            method_1474: (arg0: unknown) => undefined;
            method_1475: (arg0: unknown) => undefined;
            method_1476: () => void;
            method_1477: (arg0: boolean) => void;
            method_1478: () => void;
            method_1479: () => void;
            method_1480: () => void;
            method_1481: () => void;
            method_1482: () => void;
            method_1483: () => void;
            method_1484: () => void;
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1485: (arg0: unknown, arg1: number) => void;
            method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1352: (arg0?: unknown) => void;
            service: (
                arg0: {
                    // 822 obf: bootstrap._kb
                    ready: () => unknown;

                    // 822 obf: bootstrap._koo
                    method_698: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._kom
                    method_697: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._kpa
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1487: (arg0: number, arg1?: boolean) => void;
            method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
            method_1489: (arg0?: {
                method_1304: () => { is3D: unknown; maxDistance: unknown };
                method_347: () => unknown;
                field_1459: unknown;
                start: () => void;
            }) => undefined;
            method_1490: (arg0: number) => void;
            method_1491: (arg0: boolean) => void;
            method_1492: (arg0: boolean) => undefined;
            method_1493: (arg0?: number[]) => undefined;
            method_1494: (arg0: number) => undefined;
            method_1495: (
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
            method_1496: (arg0: number, arg1: number) => undefined;
            method_1497: (arg0: number, arg1?: number) => undefined;
            method_1498: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1473: (arg0: unknown) => unknown;
                    method_1474: (arg0: unknown) => unknown;
                    method_1475: (arg0: unknown) => unknown;
                    method_1476: () => unknown;
                    method_1477: (arg0: unknown) => unknown;
                    method_1478: () => unknown;
                    method_1479: () => unknown;
                    method_1480: () => unknown;
                    method_1481: () => unknown;
                    method_1482: () => unknown;
                    method_1483: () => unknown;
                    method_1484: () => unknown;
                    method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1485: (arg0: unknown, arg1: unknown) => unknown;
                    method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1352: (arg0?: unknown) => unknown;
                    service: (arg0: unknown, arg1: unknown) => unknown;
                    method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1488: (arg0?: unknown) => unknown;
                    method_1489: (arg0?: unknown) => unknown;
                    method_1490: (arg0: unknown) => unknown;
                    method_1491: (arg0: unknown) => unknown;
                    method_1492: (arg0: unknown) => unknown;
                    method_1493: (arg0?: unknown) => unknown;
                    method_1494: (arg0: unknown) => unknown;
                    method_1495: (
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
                    method_1496: (arg0: unknown, arg1: unknown) => unknown;
                    method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1498: (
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
                    method_1499: (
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
                    method_1500: (arg0: unknown) => unknown;
                    method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1499: (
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
            method_1500: (
                arg0:
                    | {
                          method_1307: (arg0: {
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
                              method_1482: unknown;
                              method_1483: unknown;
                              method_1484: unknown;
                              method_1: unknown;
                              addBuss: unknown;
                              method_1485: unknown;
                              method_1486: unknown;
                              method_1352: unknown;
                              service: unknown;
                              method_1487: unknown;
                              method_1488: unknown;
                              method_1489: unknown;
                              method_1490: unknown;
                              method_1491: unknown;
                              method_1492: unknown;
                              method_1493: unknown;
                              method_1494: unknown;
                              method_1495: unknown;
                              method_1496: unknown;
                              method_1497: unknown;
                              method_1498: unknown;
                              method_1499: unknown;
                              method_1500: unknown;
                              method_1501: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1304: () => { type: unknown };
                          method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                          field_1459: unknown;
                          method_1320: () => unknown;
                          start: () => void;
                          method_1294: () => number;
                          method_1312: () => void;
                          method_1314: () => void;
                          method_1321: () => void;
                          method_1322: () => void;
                          method_1316: () => void;
                          method_1315: () => void;
                          method_1310: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1501: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        };
        // 822 obf: bootstrap.bgc.c.type
        type: unknown;
        // 822 obf: bootstrap.bgc.c._jw
        field_1413: number;
        // 822 obf: bootstrap.bgc.c.maxDistance
        maxDistance: number;
    };

    // 822 obf: bootstrap.bgc.c.<init>
    (
        this: {
            // 822 obf: bootstrap.bgc.c._kko
            field_1466: unknown;
            // 822 obf: bootstrap.bgc.c._kkq
            field_1472: {
                method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1472: (
                    arg0: unknown,
                    arg1: {
                        field_1459: unknown;
                        method_1319: (arg0: number, arg1: boolean) => void;
                        method_1307: (arg0: {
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
                            method_1482: unknown;
                            method_1483: unknown;
                            method_1484: unknown;
                            method_1: unknown;
                            addBuss: unknown;
                            method_1485: unknown;
                            method_1486: unknown;
                            method_1352: unknown;
                            service: unknown;
                            method_1487: unknown;
                            method_1488: unknown;
                            method_1489: unknown;
                            method_1490: unknown;
                            method_1491: unknown;
                            method_1492: unknown;
                            method_1493: unknown;
                            method_1494: unknown;
                            method_1495: unknown;
                            method_1496: unknown;
                            method_1497: unknown;
                            method_1498: unknown;
                            method_1499: unknown;
                            method_1500: unknown;
                            method_1501: unknown;
                            mainDraw: unknown;
                        }) => void;
                        method_1304: () => { type: unknown };
                        method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                        method_1320: () => unknown;
                        start: () => void;
                        method_1294: () => number;
                        method_1312: () => void;
                        method_1314: () => void;
                        method_1321: () => void;
                        method_1322: () => void;
                        method_1316: () => void;
                        method_1315: () => void;
                        method_1310: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1473: (arg0: unknown) => undefined;
                method_1474: (arg0: unknown) => undefined;
                method_1475: (arg0: unknown) => undefined;
                method_1476: () => void;
                method_1477: (arg0: boolean) => void;
                method_1478: () => void;
                method_1479: () => void;
                method_1480: () => void;
                method_1481: () => void;
                method_1482: () => void;
                method_1483: () => void;
                method_1484: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1485: (arg0: unknown, arg1: number) => void;
                method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1352: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        // 822 obf: bootstrap._kb
                        ready: () => unknown;

                        // 822 obf: bootstrap._koo
                        method_698: (arg0: Float32Array) => void;

                        // 822 obf: bootstrap._kom
                        method_697: (arg0: Float32Array) => void;

                        // 822 obf: bootstrap._kpa
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1487: (arg0: number, arg1?: boolean) => void;
                method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
                method_1489: (arg0?: {
                    method_1304: () => { is3D: unknown; maxDistance: unknown };
                    method_347: () => unknown;
                    field_1459: unknown;
                    start: () => void;
                }) => undefined;
                method_1490: (arg0: number) => void;
                method_1491: (arg0: boolean) => void;
                method_1492: (arg0: boolean) => undefined;
                method_1493: (arg0?: number[]) => undefined;
                method_1494: (arg0: number) => undefined;
                method_1495: (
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
                method_1496: (arg0: number, arg1: number) => undefined;
                method_1497: (arg0: number, arg1?: number) => undefined;
                method_1498: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1473: (arg0: unknown) => unknown;
                        method_1474: (arg0: unknown) => unknown;
                        method_1475: (arg0: unknown) => unknown;
                        method_1476: () => unknown;
                        method_1477: (arg0: unknown) => unknown;
                        method_1478: () => unknown;
                        method_1479: () => unknown;
                        method_1480: () => unknown;
                        method_1481: () => unknown;
                        method_1482: () => unknown;
                        method_1483: () => unknown;
                        method_1484: () => unknown;
                        method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1485: (arg0: unknown, arg1: unknown) => unknown;
                        method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1352: (arg0?: unknown) => unknown;
                        service: (arg0: unknown, arg1: unknown) => unknown;
                        method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1488: (arg0?: unknown) => unknown;
                        method_1489: (arg0?: unknown) => unknown;
                        method_1490: (arg0: unknown) => unknown;
                        method_1491: (arg0: unknown) => unknown;
                        method_1492: (arg0: unknown) => unknown;
                        method_1493: (arg0?: unknown) => unknown;
                        method_1494: (arg0: unknown) => unknown;
                        method_1495: (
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
                        method_1496: (arg0: unknown, arg1: unknown) => unknown;
                        method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1498: (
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
                        method_1499: (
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
                        method_1500: (arg0: unknown) => unknown;
                        method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1499: (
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
                method_1500: (
                    arg0:
                        | {
                              method_1307: (arg0: {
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
                                  method_1482: unknown;
                                  method_1483: unknown;
                                  method_1484: unknown;
                                  method_1: unknown;
                                  addBuss: unknown;
                                  method_1485: unknown;
                                  method_1486: unknown;
                                  method_1352: unknown;
                                  service: unknown;
                                  method_1487: unknown;
                                  method_1488: unknown;
                                  method_1489: unknown;
                                  method_1490: unknown;
                                  method_1491: unknown;
                                  method_1492: unknown;
                                  method_1493: unknown;
                                  method_1494: unknown;
                                  method_1495: unknown;
                                  method_1496: unknown;
                                  method_1497: unknown;
                                  method_1498: unknown;
                                  method_1499: unknown;
                                  method_1500: unknown;
                                  method_1501: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1304: () => { type: unknown };
                              method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                              field_1459: unknown;
                              method_1320: () => unknown;
                              start: () => void;
                              method_1294: () => number;
                              method_1312: () => void;
                              method_1314: () => void;
                              method_1321: () => void;
                              method_1322: () => void;
                              method_1316: () => void;
                              method_1315: () => void;
                              method_1310: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            };
            // 822 obf: bootstrap.bgc.c.type
            type: unknown;
            // 822 obf: bootstrap.bgc.c._jw
            field_1413: number;
            // 822 obf: bootstrap.bgc.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1309: (arg0: unknown) => void;
                  method_1307: (arg0: {
                      method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1473: (arg0: unknown) => unknown;
                      method_1474: (arg0: unknown) => unknown;
                      method_1475: (arg0: unknown) => unknown;
                      method_1476: () => unknown;
                      method_1477: (arg0: unknown) => unknown;
                      method_1478: () => unknown;
                      method_1479: () => unknown;
                      method_1480: () => unknown;
                      method_1481: () => unknown;
                      method_1482: () => unknown;
                      method_1483: () => unknown;
                      method_1484: () => unknown;
                      method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1485: (arg0: unknown, arg1: unknown) => unknown;
                      method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1352: (arg0?: unknown) => unknown;
                      service: (arg0: unknown, arg1: unknown) => unknown;
                      method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1488: (arg0?: unknown) => unknown;
                      method_1489: (arg0?: unknown) => unknown;
                      method_1490: (arg0: unknown) => unknown;
                      method_1491: (arg0: unknown) => unknown;
                      method_1492: (arg0: unknown) => unknown;
                      method_1493: (arg0?: unknown) => unknown;
                      method_1494: (arg0: unknown) => unknown;
                      method_1495: (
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
                      method_1496: (arg0: unknown, arg1: unknown) => unknown;
                      method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1498: (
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
                      method_1499: (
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
                      method_1500: (arg0: unknown) => unknown;
                      method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                  }) => void;
                  method_1298: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1305: (arg0: number, arg1: number) => void;
                  method_1302: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1466: { method_1304: unknown };
                                    field_1338: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1413: unknown;
                                    maxDistance: number;
                                    field_1351: number;
                                    field_1467: Float32Array;
                                    field_1468: Float32Array;
                                    field_1469: Float32Array;
                                    field_1470: Float32Array;
                                    level: unknown;
                                    field_1339: boolean;
                                    field_1340: number;
                                    field_1341: number;
                                    method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    field_1471: boolean;
                                    method_1365: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1465: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1338: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1461: number;
                                    field_1462: number;
                                    field_1463: unknown;
                                    field_1413: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1364: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1351: number;
                                    field_1464: Float32Array;
                                    level: unknown;
                                    field_1339: boolean;
                                    field_1340: number;
                                    field_1341: number;
                                    method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    field_1465: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 822 obf: bootstrap.bgc.ab._kko
                          field_1466: unknown;
                          // 822 obf: bootstrap.bgc.ab._kky
                          field_1461: number;
                          // 822 obf: bootstrap.bgc.ab._kkz
                          field_1463: number;
                          // 822 obf: bootstrap.bgc.ab._klb
                          field_1462: number;
                          // 822 obf: bootstrap.bgc.ab.level
                          level: number;
                          // 822 obf: bootstrap.bgc.ab.width
                          width: number;
                          // 822 obf: bootstrap.bgc.ab.length
                          length: number;
                          // 822 obf: bootstrap.bgc.ab._jw
                          field_1413: number;
                          // 822 obf: bootstrap.bgc.ab.maxDistance
                          maxDistance: number;
                          // 822 obf: bootstrap.bgc.ab._klc
                          field_1343: boolean;
                          // 822 obf: bootstrap.bgc.ab._kld
                          field_1465: unknown[];
                          // 822 obf: bootstrap.bgc.ab._kle
                          field_1471: boolean;
                      }
                  ) => void;
                  method_1297: (arg0: number) => void;
                  method_1306: (arg0: number) => void;
                  method_1300: (arg0: boolean, arg1: number) => void;
                  method_1303: (arg0: {
                      // 822 obf: bootstrap.bgc.c._kko
                      field_1466: unknown;
                      // 822 obf: bootstrap.bgc.c._kkq
                      field_1472: {
                          method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1472: (
                              arg0: unknown,
                              arg1: {
                                  field_1459: unknown;
                                  method_1319: (arg0: number, arg1: boolean) => void;
                                  method_1307: (arg0: {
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
                                      method_1482: unknown;
                                      method_1483: unknown;
                                      method_1484: unknown;
                                      method_1: unknown;
                                      addBuss: unknown;
                                      method_1485: unknown;
                                      method_1486: unknown;
                                      method_1352: unknown;
                                      service: unknown;
                                      method_1487: unknown;
                                      method_1488: unknown;
                                      method_1489: unknown;
                                      method_1490: unknown;
                                      method_1491: unknown;
                                      method_1492: unknown;
                                      method_1493: unknown;
                                      method_1494: unknown;
                                      method_1495: unknown;
                                      method_1496: unknown;
                                      method_1497: unknown;
                                      method_1498: unknown;
                                      method_1499: unknown;
                                      method_1500: unknown;
                                      method_1501: unknown;
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1304: () => { type: unknown };
                                  method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                  method_1320: () => unknown;
                                  start: () => void;
                                  method_1294: () => number;
                                  method_1312: () => void;
                                  method_1314: () => void;
                                  method_1321: () => void;
                                  method_1322: () => void;
                                  method_1316: () => void;
                                  method_1315: () => void;
                                  method_1310: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1473: (arg0: unknown) => undefined;
                          method_1474: (arg0: unknown) => undefined;
                          method_1475: (arg0: unknown) => undefined;
                          method_1476: () => void;
                          method_1477: (arg0: boolean) => void;
                          method_1478: () => void;
                          method_1479: () => void;
                          method_1480: () => void;
                          method_1481: () => void;
                          method_1482: () => void;
                          method_1483: () => void;
                          method_1484: () => void;
                          method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1485: (arg0: unknown, arg1: number) => void;
                          method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1352: (arg0?: unknown) => void;
                          service: (
                              arg0: {
                                  // 822 obf: bootstrap._kb
                                  ready: () => unknown;

                                  // 822 obf: bootstrap._koo
                                  method_698: (arg0: Float32Array) => void;

                                  // 822 obf: bootstrap._kom
                                  method_697: (arg0: Float32Array) => void;

                                  // 822 obf: bootstrap._kpa
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1487: (arg0: number, arg1?: boolean) => void;
                          method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
                          method_1489: (arg0?: {
                              method_1304: () => { is3D: unknown; maxDistance: unknown };
                              method_347: () => unknown;
                              field_1459: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1490: (arg0: number) => void;
                          method_1491: (arg0: boolean) => void;
                          method_1492: (arg0: boolean) => undefined;
                          method_1493: (arg0?: number[]) => undefined;
                          method_1494: (arg0: number) => undefined;
                          method_1495: (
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
                          method_1496: (arg0: number, arg1: number) => undefined;
                          method_1497: (arg0: number, arg1?: number) => undefined;
                          method_1498: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1473: (arg0: unknown) => unknown;
                                  method_1474: (arg0: unknown) => unknown;
                                  method_1475: (arg0: unknown) => unknown;
                                  method_1476: () => unknown;
                                  method_1477: (arg0: unknown) => unknown;
                                  method_1478: () => unknown;
                                  method_1479: () => unknown;
                                  method_1480: () => unknown;
                                  method_1481: () => unknown;
                                  method_1482: () => unknown;
                                  method_1483: () => unknown;
                                  method_1484: () => unknown;
                                  method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1485: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1352: (arg0?: unknown) => unknown;
                                  service: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1488: (arg0?: unknown) => unknown;
                                  method_1489: (arg0?: unknown) => unknown;
                                  method_1490: (arg0: unknown) => unknown;
                                  method_1491: (arg0: unknown) => unknown;
                                  method_1492: (arg0: unknown) => unknown;
                                  method_1493: (arg0?: unknown) => unknown;
                                  method_1494: (arg0: unknown) => unknown;
                                  method_1495: (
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
                                  method_1496: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1498: (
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
                                  method_1499: (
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
                                  method_1500: (arg0: unknown) => unknown;
                                  method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1499: (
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
                          method_1500: (
                              arg0:
                                  | {
                                        method_1307: (arg0: {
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
                                            method_1482: unknown;
                                            method_1483: unknown;
                                            method_1484: unknown;
                                            method_1: unknown;
                                            addBuss: unknown;
                                            method_1485: unknown;
                                            method_1486: unknown;
                                            method_1352: unknown;
                                            service: unknown;
                                            method_1487: unknown;
                                            method_1488: unknown;
                                            method_1489: unknown;
                                            method_1490: unknown;
                                            method_1491: unknown;
                                            method_1492: unknown;
                                            method_1493: unknown;
                                            method_1494: unknown;
                                            method_1495: unknown;
                                            method_1496: unknown;
                                            method_1497: unknown;
                                            method_1498: unknown;
                                            method_1499: unknown;
                                            method_1500: unknown;
                                            method_1501: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1304: () => { type: unknown };
                                        method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                        field_1459: unknown;
                                        method_1320: () => unknown;
                                        start: () => void;
                                        method_1294: () => number;
                                        method_1312: () => void;
                                        method_1314: () => void;
                                        method_1321: () => void;
                                        method_1322: () => void;
                                        method_1316: () => void;
                                        method_1315: () => void;
                                        method_1310: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      };
                      // 822 obf: bootstrap.bgc.c.type
                      type: unknown;
                      // 822 obf: bootstrap.bgc.c._jw
                      field_1413: number;
                      // 822 obf: bootstrap.bgc.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 822 mapped synthetic member
    prototype: object;
};

// 822 obf: bootstrap.bgc.g
method_4639 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1338 === undefined || arg2.setPosition === undefined || arg2.field_1461 === undefined || arg2.field_1462 === undefined || arg2.field_1463 === undefined || arg2.field_1413 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1364 === undefined || arg2.field_1351 === undefined) {
    }
    arg2.setPosition(arg2.field_1338, arg0);
    arg2.setVelocity(arg2.field_1338, arg1);
    const var1 = arg2.field_1461;
    const var2 = arg2.field_1462;
    const var3 = arg2.width * MapConstants.field_1133;
    const var4 = arg2.length * MapConstants.field_1133;
    const var5 = arg2.field_1413 * MapConstants.field_1133;
    const var6 = arg2.maxDistance * MapConstants.field_1133;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1464 === undefined) {
        arg2.field_1464 = vec3.create();
    }
    vec3.set(field_5394!.field_1460 as unknown[], arg2.field_1464);
    if (field_5394!.level === arg2.level) {
        if (arg2.field_1464[0] > var1 - var7 / 2 && arg2.field_1464[0] < var1 + var7 / 2) {
            if (arg2.field_1464[2] > var2 - var8 / 2 && arg2.field_1464[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1464[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1464[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1464[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1464[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1339 === true) {
                    const var19 = arg2.field_1340;
                    const var20 = arg2.field_1341;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1366(arg2.field_1338, var21, arg2.field_1342, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1465;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1351; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1364(arg2.field_1338, var22, arg2);
};

// 822 obf: bootstrap.bgc.a
method_4640 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1466 === undefined || arg2.field_1338 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1364 === undefined || arg2.field_1413 === undefined || arg2.maxDistance === undefined || arg2.field_1351 === undefined) {
    }
    arg2.setPosition(arg2.field_1338, arg0);
    arg2.setVelocity(arg2.field_1338, arg1);
    if (arg2.field_1467 === undefined) {
        arg2.field_1467 = vec3.create();
    }
    if (arg2.field_1468 === undefined) {
        arg2.field_1468 = vec3.create();
    }
    if (arg2.field_1469 === undefined) {
        arg2.field_1469 = vec3.create();
    }
    if (arg2.field_1470 === undefined) {
        arg2.field_1470 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5394!.level === arg2.level) {
        vec3.set(field_5394!.field_1460 as unknown[], arg2.field_1468);
        (vec3.set as ((arg0: typeof field_5391, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5391,
            arg2.field_1469
        );
        vec3.set(arg0 as unknown[], arg2.field_1470);
        arg2.field_1468[1] = 0;
        arg2.field_1469[1] = 0;
        arg2.field_1470[1] = 0;
        (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_226
        )(arg2.field_1468, arg2.field_1470, arg2.field_1467);
        const var3 = arg2.maxDistance * MapConstants.field_1133;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1467);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1339 === true) {
            const var5 = arg2.field_1340;
            const var6 = arg2.field_1341;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_1133));
            arg2.method_1366(arg2.field_1338, var7, arg2.field_1342, 0);
        }
        if (field_5382 === true && arg2.field_1471 === true) {
            if ((var4 as number) > field_5380) {
                let var8 = field_5378;
                const var9 = field_5379;
                const var10 = field_5381;
                if ((var4 as number) < field_5380 + var10) {
                    const var11 = (var4 as number) - field_5380;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1365(arg2.field_1338, var8, var9, 0);
            } else {
                arg2.method_1365(arg2.field_1338, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1366(arg2.field_1338, 0, 0, 0);
    }
    const var13 = arg2.field_1465;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1351; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1466.method_1304();
    arg2.method_1364(arg2.field_1338, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1449 ? 0.25 : undefined);
};

// 822 obf: bootstrap.bgc.m
method_4641 = (
    arg0:
        | {
              // 822 obf: bootstrap._pyt
              method_1307: (arg0: {
                  method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1472: (
                      arg0: unknown,
                      arg1: {
                          field_1459: unknown;
                          method_1319: (arg0: unknown, arg1: unknown) => unknown;
                          method_1307: unknown;
                          method_1304: () => unknown;
                          method_1296: () => unknown;
                          method_1320: () => unknown;
                          start: () => unknown;
                          method_1294: () => unknown;
                          method_1312: () => unknown;
                          method_1314: () => unknown;
                          method_1321: () => unknown;
                          method_1322: () => unknown;
                          method_1316: () => unknown;
                          method_1315: () => unknown;
                          method_1310: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1473: (arg0: unknown) => undefined;
                  method_1474: (arg0: unknown) => undefined;
                  method_1475: (arg0: unknown) => undefined;
                  method_1476: () => void;
                  method_1477: (arg0: boolean) => void;
                  method_1478: () => void;
                  method_1479: () => void;
                  method_1480: () => void;
                  method_1481: () => void;
                  method_1482: () => void;
                  method_1483: () => void;
                  method_1484: () => void;
                  method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1485: (arg0: unknown, arg1: number) => void;
                  method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1352: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_698: (arg0: unknown) => unknown;
                          method_697: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1487: (arg0: number, arg1?: boolean) => void;
                  method_1488: (arg0?: SoundInstance) => undefined;
                  method_1489: (arg0?: {
                      method_1304: () => unknown;
                      method_347: () => unknown;
                      field_1459: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1490: (arg0: number) => void;
                  method_1491: (arg0: boolean) => void;
                  method_1492: (arg0: boolean) => undefined;
                  method_1493: (arg0?: number[]) => undefined;
                  method_1494: (arg0: number) => undefined;
                  method_1495: (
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
                  method_1496: (arg0: number, arg1: number) => undefined;
                  method_1497: (arg0: number, arg1?: number) => undefined;
                  method_1498: (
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
                  method_1499: (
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
                  method_1500: (arg0: unknown) => undefined;
                  method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
              }) => void;

              // 822 obf: bootstrap._pyo
              method_1304: () => { type: number };

              // 822 obf: bootstrap._pya
              method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };
              // 822 obf: bootstrap._kiv
              field_1459: unknown;

              // 822 obf: bootstrap._pzo
              method_1320: () => unknown;

              // 822 obf: bootstrap.start
              start: () => void;

              // 822 obf: bootstrap._bue
              method_1294: () => number;

              // 822 obf: bootstrap._pzd
              method_1312: () => void;

              // 822 obf: bootstrap._pzg
              method_1314: () => void;

              // 822 obf: bootstrap._pzp
              method_1321: () => void;

              // 822 obf: bootstrap._pzq
              method_1322: () => void;

              // 822 obf: bootstrap._bul
              method_1316: () => void;

              // 822 obf: bootstrap._pzh
              method_1315: () => void;

              // 822 obf: bootstrap._pyz
              method_1310: () => unknown;
          }
        | undefined
) => {
    if (!field_5372) {
        return;
    }
    (arg0!.method_1307 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5388.push(arg0);
};

// 822 obf: bootstrap.bgc.ac
// 822 obf: bootstrap.bgc
export class SoundSystem {
    private constructor() {}

    // 822 obf: bootstrap.bgc._kit
    static method_1471(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5382 = arg0;
        field_5378 = arg1;
        field_5379 = arg2;
        field_5380 = arg3;
        field_5381 = arg4;
    }

    // 822 obf: bootstrap.bgc._kiu
    static method_1472(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._kiv
            field_1459: unknown;

            // 822 obf: bootstrap._pzm
            method_1319: (arg0: number, arg1: boolean) => void;

            // 822 obf: bootstrap._pyt
            method_1307: (arg0: {
                method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1472: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1473: (arg0: unknown) => undefined;
                method_1474: (arg0: unknown) => undefined;
                method_1475: (arg0: unknown) => undefined;
                method_1476: () => void;
                method_1477: (arg0: boolean) => void;
                method_1478: () => void;
                method_1479: () => void;
                method_1480: () => void;
                method_1481: () => void;
                method_1482: () => void;
                method_1483: () => void;
                method_1484: () => void;
                method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1485: (arg0: unknown, arg1: number) => void;
                method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1352: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        ready: () => unknown;
                        method_698: (arg0: unknown) => unknown;
                        method_697: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1487: (arg0: number, arg1?: boolean) => void;
                method_1488: (arg0?: SoundInstance) => undefined;
                method_1489: (arg0?: {
                    method_1304: () => unknown;
                    method_347: () => unknown;
                    field_1459: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1490: (arg0: number) => void;
                method_1491: (arg0: boolean) => void;
                method_1492: (arg0: boolean) => undefined;
                method_1493: (arg0?: number[]) => undefined;
                method_1494: (arg0: number) => undefined;
                method_1495: (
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
                method_1496: (arg0: number, arg1: number) => undefined;
                method_1497: (arg0: number, arg1?: number) => undefined;
                method_1498: (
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
                method_1499: (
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
                method_1500: (
                    arg0:
                        | {
                              method_1307: unknown;
                              method_1304: () => unknown;
                              method_1296: () => unknown;
                              field_1459: unknown;
                              method_1320: () => unknown;
                              start: () => unknown;
                              method_1294: () => unknown;
                              method_1312: () => unknown;
                              method_1314: () => unknown;
                              method_1321: () => unknown;
                              method_1322: () => unknown;
                              method_1316: () => unknown;
                              method_1315: () => unknown;
                              method_1310: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
            }) => void;

            // 822 obf: bootstrap._pyo
            method_1304: () => { type: number };

            // 822 obf: bootstrap._pya
            method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };

            // 822 obf: bootstrap._pzo
            method_1320: () => unknown;

            // 822 obf: bootstrap.start
            start: () => void;

            // 822 obf: bootstrap._bue
            method_1294: () => number;

            // 822 obf: bootstrap._pzd
            method_1312: () => void;

            // 822 obf: bootstrap._pzg
            method_1314: () => void;

            // 822 obf: bootstrap._pzp
            method_1321: () => void;

            // 822 obf: bootstrap._pzq
            method_1322: () => void;

            // 822 obf: bootstrap._bul
            method_1316: () => void;

            // 822 obf: bootstrap._pzh
            method_1315: () => void;

            // 822 obf: bootstrap._pyz
            method_1310: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5372) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1459 = arg0;
            if (arg2 !== 0) {
                arg1.method_1319(arg2, true);
            }
            (method_4641 as ((arg0: typeof arg1) => void) & typeof method_4641)(arg1);
        }
    }

    // 822 obf: bootstrap.bgc._kiw
    static method_1473(arg0: unknown): undefined {
        if (!field_5372) {
            return;
        }
        for (let var1 = 0; var1 < field_5388.length; var1++) {
            const var2 = field_5388[var1];
            if (var2!.field_1459 !== undefined && var2!.field_1459 == arg0) {
                if (!var2!.method_1320()) {
                    var2!.start();
                }
            }
        }
    }

    // 822 obf: bootstrap.bgc._kiy
    static method_1474(arg0: unknown): undefined {
        if (!field_5372) {
            return;
        }
        for (let var1 = 0; var1 < field_5388.length; var1++) {
            const var2 = field_5388[var1];
            if (var2!.field_1459 !== undefined && var2!.field_1459 == arg0 && var2!.method_1294() !== SoundInstanceState.field_1058 && var2!.method_1294() !== SoundInstanceState.STOPPED) {
                var2!.method_1312();
            }
        }
    }

    // 822 obf: bootstrap.bgc._kja
    static method_1475(arg0: unknown): undefined {
        if (!field_5372) {
            return;
        }
        for (let var1 = 0; var1 < field_5388.length; var1++) {
            const var2 = field_5388[var1];
            if (var2!.field_1459 !== undefined && var2!.field_1459 == arg0) {
                var2!.method_1314();
            }
        }
    }

    // 822 obf: bootstrap.bgc._kjb
    static method_1476(): void {
        field_5362 = !field_5362;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5362 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5362 ? 'green' : 'red';
    }

    // 822 obf: bootstrap.bgc._kjc
    static method_1477(arg0: boolean): void {
        field_5363 = arg0;
    }

    // 822 obf: bootstrap.bgc._kjd
    static method_1478(): void {
        field_5365 = !field_5365;
        field_5364 = !field_5364;
        field_5369 = !field_5369;
    }

    // 822 obf: bootstrap.bgc._kje
    static method_1479(): void {
        field_5366 = !field_5366;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5366 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 822 obf: bootstrap.bgc._kjg
    static method_1480(): void {
        field_5368 = !field_5368;
    }

    // 822 obf: bootstrap.bgc._kji
    static method_1481(): void {
        field_5367 = !field_5367;
    }

    // 822 obf: bootstrap.bgc._kjk
    static method_1482(): void {
        field_5369 = !field_5369;
    }

    // 822 obf: bootstrap.bgc._kjl
    static method_1483(): void {
        field_5370 = !field_5370;
    }

    // 822 obf: bootstrap.bgc._kjn
    static method_1484(): void {
        field_5371 = !field_5371;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5371 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 822 obf: bootstrap.bgc._bg
    static method_1(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_17(document, 'audioContext');
        field_5386 = arg0;
        field_5392 = arg2;
        field_5387 = field_5386;
        field_5393 = vec3.create();
        field_5395 = vec3.create();
        field_5396 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1469();
        field_5372 = SoundManager.method_1395(var2);
        if (field_5372) {
            method_4644();
            field_5397 = new LRUCache({ cacheSize: arg1 });
        }
        method_4643 = arg3;
        method_4642 = arg4;
    }

    // 822 obf: bootstrap.bgc._ekb
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1328(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 822 obf: bootstrap.bgc._kjo
    static method_1485(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1328(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1340: (arg0: number) => void }).method_1340(var2);
        }
    }

    // 822 obf: bootstrap.bgc._kjq
    static method_1486(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1328(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1346: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1346(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 822 obf: bootstrap.bgc._kjr
    static method_1352(arg0?: unknown): void {}

    // 822 obf: bootstrap.bgc._pj
    static service(
        arg0: {
            // 822 obf: bootstrap._kb
            ready: () => unknown;

            // 822 obf: bootstrap._koo
            method_698: (arg0: Float32Array) => void;

            // 822 obf: bootstrap._kom
            method_697: (arg0: Float32Array) => void;

            // 822 obf: bootstrap._kpa
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5372) {
            return;
        }
        field_5394 = arg1;
        SoundManager.method_1389();
        if (arg0.ready()) {
            arg0.method_698(field_5393);
            arg0.method_697(field_5395);
            arg0.getViewMatrix(field_5396);
            field_5391 = field_5393;
            SoundManager.method_1391(field_5393, field_5395);
        }
        for (let var1 = 0; var1 < field_5390.length; var1++) {
            field_5390[var1]!.field_1473!.method_1316();
        }
        if (field_5383 !== null && field_5384 === false) {
            if (field_5383!.method_1294() === SoundInstanceState.field_1056) {
                if (method_4643 !== undefined) {
                    method_4643(field_5383!.method_1296().method_1333());
                }
                field_5384 = true;
            }
        }
        for (let var2 = 0; var2 < field_5388.length; var2++) {
            const var3 = field_5388[var2];
            var3!.method_1321();
            var3!.method_1322();
            var3!.method_1316();
            if (var3!.method_1294() === SoundInstanceState.field_1058 || var3!.method_1294() === SoundInstanceState.STOPPED) {
                if (var3 === field_5375) {
                    field_5375 = undefined;
                    field_5374 = false;
                    var3!.method_1315();
                    field_5388.splice(var2, 1);
                    --var2;
                    if (field_5377 >= 0) {
                        SoundSystem.method_1487(field_5377);
                        field_5377 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1310();
                    const var5 = method_4647(var4);
                    if (var4 === SubBussType.field_1439) {
                        if (var5) {
                            if (method_4642 !== undefined && (var3!.method_1296() as ({ method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean }) & { method_1333: () => number }).method_1333() === field_5376) {
                                const var6 = field_5388[var2]!.method_1304();
                                if (var6 !== undefined && var6.type === SoundType.field_1457) {
                                    method_4642(
                                        (
                                            field_5388[var2]!.method_1296() as (
                                                | { method_1333: () => unknown }
                                                | { method_1333: () => number }
                                                | { method_1295: () => boolean }
                                            ) & { method_1333: () => unknown }
                                        ).method_1333()
                                    );
                                }
                            }
                            var3!.method_1315();
                            field_5388.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1315();
                        field_5388.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1310();
                if (var7 === SubBussType.field_1439) {
                    const var8 = method_4647(var7);
                    if (var8 === false) {
                        (var3!.method_1312 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5386;
        for (let var10 = 0; var10 < field_5389.length; var10++) {
            const var11 = field_5389[var10].method_1294();
            if (var11 !== SoundInstanceState.field_1059) {
                --var9;
            }
        }
    }

    // 822 obf: bootstrap.bgc._kjw
    static method_1488(arg0?: {
        // 822 obf: bootstrap._pyo
        method_1304: () => { type: number };

        // 822 obf: bootstrap._pzd
        method_1312: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1304();
        if (var1.type === SoundType.field_1449) {
            arg0.method_1312();
        } else {
            arg0.method_1312();
        }
    }

    // 822 obf: bootstrap.bgc._kjx
    static method_1489(arg0?: {
        // 822 obf: bootstrap._pyo
        method_1304: () => { is3D: unknown; maxDistance: number };

        // 822 obf: bootstrap._bdn
        method_347: () => unknown;
        // 822 obf: bootstrap._kiv
        field_1459: unknown;

        // 822 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1304();
        if (var1.is3D) {
            if (method_4645(field_5394, arg0.method_347() as number[], var1.maxDistance)) {
                if (arg0.field_1459 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 822 obf: bootstrap.bgc._kjz
    static method_1490(arg0: number): void {
        field_5398 = arg0;
    }

    // 822 obf: bootstrap.bgc._kka
    static method_1491(arg0: boolean): void {
        field_5399 = arg0;
        if (!field_5399) {
            SoundSystem.method_1492(true);
        }
    }

    // 822 obf: bootstrap.bgc._kkb
    // 822 obf: bootstrap.bgc.V
    static method_1493(arg0?: number[]): void {
        if (!field_5372) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4637(arg0[var1]);
        }
    }

    // 822 obf: bootstrap.bgc._kkd
    static readonly method_1494: (arg0: number) => void = method_4637;

    // 822 obf: bootstrap.bgc._kkl
    static method_1487(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1495(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 822 obf: bootstrap.bgc._kkn
    static method_1495(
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
        if (!field_5372) {
            return;
        }
        if (!field_5363) {
            return;
        }
        if (field_5374) {
            field_5377 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1492(false);
            return;
        }
        if (method_4652(arg0, true)) {
            return;
        }
        const var1 = method_4653(SoundType.field_1457);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5383) {
                var1[var2]!.method_1312(2);
            }
        }
        if (field_5383 != null && field_5383.method_1296().method_1333() === arg0) {
            field_5383.start();
            field_5383 = null;
            field_5376 = arg0;
            return;
        }
        const var3 = method_4650(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1473: unknown }).field_1473;
        const var5 = (method_4646 as ((arg0: typeof var4) => { method_1294: () => number } | undefined) & typeof method_4646)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1309: (arg0: number) => void }).method_1309(
            arg1 === undefined || arg1 === false ? SubBussType.field_1439 : BussType.field_1435
        );
        (var5 as typeof var5 & { method_1297: (arg0: number) => void }).method_1297(arg2 / 255);
        (var5 as typeof var5 & { method_1300: (arg0: boolean, arg1: number) => void }).method_1300(false, 0);
        const var6 = {
            field_1466: var5,
            field_1472: SoundSystem,
            type: SoundType.field_1457
        };
        (
            var5 as typeof var5 & {
                method_1303: (arg0: { field_1466: { method_1294: () => number }; field_1472: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1303(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1298: (arg0: boolean) => void }).method_1298(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_1133;
            const var9 = arg8 * MapConstants.field_1133;
            (var5 as typeof var5 & { method_1305: (arg0: number, arg1: number) => void }).method_1305(var8, var9);
            const var10 = new method_4638(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1302: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 822 obf: bootstrap._kko
                                field_1466: { method_1304: () => { type: number } };
                                // 822 obf: bootstrap._uhs
                                field_1338: unknown;

                                // 822 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 822 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 822 obf: bootstrap._jwy
                                method_1364: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 822 obf: bootstrap._jw
                                field_1413: unknown;
                                // 822 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 822 obf: bootstrap._jvt
                                field_1351: number;
                                // 822 obf: bootstrap._klk
                                field_1467: Float32Array;
                                // 822 obf: bootstrap._klm
                                field_1468: Float32Array;
                                // 822 obf: bootstrap._kln
                                field_1469: Float32Array;
                                // 822 obf: bootstrap._klo
                                field_1470: Float32Array;
                                // 822 obf: bootstrap.level
                                level: unknown;
                                // 822 obf: bootstrap._uhu
                                field_1339: boolean;
                                // 822 obf: bootstrap._uhw
                                field_1340: number;
                                // 822 obf: bootstrap._uhx
                                field_1341: number;

                                // 822 obf: bootstrap._jwo
                                method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 822 obf: bootstrap._uhz
                                field_1342: unknown;
                                // 822 obf: bootstrap._kle
                                field_1471: boolean;

                                // 822 obf: bootstrap._jwn
                                method_1365: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 822 obf: bootstrap._kld
                                field_1465: number[];
                            }
                        ) => void,
                        arg1: {
                            // 822 obf: bootstrap.bgc.ab._kko
                            field_1466: unknown;
                            // 822 obf: bootstrap.bgc.ab._kky
                            field_1461: number;
                            // 822 obf: bootstrap.bgc.ab._kkz
                            field_1463: number;
                            // 822 obf: bootstrap.bgc.ab._klb
                            field_1462: number;
                            // 822 obf: bootstrap.bgc.ab.level
                            level: number;
                            // 822 obf: bootstrap.bgc.ab.width
                            width: number;
                            // 822 obf: bootstrap.bgc.ab.length
                            length: number;
                            // 822 obf: bootstrap.bgc.ab._jw
                            field_1413: number;
                            // 822 obf: bootstrap.bgc.ab.maxDistance
                            maxDistance: number;
                            // 822 obf: bootstrap.bgc.ab._klc
                            field_1343: boolean;
                            // 822 obf: bootstrap.bgc.ab._kld
                            field_1465: unknown[];
                            // 822 obf: bootstrap.bgc.ab._kle
                            field_1471: boolean;
                        }
                    ) => void;
                }
            ).method_1302(method_4640, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5376 = arg0;
        (method_4641 as ((arg0: typeof var5) => void) & typeof method_4641)(var5);
        if (method_4643 !== undefined) {
            method_4643(field_5376);
        }
    }

    // 822 obf: bootstrap.bgc._kks
    static method_1496(arg0: number, arg1: number): undefined {
        if (!field_5372) {
            return;
        }
        if (!field_5363) {
            return;
        }
        const var1 = method_4650(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1473: unknown }).field_1473;
        const var3 = (method_4646 as ((arg0: typeof var2) => { method_1294: () => number } | undefined) & typeof method_4646)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1309: (arg0: number) => void }).method_1309(SubBussType.field_1439);
        (var3 as typeof var3 & { method_1297: (arg0: number) => void }).method_1297(arg1 / 255);
        (var3 as typeof var3 & { method_1300: (arg0: boolean, arg1: number) => void }).method_1300(false, 0);
        const var4 = {
            field_1466: var3,
            field_1472: SoundSystem,
            type: SoundType.field_1457
        };
        (
            var3 as typeof var3 & {
                method_1303: (arg0: { field_1466: { method_1294: () => number }; field_1472: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1303(var4);
        (var3 as typeof var3 & { method_1314: () => void }).method_1314();
        if (field_5383 !== null) {
            field_5383!.method_1312();
        }
        (field_5383 as
            | {
                  method_1294: () => number;
                  method_1296: () => { method_1333: () => unknown } | { method_1333: () => number };
                  start: () => void;
                  method_1312: () => void;
              }
            | { method_1294: () => number }
            | null
            | undefined) = var3;
        field_5384 = false;
        (method_4641 as ((arg0: typeof var3) => void) & typeof method_4641)(var3);
    }

    // 822 obf: bootstrap.bgc._kku
    static method_1492(arg0: boolean): undefined {
        if (!field_5372) {
            return;
        }
        if (!field_5363) {
            return;
        }
        const var1 = method_4653(SoundType.field_1457);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1296().method_1333();
            var1[var2]!.method_1312(2);
            if (method_4642 !== undefined && arg0) {
                method_4642(
                    (
                        field_5388[var2]!.method_1296() as (
                            { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean }
                        ) & {
                            method_1333: () => unknown;
                        }
                    ).method_1333()
                );
            }
        }
        field_5376 = -1;
        field_5377 = -1;
    }

    // 822 obf: bootstrap.bgc._kkw
    static method_1497(arg0: number, arg1?: number): undefined {
        if (!field_5372) {
            return;
        }
        if (field_5374) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4653(SoundType.field_1457);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1313(150);
                }
            }
            field_5377 = field_5376;
            field_5376 = -1;
            const var3 = method_4650(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1473: unknown }).field_1473;
            const var5 = (method_4646 as ((arg0: typeof var4) => { method_1294: () => number } | undefined) & typeof method_4646)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1309: (arg0: number) => void }).method_1309(SubBussType.field_1439);
            (var5 as typeof var5 & { method_1297: (arg0: number) => void }).method_1297(1);
            (var5 as typeof var5 & { method_1300: (arg0: boolean, arg1: number) => void }).method_1300(false, 0);
            const var6 = {
                field_1466: var5,
                field_1472: SoundSystem,
                type: SoundType.field_1457
            };
            (
                var5 as typeof var5 & {
                    method_1303: (arg0: { field_1466: { method_1294: () => number }; field_1472: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1303(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5374 = true;
            field_5375 = var5;
            (method_4641 as ((arg0: typeof var5) => void) & typeof method_4641)(var5);
        }
    }

    // 822 obf: bootstrap.bgc._klf
    static method_1498(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._kit
            method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 822 obf: bootstrap._kiu
            method_1472: (
                arg0: unknown,
                arg1: {
                    field_1459: unknown;
                    method_1319: (arg0: number, arg1: boolean) => void;
                    method_1307: (arg0: unknown) => void;
                    method_1304: () => { type: unknown };
                    method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                    method_1320: () => unknown;
                    start: () => void;
                    method_1294: () => number;
                    method_1312: () => void;
                    method_1314: () => void;
                    method_1321: () => void;
                    method_1322: () => void;
                    method_1316: () => void;
                    method_1315: () => void;
                    method_1310: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 822 obf: bootstrap._kiw
            method_1473: (arg0: unknown) => undefined;

            // 822 obf: bootstrap._kiy
            method_1474: (arg0: unknown) => undefined;

            // 822 obf: bootstrap._kja
            method_1475: (arg0: unknown) => undefined;

            // 822 obf: bootstrap._kjb
            method_1476: () => void;

            // 822 obf: bootstrap._kjc
            method_1477: (arg0: boolean) => void;

            // 822 obf: bootstrap._kjd
            method_1478: () => void;

            // 822 obf: bootstrap._kje
            method_1479: () => void;

            // 822 obf: bootstrap._kjg
            method_1480: () => void;

            // 822 obf: bootstrap._kji
            method_1481: () => void;

            // 822 obf: bootstrap._kjk
            method_1482: () => void;

            // 822 obf: bootstrap._kjl
            method_1483: () => void;

            // 822 obf: bootstrap._kjn
            method_1484: () => void;

            // 822 obf: bootstrap._bg
            method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 822 obf: bootstrap._ekb
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 822 obf: bootstrap._kjo
            method_1485: (arg0: unknown, arg1: number) => void;

            // 822 obf: bootstrap._kjq
            method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 822 obf: bootstrap._kjr
            method_1352: (arg0?: unknown) => void;

            // 822 obf: bootstrap._pj
            service: (
                arg0: {
                    // 822 obf: bootstrap._kb
                    ready: () => unknown;

                    // 822 obf: bootstrap._koo
                    method_698: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._kom
                    method_697: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._kpa
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 822 obf: bootstrap._kkl
            method_1487: (arg0: number, arg1?: boolean) => void;

            // 822 obf: bootstrap._kjw
            method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;

            // 822 obf: bootstrap._kjx
            method_1489: (arg0?: {
                method_1304: () => { is3D: unknown; maxDistance: unknown };
                method_347: () => unknown;
                field_1459: unknown;
                start: () => void;
            }) => undefined;

            // 822 obf: bootstrap._kjz
            method_1490: (arg0: number) => void;

            // 822 obf: bootstrap._kka
            method_1491: (arg0: boolean) => void;

            // 822 obf: bootstrap._kku
            method_1492: (arg0: boolean) => undefined;

            // 822 obf: bootstrap._kkb
            method_1493: (arg0?: number[]) => undefined;

            // 822 obf: bootstrap._kkd
            method_1494: (arg0: number) => undefined;

            // 822 obf: bootstrap._kkn
            method_1495: (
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

            // 822 obf: bootstrap._kks
            method_1496: (arg0: number, arg1: number) => undefined;

            // 822 obf: bootstrap._kkw
            method_1497: (arg0: number, arg1?: number) => undefined;

            // 822 obf: bootstrap._klf
            method_1498: (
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

            // 822 obf: bootstrap._kli
            method_1499: (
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

            // 822 obf: bootstrap._klr
            method_1500: (
                arg0:
                    | {
                          method_1307: (arg0: unknown) => void;
                          method_1304: () => { type: unknown };
                          method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                          field_1459: unknown;
                          method_1320: () => unknown;
                          start: () => void;
                          method_1294: () => number;
                          method_1312: () => void;
                          method_1314: () => void;
                          method_1321: () => void;
                          method_1322: () => void;
                          method_1316: () => void;
                          method_1315: () => void;
                          method_1310: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 822 obf: bootstrap._klt
            method_1501: (arg0: unknown, arg1?: boolean) => undefined;

            // 822 obf: bootstrap._jf
            mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1294: () => number } | undefined {
        if (!field_5372) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, arg10!);
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1431;
        }
        if (arg6 !== SoundShape.field_1431) {
            if (!method_4645(field_5394, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1438;
        }
        const var1 = method_4650(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1473: unknown }).field_1473;
        const var3 = (method_4646 as ((arg0: typeof var2) => { method_1294: () => number } | undefined) & typeof method_4646)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1309: (arg0: unknown) => void }).method_1309(arg4);
        (
            var3 as typeof var3 & {
                method_1307: (arg0: {
                    // 822 obf: bootstrap._kit
                    method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 822 obf: bootstrap._kiu
                    method_1472: (
                        arg0: unknown,
                        arg1: {
                            field_1459: unknown;
                            method_1319: (arg0: number, arg1: boolean) => void;
                            method_1307: (arg0: unknown) => void;
                            method_1304: () => { type: unknown };
                            method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                            method_1320: () => unknown;
                            start: () => void;
                            method_1294: () => number;
                            method_1312: () => void;
                            method_1314: () => void;
                            method_1321: () => void;
                            method_1322: () => void;
                            method_1316: () => void;
                            method_1315: () => void;
                            method_1310: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 822 obf: bootstrap._kiw
                    method_1473: (arg0: unknown) => undefined;

                    // 822 obf: bootstrap._kiy
                    method_1474: (arg0: unknown) => undefined;

                    // 822 obf: bootstrap._kja
                    method_1475: (arg0: unknown) => undefined;

                    // 822 obf: bootstrap._kjb
                    method_1476: () => void;

                    // 822 obf: bootstrap._kjc
                    method_1477: (arg0: boolean) => void;

                    // 822 obf: bootstrap._kjd
                    method_1478: () => void;

                    // 822 obf: bootstrap._kje
                    method_1479: () => void;

                    // 822 obf: bootstrap._kjg
                    method_1480: () => void;

                    // 822 obf: bootstrap._kji
                    method_1481: () => void;

                    // 822 obf: bootstrap._kjk
                    method_1482: () => void;

                    // 822 obf: bootstrap._kjl
                    method_1483: () => void;

                    // 822 obf: bootstrap._kjn
                    method_1484: () => void;

                    // 822 obf: bootstrap._bg
                    method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 822 obf: bootstrap._ekb
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 822 obf: bootstrap._kjo
                    method_1485: (arg0: unknown, arg1: number) => void;

                    // 822 obf: bootstrap._kjq
                    method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 822 obf: bootstrap._kjr
                    method_1352: (arg0?: unknown) => void;

                    // 822 obf: bootstrap._pj
                    service: (
                        arg0: {
                            // 822 obf: bootstrap._kb
                            ready: () => unknown;

                            // 822 obf: bootstrap._koo
                            method_698: (arg0: Float32Array) => void;

                            // 822 obf: bootstrap._kom
                            method_697: (arg0: Float32Array) => void;

                            // 822 obf: bootstrap._kpa
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 822 obf: bootstrap._kkl
                    method_1487: (arg0: number, arg1?: boolean) => void;

                    // 822 obf: bootstrap._kjw
                    method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;

                    // 822 obf: bootstrap._kjx
                    method_1489: (arg0?: {
                        method_1304: () => { is3D: unknown; maxDistance: unknown };
                        method_347: () => unknown;
                        field_1459: unknown;
                        start: () => void;
                    }) => undefined;

                    // 822 obf: bootstrap._kjz
                    method_1490: (arg0: number) => void;

                    // 822 obf: bootstrap._kka
                    method_1491: (arg0: boolean) => void;

                    // 822 obf: bootstrap._kku
                    method_1492: (arg0: boolean) => undefined;

                    // 822 obf: bootstrap._kkb
                    method_1493: (arg0?: number[]) => undefined;

                    // 822 obf: bootstrap._kkd
                    method_1494: (arg0: number) => undefined;

                    // 822 obf: bootstrap._kkn
                    method_1495: (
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

                    // 822 obf: bootstrap._kks
                    method_1496: (arg0: number, arg1: number) => undefined;

                    // 822 obf: bootstrap._kkw
                    method_1497: (arg0: number, arg1?: number) => undefined;

                    // 822 obf: bootstrap._klf
                    method_1498: (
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

                    // 822 obf: bootstrap._kli
                    method_1499: (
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

                    // 822 obf: bootstrap._klr
                    method_1500: (
                        arg0:
                            | {
                                  method_1307: (arg0: unknown) => void;
                                  method_1304: () => { type: unknown };
                                  method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                  field_1459: unknown;
                                  method_1320: () => unknown;
                                  start: () => void;
                                  method_1294: () => number;
                                  method_1312: () => void;
                                  method_1314: () => void;
                                  method_1321: () => void;
                                  method_1322: () => void;
                                  method_1316: () => void;
                                  method_1315: () => void;
                                  method_1310: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 822 obf: bootstrap._klt
                    method_1501: (arg0: unknown, arg1?: boolean) => undefined;

                    // 822 obf: bootstrap._jf
                    mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                }) => void;
            }
        ).method_1307(arg5);
        if (arg6 !== SoundShape.field_1431) {
            (var3 as typeof var3 & { method_1298: (arg0: boolean) => void }).method_1298(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1413 * MapConstants.field_1133 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_1133 : 0;
            (var3 as typeof var3 & { method_1305: (arg0: number, arg1: number) => void }).method_1305(var4, var5);
            if (arg6 === SoundShape.field_1427) {
                const var6: {
                    // 822 obf: bootstrap.bgc.ab._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.ab._kky
                    field_1461: number;
                    // 822 obf: bootstrap.bgc.ab._kkz
                    field_1463: number;
                    // 822 obf: bootstrap.bgc.ab._klb
                    field_1462: number;
                    // 822 obf: bootstrap.bgc.ab.level
                    level: number;
                    // 822 obf: bootstrap.bgc.ab.width
                    width: number;
                    // 822 obf: bootstrap.bgc.ab.length
                    length: number;
                    // 822 obf: bootstrap.bgc.ab._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.ab.maxDistance
                    maxDistance: number;
                    // 822 obf: bootstrap.bgc.ab._klc
                    field_1343: boolean;
                    // 822 obf: bootstrap.bgc.ab._kld
                    field_1465: unknown[];
                    // 822 obf: bootstrap.bgc.ab._kle
                    field_1471: boolean;
                } = new (
                    method_4638 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 822 obf: bootstrap.bgc.ab._kko
                        field_1466: unknown;
                        // 822 obf: bootstrap.bgc.ab._kky
                        field_1461: number;
                        // 822 obf: bootstrap.bgc.ab._kkz
                        field_1463: number;
                        // 822 obf: bootstrap.bgc.ab._klb
                        field_1462: number;
                        // 822 obf: bootstrap.bgc.ab.level
                        level: number;
                        // 822 obf: bootstrap.bgc.ab.width
                        width: number;
                        // 822 obf: bootstrap.bgc.ab.length
                        length: number;
                        // 822 obf: bootstrap.bgc.ab._jw
                        field_1413: number;
                        // 822 obf: bootstrap.bgc.ab.maxDistance
                        maxDistance: number;
                        // 822 obf: bootstrap.bgc.ab._klc
                        field_1343: boolean;
                        // 822 obf: bootstrap.bgc.ab._kld
                        field_1465: unknown[];
                        // 822 obf: bootstrap.bgc.ab._kle
                        field_1471: boolean;
                    }) &
                        typeof method_4638
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1302: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 822 obf: bootstrap._kko
                                    field_1466: { method_1304: () => { type: number } };
                                    // 822 obf: bootstrap._uhs
                                    field_1338: unknown;

                                    // 822 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap._jwy
                                    method_1364: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 822 obf: bootstrap._jw
                                    field_1413: unknown;
                                    // 822 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 822 obf: bootstrap._jvt
                                    field_1351: number;
                                    // 822 obf: bootstrap._klk
                                    field_1467: Float32Array;
                                    // 822 obf: bootstrap._klm
                                    field_1468: Float32Array;
                                    // 822 obf: bootstrap._kln
                                    field_1469: Float32Array;
                                    // 822 obf: bootstrap._klo
                                    field_1470: Float32Array;
                                    // 822 obf: bootstrap.level
                                    level: unknown;
                                    // 822 obf: bootstrap._uhu
                                    field_1339: boolean;
                                    // 822 obf: bootstrap._uhw
                                    field_1340: number;
                                    // 822 obf: bootstrap._uhx
                                    field_1341: number;

                                    // 822 obf: bootstrap._jwo
                                    method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 822 obf: bootstrap._uhz
                                    field_1342: unknown;
                                    // 822 obf: bootstrap._kle
                                    field_1471: boolean;

                                    // 822 obf: bootstrap._jwn
                                    method_1365: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 822 obf: bootstrap._kld
                                    field_1465: number[];
                                }
                            ) => void,
                            arg1: {
                                // 822 obf: bootstrap.bgc.ab._kko
                                field_1466: unknown;
                                // 822 obf: bootstrap.bgc.ab._kky
                                field_1461: number;
                                // 822 obf: bootstrap.bgc.ab._kkz
                                field_1463: number;
                                // 822 obf: bootstrap.bgc.ab._klb
                                field_1462: number;
                                // 822 obf: bootstrap.bgc.ab.level
                                level: number;
                                // 822 obf: bootstrap.bgc.ab.width
                                width: number;
                                // 822 obf: bootstrap.bgc.ab.length
                                length: number;
                                // 822 obf: bootstrap.bgc.ab._jw
                                field_1413: number;
                                // 822 obf: bootstrap.bgc.ab.maxDistance
                                maxDistance: number;
                                // 822 obf: bootstrap.bgc.ab._klc
                                field_1343: boolean;
                                // 822 obf: bootstrap.bgc.ab._kld
                                field_1465: unknown[];
                                // 822 obf: bootstrap.bgc.ab._kle
                                field_1471: boolean;
                            }
                        ) => void;
                    }
                ).method_1302(method_4640, var6);
            } else if (arg6 === SoundShape.field_1428) {
                const var7: {
                    // 822 obf: bootstrap.bgc.ab._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.ab._kky
                    field_1461: number;
                    // 822 obf: bootstrap.bgc.ab._kkz
                    field_1463: number;
                    // 822 obf: bootstrap.bgc.ab._klb
                    field_1462: number;
                    // 822 obf: bootstrap.bgc.ab.level
                    level: number;
                    // 822 obf: bootstrap.bgc.ab.width
                    width: number;
                    // 822 obf: bootstrap.bgc.ab.length
                    length: number;
                    // 822 obf: bootstrap.bgc.ab._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.ab.maxDistance
                    maxDistance: number;
                    // 822 obf: bootstrap.bgc.ab._klc
                    field_1343: boolean;
                    // 822 obf: bootstrap.bgc.ab._kld
                    field_1465: unknown[];
                    // 822 obf: bootstrap.bgc.ab._kle
                    field_1471: boolean;
                } = new (
                    method_4638 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 822 obf: bootstrap.bgc.ab._kko
                        field_1466: unknown;
                        // 822 obf: bootstrap.bgc.ab._kky
                        field_1461: number;
                        // 822 obf: bootstrap.bgc.ab._kkz
                        field_1463: number;
                        // 822 obf: bootstrap.bgc.ab._klb
                        field_1462: number;
                        // 822 obf: bootstrap.bgc.ab.level
                        level: number;
                        // 822 obf: bootstrap.bgc.ab.width
                        width: number;
                        // 822 obf: bootstrap.bgc.ab.length
                        length: number;
                        // 822 obf: bootstrap.bgc.ab._jw
                        field_1413: number;
                        // 822 obf: bootstrap.bgc.ab.maxDistance
                        maxDistance: number;
                        // 822 obf: bootstrap.bgc.ab._klc
                        field_1343: boolean;
                        // 822 obf: bootstrap.bgc.ab._kld
                        field_1465: unknown[];
                        // 822 obf: bootstrap.bgc.ab._kle
                        field_1471: boolean;
                    }) &
                        typeof method_4638
                )(var3, arg8, arg9, arg7);
                var7.field_1471 = false;
                (
                    var3 as typeof var3 & {
                        method_1302: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 822 obf: bootstrap._uhs
                                    field_1338: unknown;

                                    // 822 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 822 obf: bootstrap._kky
                                    field_1461: number;
                                    // 822 obf: bootstrap._klb
                                    field_1462: number;
                                    // 822 obf: bootstrap._kkz
                                    field_1463: unknown;
                                    // 822 obf: bootstrap._jw
                                    field_1413: number;
                                    // 822 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 822 obf: bootstrap.width
                                    width: number;
                                    // 822 obf: bootstrap.length
                                    length: number;

                                    // 822 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap._jwy
                                    method_1364: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 822 obf: bootstrap._jvt
                                    field_1351: number;
                                    // 822 obf: bootstrap._klj
                                    field_1464: Float32Array;
                                    // 822 obf: bootstrap.level
                                    level: unknown;
                                    // 822 obf: bootstrap._uhu
                                    field_1339: boolean;
                                    // 822 obf: bootstrap._uhw
                                    field_1340: number;
                                    // 822 obf: bootstrap._uhx
                                    field_1341: number;

                                    // 822 obf: bootstrap._jwo
                                    method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 822 obf: bootstrap._uhz
                                    field_1342: unknown;
                                    // 822 obf: bootstrap._kld
                                    field_1465: number[];
                                }
                            ) => void,
                            arg1: {
                                // 822 obf: bootstrap.bgc.ab._kko
                                field_1466: unknown;
                                // 822 obf: bootstrap.bgc.ab._kky
                                field_1461: number;
                                // 822 obf: bootstrap.bgc.ab._kkz
                                field_1463: number;
                                // 822 obf: bootstrap.bgc.ab._klb
                                field_1462: number;
                                // 822 obf: bootstrap.bgc.ab.level
                                level: number;
                                // 822 obf: bootstrap.bgc.ab.width
                                width: number;
                                // 822 obf: bootstrap.bgc.ab.length
                                length: number;
                                // 822 obf: bootstrap.bgc.ab._jw
                                field_1413: number;
                                // 822 obf: bootstrap.bgc.ab.maxDistance
                                maxDistance: number;
                                // 822 obf: bootstrap.bgc.ab._klc
                                field_1343: boolean;
                                // 822 obf: bootstrap.bgc.ab._kld
                                field_1465: unknown[];
                                // 822 obf: bootstrap.bgc.ab._kle
                                field_1471: boolean;
                            }
                        ) => void;
                    }
                ).method_1302(method_4639, var7);
            } else if (arg6 === SoundShape.field_1429) {
                const var8: {
                    // 822 obf: bootstrap.bgc.ab._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.ab._kky
                    field_1461: number;
                    // 822 obf: bootstrap.bgc.ab._kkz
                    field_1463: number;
                    // 822 obf: bootstrap.bgc.ab._klb
                    field_1462: number;
                    // 822 obf: bootstrap.bgc.ab.level
                    level: number;
                    // 822 obf: bootstrap.bgc.ab.width
                    width: number;
                    // 822 obf: bootstrap.bgc.ab.length
                    length: number;
                    // 822 obf: bootstrap.bgc.ab._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.ab.maxDistance
                    maxDistance: number;
                    // 822 obf: bootstrap.bgc.ab._klc
                    field_1343: boolean;
                    // 822 obf: bootstrap.bgc.ab._kld
                    field_1465: unknown[];
                    // 822 obf: bootstrap.bgc.ab._kle
                    field_1471: boolean;
                } = new (
                    method_4638 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 822 obf: bootstrap.bgc.ab._kko
                        field_1466: unknown;
                        // 822 obf: bootstrap.bgc.ab._kky
                        field_1461: number;
                        // 822 obf: bootstrap.bgc.ab._kkz
                        field_1463: number;
                        // 822 obf: bootstrap.bgc.ab._klb
                        field_1462: number;
                        // 822 obf: bootstrap.bgc.ab.level
                        level: number;
                        // 822 obf: bootstrap.bgc.ab.width
                        width: number;
                        // 822 obf: bootstrap.bgc.ab.length
                        length: number;
                        // 822 obf: bootstrap.bgc.ab._jw
                        field_1413: number;
                        // 822 obf: bootstrap.bgc.ab.maxDistance
                        maxDistance: number;
                        // 822 obf: bootstrap.bgc.ab._klc
                        field_1343: boolean;
                        // 822 obf: bootstrap.bgc.ab._kld
                        field_1465: unknown[];
                        // 822 obf: bootstrap.bgc.ab._kle
                        field_1471: boolean;
                    }) &
                        typeof method_4638
                )(var3, arg8, arg9, arg7);
                var8.field_1343 = false;
                (
                    var3 as typeof var3 & {
                        method_1302: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 822 obf: bootstrap._kko
                                    field_1466: { method_1304: () => { type: number } };
                                    // 822 obf: bootstrap._uhs
                                    field_1338: unknown;

                                    // 822 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap._jwy
                                    method_1364: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 822 obf: bootstrap._jw
                                    field_1413: unknown;
                                    // 822 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 822 obf: bootstrap._jvt
                                    field_1351: number;
                                    // 822 obf: bootstrap._klk
                                    field_1467: Float32Array;
                                    // 822 obf: bootstrap._klm
                                    field_1468: Float32Array;
                                    // 822 obf: bootstrap._kln
                                    field_1469: Float32Array;
                                    // 822 obf: bootstrap._klo
                                    field_1470: Float32Array;
                                    // 822 obf: bootstrap.level
                                    level: unknown;
                                    // 822 obf: bootstrap._uhu
                                    field_1339: boolean;
                                    // 822 obf: bootstrap._uhw
                                    field_1340: number;
                                    // 822 obf: bootstrap._uhx
                                    field_1341: number;

                                    // 822 obf: bootstrap._jwo
                                    method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 822 obf: bootstrap._uhz
                                    field_1342: unknown;
                                    // 822 obf: bootstrap._kle
                                    field_1471: boolean;

                                    // 822 obf: bootstrap._jwn
                                    method_1365: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 822 obf: bootstrap._kld
                                    field_1465: number[];
                                }
                            ) => void,
                            arg1: {
                                // 822 obf: bootstrap.bgc.ab._kko
                                field_1466: unknown;
                                // 822 obf: bootstrap.bgc.ab._kky
                                field_1461: number;
                                // 822 obf: bootstrap.bgc.ab._kkz
                                field_1463: number;
                                // 822 obf: bootstrap.bgc.ab._klb
                                field_1462: number;
                                // 822 obf: bootstrap.bgc.ab.level
                                level: number;
                                // 822 obf: bootstrap.bgc.ab.width
                                width: number;
                                // 822 obf: bootstrap.bgc.ab.length
                                length: number;
                                // 822 obf: bootstrap.bgc.ab._jw
                                field_1413: number;
                                // 822 obf: bootstrap.bgc.ab.maxDistance
                                maxDistance: number;
                                // 822 obf: bootstrap.bgc.ab._klc
                                field_1343: boolean;
                                // 822 obf: bootstrap.bgc.ab._kld
                                field_1465: unknown[];
                                // 822 obf: bootstrap.bgc.ab._kle
                                field_1471: boolean;
                            }
                        ) => void;
                    }
                ).method_1302(method_4640, var8);
            } else if (arg6 === SoundShape.field_1430) {
                const var9: {
                    // 822 obf: bootstrap.bgc.ab._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.ab._kky
                    field_1461: number;
                    // 822 obf: bootstrap.bgc.ab._kkz
                    field_1463: number;
                    // 822 obf: bootstrap.bgc.ab._klb
                    field_1462: number;
                    // 822 obf: bootstrap.bgc.ab.level
                    level: number;
                    // 822 obf: bootstrap.bgc.ab.width
                    width: number;
                    // 822 obf: bootstrap.bgc.ab.length
                    length: number;
                    // 822 obf: bootstrap.bgc.ab._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.ab.maxDistance
                    maxDistance: number;
                    // 822 obf: bootstrap.bgc.ab._klc
                    field_1343: boolean;
                    // 822 obf: bootstrap.bgc.ab._kld
                    field_1465: unknown[];
                    // 822 obf: bootstrap.bgc.ab._kle
                    field_1471: boolean;
                } = new (
                    method_4638 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 822 obf: bootstrap.bgc.ab._kko
                        field_1466: unknown;
                        // 822 obf: bootstrap.bgc.ab._kky
                        field_1461: number;
                        // 822 obf: bootstrap.bgc.ab._kkz
                        field_1463: number;
                        // 822 obf: bootstrap.bgc.ab._klb
                        field_1462: number;
                        // 822 obf: bootstrap.bgc.ab.level
                        level: number;
                        // 822 obf: bootstrap.bgc.ab.width
                        width: number;
                        // 822 obf: bootstrap.bgc.ab.length
                        length: number;
                        // 822 obf: bootstrap.bgc.ab._jw
                        field_1413: number;
                        // 822 obf: bootstrap.bgc.ab.maxDistance
                        maxDistance: number;
                        // 822 obf: bootstrap.bgc.ab._klc
                        field_1343: boolean;
                        // 822 obf: bootstrap.bgc.ab._kld
                        field_1465: unknown[];
                        // 822 obf: bootstrap.bgc.ab._kle
                        field_1471: boolean;
                    }) &
                        typeof method_4638
                )(var3, arg8, arg9, arg7);
                var9.field_1471 = false;
                var9.field_1343 = false;
                (
                    var3 as typeof var3 & {
                        method_1302: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 822 obf: bootstrap._uhs
                                    field_1338: unknown;

                                    // 822 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 822 obf: bootstrap._kky
                                    field_1461: number;
                                    // 822 obf: bootstrap._klb
                                    field_1462: number;
                                    // 822 obf: bootstrap._kkz
                                    field_1463: unknown;
                                    // 822 obf: bootstrap._jw
                                    field_1413: number;
                                    // 822 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 822 obf: bootstrap.width
                                    width: number;
                                    // 822 obf: bootstrap.length
                                    length: number;

                                    // 822 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 822 obf: bootstrap._jwy
                                    method_1364: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 822 obf: bootstrap._jvt
                                    field_1351: number;
                                    // 822 obf: bootstrap._klj
                                    field_1464: Float32Array;
                                    // 822 obf: bootstrap.level
                                    level: unknown;
                                    // 822 obf: bootstrap._uhu
                                    field_1339: boolean;
                                    // 822 obf: bootstrap._uhw
                                    field_1340: number;
                                    // 822 obf: bootstrap._uhx
                                    field_1341: number;

                                    // 822 obf: bootstrap._jwo
                                    method_1366: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 822 obf: bootstrap._uhz
                                    field_1342: unknown;
                                    // 822 obf: bootstrap._kld
                                    field_1465: number[];
                                }
                            ) => void,
                            arg1: {
                                // 822 obf: bootstrap.bgc.ab._kko
                                field_1466: unknown;
                                // 822 obf: bootstrap.bgc.ab._kky
                                field_1461: number;
                                // 822 obf: bootstrap.bgc.ab._kkz
                                field_1463: number;
                                // 822 obf: bootstrap.bgc.ab._klb
                                field_1462: number;
                                // 822 obf: bootstrap.bgc.ab.level
                                level: number;
                                // 822 obf: bootstrap.bgc.ab.width
                                width: number;
                                // 822 obf: bootstrap.bgc.ab.length
                                length: number;
                                // 822 obf: bootstrap.bgc.ab._jw
                                field_1413: number;
                                // 822 obf: bootstrap.bgc.ab.maxDistance
                                maxDistance: number;
                                // 822 obf: bootstrap.bgc.ab._klc
                                field_1343: boolean;
                                // 822 obf: bootstrap.bgc.ab._kld
                                field_1465: unknown[];
                                // 822 obf: bootstrap.bgc.ab._kle
                                field_1471: boolean;
                            }
                        ) => void;
                    }
                ).method_1302(method_4639, var9);
            }
        }
        (var3 as typeof var3 & { method_1297: (arg0: number) => void }).method_1297(arg3 / 255);
        (var3 as typeof var3 & { method_1306: (arg0: number) => void }).method_1306(arg10 / 255);
        (var3 as typeof var3 & { method_1300: (arg0: boolean, arg1: number) => void }).method_1300(
            arg2 > 1 || arg2 < 0,
            arg2 > 0 ? arg2 - 1 : arg2
        );
        (
            var3 as typeof var3 & {
                method_1303: (arg0: {
                    // 822 obf: bootstrap.bgc.c._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.c._kkq
                    field_1472: {
                        method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1472: (
                            arg0: unknown,
                            arg1: {
                                field_1459: unknown;
                                method_1319: (arg0: number, arg1: boolean) => void;
                                method_1307: (arg0: {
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
                                    method_1482: unknown;
                                    method_1483: unknown;
                                    method_1484: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1485: unknown;
                                    method_1486: unknown;
                                    method_1352: unknown;
                                    service: unknown;
                                    method_1487: unknown;
                                    method_1488: unknown;
                                    method_1489: unknown;
                                    method_1490: unknown;
                                    method_1491: unknown;
                                    method_1492: unknown;
                                    method_1493: unknown;
                                    method_1494: unknown;
                                    method_1495: unknown;
                                    method_1496: unknown;
                                    method_1497: unknown;
                                    method_1498: unknown;
                                    method_1499: unknown;
                                    method_1500: unknown;
                                    method_1501: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1304: () => { type: unknown };
                                method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                method_1320: () => unknown;
                                start: () => void;
                                method_1294: () => number;
                                method_1312: () => void;
                                method_1314: () => void;
                                method_1321: () => void;
                                method_1322: () => void;
                                method_1316: () => void;
                                method_1315: () => void;
                                method_1310: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1473: (arg0: unknown) => undefined;
                        method_1474: (arg0: unknown) => undefined;
                        method_1475: (arg0: unknown) => undefined;
                        method_1476: () => void;
                        method_1477: (arg0: boolean) => void;
                        method_1478: () => void;
                        method_1479: () => void;
                        method_1480: () => void;
                        method_1481: () => void;
                        method_1482: () => void;
                        method_1483: () => void;
                        method_1484: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1485: (arg0: unknown, arg1: number) => void;
                        method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1352: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 822 obf: bootstrap._kb
                                ready: () => unknown;

                                // 822 obf: bootstrap._koo
                                method_698: (arg0: Float32Array) => void;

                                // 822 obf: bootstrap._kom
                                method_697: (arg0: Float32Array) => void;

                                // 822 obf: bootstrap._kpa
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1487: (arg0: number, arg1?: boolean) => void;
                        method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
                        method_1489: (arg0?: {
                            method_1304: () => { is3D: unknown; maxDistance: unknown };
                            method_347: () => unknown;
                            field_1459: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1490: (arg0: number) => void;
                        method_1491: (arg0: boolean) => void;
                        method_1492: (arg0: boolean) => undefined;
                        method_1493: (arg0?: number[]) => undefined;
                        method_1494: (arg0: number) => undefined;
                        method_1495: (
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
                        method_1496: (arg0: number, arg1: number) => undefined;
                        method_1497: (arg0: number, arg1?: number) => undefined;
                        method_1498: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1473: (arg0: unknown) => unknown;
                                method_1474: (arg0: unknown) => unknown;
                                method_1475: (arg0: unknown) => unknown;
                                method_1476: () => unknown;
                                method_1477: (arg0: unknown) => unknown;
                                method_1478: () => unknown;
                                method_1479: () => unknown;
                                method_1480: () => unknown;
                                method_1481: () => unknown;
                                method_1482: () => unknown;
                                method_1483: () => unknown;
                                method_1484: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1485: (arg0: unknown, arg1: unknown) => unknown;
                                method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1352: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1488: (arg0?: unknown) => unknown;
                                method_1489: (arg0?: unknown) => unknown;
                                method_1490: (arg0: unknown) => unknown;
                                method_1491: (arg0: unknown) => unknown;
                                method_1492: (arg0: unknown) => unknown;
                                method_1493: (arg0?: unknown) => unknown;
                                method_1494: (arg0: unknown) => unknown;
                                method_1495: (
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
                                method_1496: (arg0: unknown, arg1: unknown) => unknown;
                                method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1498: (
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
                                method_1499: (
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
                                method_1500: (arg0: unknown) => unknown;
                                method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1499: (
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
                        method_1500: (
                            arg0:
                                | {
                                      method_1307: (arg0: {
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
                                          method_1482: unknown;
                                          method_1483: unknown;
                                          method_1484: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1485: unknown;
                                          method_1486: unknown;
                                          method_1352: unknown;
                                          service: unknown;
                                          method_1487: unknown;
                                          method_1488: unknown;
                                          method_1489: unknown;
                                          method_1490: unknown;
                                          method_1491: unknown;
                                          method_1492: unknown;
                                          method_1493: unknown;
                                          method_1494: unknown;
                                          method_1495: unknown;
                                          method_1496: unknown;
                                          method_1497: unknown;
                                          method_1498: unknown;
                                          method_1499: unknown;
                                          method_1500: unknown;
                                          method_1501: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1304: () => { type: unknown };
                                      method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                      field_1459: unknown;
                                      method_1320: () => unknown;
                                      start: () => void;
                                      method_1294: () => number;
                                      method_1312: () => void;
                                      method_1314: () => void;
                                      method_1321: () => void;
                                      method_1322: () => void;
                                      method_1316: () => void;
                                      method_1315: () => void;
                                      method_1310: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 822 obf: bootstrap.bgc.c.type
                    type: unknown;
                    // 822 obf: bootstrap.bgc.c._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1303(
            new (
                method_4654 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 822 obf: bootstrap.bgc.c._kko
                    field_1466: unknown;
                    // 822 obf: bootstrap.bgc.c._kkq
                    field_1472: {
                        method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1472: (
                            arg0: unknown,
                            arg1: {
                                field_1459: unknown;
                                method_1319: (arg0: number, arg1: boolean) => void;
                                method_1307: (arg0: {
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
                                    method_1482: unknown;
                                    method_1483: unknown;
                                    method_1484: unknown;
                                    method_1: unknown;
                                    addBuss: unknown;
                                    method_1485: unknown;
                                    method_1486: unknown;
                                    method_1352: unknown;
                                    service: unknown;
                                    method_1487: unknown;
                                    method_1488: unknown;
                                    method_1489: unknown;
                                    method_1490: unknown;
                                    method_1491: unknown;
                                    method_1492: unknown;
                                    method_1493: unknown;
                                    method_1494: unknown;
                                    method_1495: unknown;
                                    method_1496: unknown;
                                    method_1497: unknown;
                                    method_1498: unknown;
                                    method_1499: unknown;
                                    method_1500: unknown;
                                    method_1501: unknown;
                                    mainDraw: unknown;
                                }) => void;
                                method_1304: () => { type: unknown };
                                method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                method_1320: () => unknown;
                                start: () => void;
                                method_1294: () => number;
                                method_1312: () => void;
                                method_1314: () => void;
                                method_1321: () => void;
                                method_1322: () => void;
                                method_1316: () => void;
                                method_1315: () => void;
                                method_1310: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1473: (arg0: unknown) => undefined;
                        method_1474: (arg0: unknown) => undefined;
                        method_1475: (arg0: unknown) => undefined;
                        method_1476: () => void;
                        method_1477: (arg0: boolean) => void;
                        method_1478: () => void;
                        method_1479: () => void;
                        method_1480: () => void;
                        method_1481: () => void;
                        method_1482: () => void;
                        method_1483: () => void;
                        method_1484: () => void;
                        method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1485: (arg0: unknown, arg1: number) => void;
                        method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1352: (arg0?: unknown) => void;
                        service: (
                            arg0: {
                                // 822 obf: bootstrap._kb
                                ready: () => unknown;

                                // 822 obf: bootstrap._koo
                                method_698: (arg0: Float32Array) => void;

                                // 822 obf: bootstrap._kom
                                method_697: (arg0: Float32Array) => void;

                                // 822 obf: bootstrap._kpa
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1487: (arg0: number, arg1?: boolean) => void;
                        method_1488: (arg0?: { method_1304: () => { type: unknown }; method_1312: () => void }) => undefined;
                        method_1489: (arg0?: {
                            method_1304: () => { is3D: unknown; maxDistance: unknown };
                            method_347: () => unknown;
                            field_1459: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1490: (arg0: number) => void;
                        method_1491: (arg0: boolean) => void;
                        method_1492: (arg0: boolean) => undefined;
                        method_1493: (arg0?: number[]) => undefined;
                        method_1494: (arg0: number) => undefined;
                        method_1495: (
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
                        method_1496: (arg0: number, arg1: number) => undefined;
                        method_1497: (arg0: number, arg1?: number) => undefined;
                        method_1498: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1471: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1472: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1473: (arg0: unknown) => unknown;
                                method_1474: (arg0: unknown) => unknown;
                                method_1475: (arg0: unknown) => unknown;
                                method_1476: () => unknown;
                                method_1477: (arg0: unknown) => unknown;
                                method_1478: () => unknown;
                                method_1479: () => unknown;
                                method_1480: () => unknown;
                                method_1481: () => unknown;
                                method_1482: () => unknown;
                                method_1483: () => unknown;
                                method_1484: () => unknown;
                                method_1: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1485: (arg0: unknown, arg1: unknown) => unknown;
                                method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1352: (arg0?: unknown) => unknown;
                                service: (arg0: unknown, arg1: unknown) => unknown;
                                method_1487: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1488: (arg0?: unknown) => unknown;
                                method_1489: (arg0?: unknown) => unknown;
                                method_1490: (arg0: unknown) => unknown;
                                method_1491: (arg0: unknown) => unknown;
                                method_1492: (arg0: unknown) => unknown;
                                method_1493: (arg0?: unknown) => unknown;
                                method_1494: (arg0: unknown) => unknown;
                                method_1495: (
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
                                method_1496: (arg0: unknown, arg1: unknown) => unknown;
                                method_1497: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1498: (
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
                                method_1499: (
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
                                method_1500: (arg0: unknown) => unknown;
                                method_1501: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1499: (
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
                        method_1500: (
                            arg0:
                                | {
                                      method_1307: (arg0: {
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
                                          method_1482: unknown;
                                          method_1483: unknown;
                                          method_1484: unknown;
                                          method_1: unknown;
                                          addBuss: unknown;
                                          method_1485: unknown;
                                          method_1486: unknown;
                                          method_1352: unknown;
                                          service: unknown;
                                          method_1487: unknown;
                                          method_1488: unknown;
                                          method_1489: unknown;
                                          method_1490: unknown;
                                          method_1491: unknown;
                                          method_1492: unknown;
                                          method_1493: unknown;
                                          method_1494: unknown;
                                          method_1495: unknown;
                                          method_1496: unknown;
                                          method_1497: unknown;
                                          method_1498: unknown;
                                          method_1499: unknown;
                                          method_1500: unknown;
                                          method_1501: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1304: () => { type: unknown };
                                      method_1296: () => { method_1333: unknown } | { method_1295: unknown };
                                      field_1459: unknown;
                                      method_1320: () => unknown;
                                      start: () => void;
                                      method_1294: () => number;
                                      method_1312: () => void;
                                      method_1314: () => void;
                                      method_1321: () => void;
                                      method_1322: () => void;
                                      method_1316: () => void;
                                      method_1315: () => void;
                                      method_1310: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                    };
                    // 822 obf: bootstrap.bgc.c.type
                    type: unknown;
                    // 822 obf: bootstrap.bgc.c._jw
                    field_1413: number;
                    // 822 obf: bootstrap.bgc.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4654
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 822 obf: bootstrap.bgc._kli
    static method_1499(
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
        if (!field_5372) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1498 as ((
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
            ) => { method_1294: () => number } | undefined) &
                typeof SoundSystem.method_1498
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1319: (arg0: number | undefined, arg1: boolean) => void }).method_1319(arg10, false);
            }
            (method_4641 as ((arg0: typeof var1) => void) & typeof method_4641)(var1);
        }
    }

    // 822 obf: bootstrap.bgc._klr
    static readonly method_1500: (
        arg0:
            | {
                  // 822 obf: bootstrap._pyt
                  method_1307: (arg0: {
                      method_1471: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1472: (
                          arg0: unknown,
                          arg1: {
                              field_1459: unknown;
                              method_1319: (arg0: unknown, arg1: unknown) => unknown;
                              method_1307: unknown;
                              method_1304: () => unknown;
                              method_1296: () => unknown;
                              method_1320: () => unknown;
                              start: () => unknown;
                              method_1294: () => unknown;
                              method_1312: () => unknown;
                              method_1314: () => unknown;
                              method_1321: () => unknown;
                              method_1322: () => unknown;
                              method_1316: () => unknown;
                              method_1315: () => unknown;
                              method_1310: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1473: (arg0: unknown) => undefined;
                      method_1474: (arg0: unknown) => undefined;
                      method_1475: (arg0: unknown) => undefined;
                      method_1476: () => void;
                      method_1477: (arg0: boolean) => void;
                      method_1478: () => void;
                      method_1479: () => void;
                      method_1480: () => void;
                      method_1481: () => void;
                      method_1482: () => void;
                      method_1483: () => void;
                      method_1484: () => void;
                      method_1: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1485: (arg0: unknown, arg1: number) => void;
                      method_1486: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1352: (arg0?: unknown) => void;
                      service: (
                          arg0: {
                              ready: () => unknown;
                              method_698: (arg0: unknown) => unknown;
                              method_697: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1487: (arg0: number, arg1?: boolean) => void;
                      method_1488: (arg0?: SoundInstance) => undefined;
                      method_1489: (arg0?: {
                          method_1304: () => unknown;
                          method_347: () => unknown;
                          field_1459: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1490: (arg0: number) => void;
                      method_1491: (arg0: boolean) => void;
                      method_1492: (arg0: boolean) => undefined;
                      method_1493: (arg0?: number[]) => undefined;
                      method_1494: (arg0: number) => undefined;
                      method_1495: (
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
                      method_1496: (arg0: number, arg1: number) => undefined;
                      method_1497: (arg0: number, arg1?: number) => undefined;
                      method_1498: (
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
                      method_1499: (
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
                      method_1500: (arg0: unknown) => undefined;
                      method_1501: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  }) => void;

                  // 822 obf: bootstrap._pyo
                  method_1304: () => { type: number };

                  // 822 obf: bootstrap._pya
                  method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };
                  // 822 obf: bootstrap._kiv
                  field_1459: unknown;

                  // 822 obf: bootstrap._pzo
                  method_1320: () => unknown;

                  // 822 obf: bootstrap.start
                  start: () => void;

                  // 822 obf: bootstrap._bue
                  method_1294: () => number;

                  // 822 obf: bootstrap._pzd
                  method_1312: () => void;

                  // 822 obf: bootstrap._pzg
                  method_1314: () => void;

                  // 822 obf: bootstrap._pzp
                  method_1321: () => void;

                  // 822 obf: bootstrap._pzq
                  method_1322: () => void;

                  // 822 obf: bootstrap._bul
                  method_1316: () => void;

                  // 822 obf: bootstrap._pzh
                  method_1315: () => void;

                  // 822 obf: bootstrap._pyz
                  method_1310: () => unknown;
              }
            | undefined
    ) => void = method_4641;

    // 822 obf: bootstrap.bgc._klt
    static method_1501(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5372) {
            return;
        }
        let var1:
            | typeof field_5389
            | (
                  | {
                        method_1304: () => { type: number };
                        method_1296: () => { method_1333: () => unknown } | { method_1333: () => number } | { method_1295: () => boolean };
                        field_1459: unknown;
                        method_1320: () => unknown;
                        start: () => void;
                        method_1294: () => number;
                        method_1312: () => void;
                        method_1314: () => void;
                        method_1321: () => void;
                        method_1322: () => void;
                        method_1316: () => void;
                        method_1315: () => void;
                        method_1310: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5388;
        } else {
            var1 = field_5389;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1294();
            const var5 = (
                var3 as { method_1294: () => number; method_1311: (arg0: { method_1332: () => { method_1294: unknown } }) => void } & {
                    method_1310: () => unknown;
                }
            ).method_1310();
            const var6 = SoundManager.method_1399(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as { method_1294: () => number; method_1311: (arg0: { method_1332: () => { method_1294: unknown } }) => void } & {
                        method_1312: (arg0: number) => void;
                    }
                ).method_1312(0.15);
            }
        }
    }

    // 822 obf: bootstrap.bgc._jf
    static mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}
}

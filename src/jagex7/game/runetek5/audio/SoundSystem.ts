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

// 780 obf: bootstrap.qg.ab

// 780 obf: bootstrap.qg.ab

// 780 obf: bootstrap.qg.c

// 780 obf: bootstrap.qg.c

// 780 obf: bootstrap.qg.ab
let method_4381: {
    // 780 obf: bootstrap.qg.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 780 obf: bootstrap.qg.ab._kcx
        field_1380: unknown;
        // 780 obf: bootstrap.qg.ab._kdd
        field_1375: number;
        // 780 obf: bootstrap.qg.ab._kde
        field_1377: number;
        // 780 obf: bootstrap.qg.ab._kdf
        field_1376: number;
        // 780 obf: bootstrap.qg.ab.level
        level: number;
        // 780 obf: bootstrap.qg.ab.width
        width: number;
        // 780 obf: bootstrap.qg.ab.length
        length: number;
        // 780 obf: bootstrap.qg.ab._jf
        field_1368: number;
        // 780 obf: bootstrap.qg.ab.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap.qg.ab._kdh
        field_1199: boolean;
        // 780 obf: bootstrap.qg.ab._kdj
        field_1379: unknown[];
        // 780 obf: bootstrap.qg.ab._kdk
        field_1385: boolean;
    };

    // 780 obf: bootstrap.qg.ab.<init>
    (
        this: {
            // 780 obf: bootstrap.qg.ab._kcx
            field_1380: unknown;
            // 780 obf: bootstrap.qg.ab._kdd
            field_1375: number;
            // 780 obf: bootstrap.qg.ab._kde
            field_1377: number;
            // 780 obf: bootstrap.qg.ab._kdf
            field_1376: number;
            // 780 obf: bootstrap.qg.ab.level
            level: number;
            // 780 obf: bootstrap.qg.ab.width
            width: number;
            // 780 obf: bootstrap.qg.ab.length
            length: number;
            // 780 obf: bootstrap.qg.ab._jf
            field_1368: number;
            // 780 obf: bootstrap.qg.ab.maxDistance
            maxDistance: number;
            // 780 obf: bootstrap.qg.ab._kdh
            field_1199: boolean;
            // 780 obf: bootstrap.qg.ab._kdj
            field_1379: unknown[];
            // 780 obf: bootstrap.qg.ab._kdk
            field_1385: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 780 mapped synthetic member
    prototype: object;
};
// 780 obf: bootstrap.qg.f
let method_4382: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tgt
        field_1194: unknown;

        // 780 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 780 obf: bootstrap._kdd
        field_1375: number;
        // 780 obf: bootstrap._kdf
        field_1376: number;
        // 780 obf: bootstrap._kde
        field_1377: unknown;
        // 780 obf: bootstrap._jf
        field_1368: number;
        // 780 obf: bootstrap.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.length
        length: number;

        // 780 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 780 obf: bootstrap._jpq
        method_1146: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 780 obf: bootstrap._joj
        field_1205: number;
        // 780 obf: bootstrap._kds
        field_1378: Float32Array;
        // 780 obf: bootstrap.level
        level: unknown;
        // 780 obf: bootstrap._tgv
        field_1195: boolean;
        // 780 obf: bootstrap._tgx
        field_1196: number;
        // 780 obf: bootstrap._tgy
        field_1197: number;

        // 780 obf: bootstrap._jpf
        method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 780 obf: bootstrap._tha
        field_1198: unknown;
        // 780 obf: bootstrap._kdj
        field_1379: number[];
    }
) => void;
// 780 obf: bootstrap.qg.a
let method_4383: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._kcx
        field_1380: { method_1190: () => { type: number } };
        // 780 obf: bootstrap._tgt
        field_1194: unknown;

        // 780 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 780 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 780 obf: bootstrap._jpq
        method_1146: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 780 obf: bootstrap._jf
        field_1368: unknown;
        // 780 obf: bootstrap.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap._joj
        field_1205: number;
        // 780 obf: bootstrap._kdu
        field_1381: Float32Array;
        // 780 obf: bootstrap._kdv
        field_1382: Float32Array;
        // 780 obf: bootstrap._kdx
        field_1383: Float32Array;
        // 780 obf: bootstrap._kdz
        field_1384: Float32Array;
        // 780 obf: bootstrap.level
        level: unknown;
        // 780 obf: bootstrap._tgv
        field_1195: boolean;
        // 780 obf: bootstrap._tgx
        field_1196: number;
        // 780 obf: bootstrap._tgy
        field_1197: number;

        // 780 obf: bootstrap._jpf
        method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 780 obf: bootstrap._tha
        field_1198: unknown;
        // 780 obf: bootstrap._kdk
        field_1385: boolean;

        // 780 obf: bootstrap._jpe
        method_1147: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 780 obf: bootstrap._kdj
        field_1379: number[];
    }
) => void;
// 780 obf: bootstrap.qg.P
let method_4384: (
    arg0:
        | {
              // 780 obf: bootstrap._pji
              method_1192: (arg0: {
                  method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1363: (
                      arg0: undefined,
                      arg1?:
                          | {
                                field_1374: undefined;
                                method_1192: unknown;
                                method_1190: () => unknown;
                                method_1138: () => unknown;
                                start: () => unknown;
                                method_1183: () => unknown;
                                method_1136: () => unknown;
                                method_1196: () => unknown;
                                method_1124: () => unknown;
                                method_1197: () => unknown;
                                method_1195: () => unknown;
                            }
                          | undefined
                  ) => undefined;
                  method_1364: (arg0: unknown) => undefined;
                  method_1365: (arg0: unknown) => undefined;
                  method_1366: (arg0: unknown) => undefined;
                  method_1367: () => void;
                  method_1368: (arg0: boolean) => void;
                  method_1369: () => void;
                  method_1370: () => void;
                  method_1371: () => void;
                  method_1372: () => void;
                  method_1373: () => void;
                  method_1374: () => void;
                  method_1375: () => void;
                  method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1376: (arg0: unknown, arg1: number) => void;
                  method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1126: (arg0?: unknown) => void;
                  method_452: (
                      arg0: {
                          ready: () => unknown;
                          method_1308: (arg0: unknown) => unknown;
                          method_1307: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1378: (arg0: number, arg1?: boolean) => void;
                  method_1379: (arg0?: SoundInstance) => undefined;
                  method_1380: (arg0?: {
                      method_1190: () => unknown;
                      method_842: () => unknown;
                      field_1374: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1381: (arg0: number) => void;
                  method_1382: (arg0: boolean) => void;
                  method_1383: (arg0: boolean) => undefined;
                  method_1384: (arg0?: number[]) => undefined;
                  method_1385: (arg0: number) => undefined;
                  method_1386: (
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
                  method_1387: (arg0: number, arg1: number) => undefined;
                  method_1388: (arg0: number, arg1?: number) => undefined;
                  method_1389: (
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
                      arg10?: number,
                      arg11?: undefined
                  ) => undefined;
                  method_1390: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: SoundBounds,
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number
                  ) => undefined;
                  method_1391: (arg0: unknown) => undefined;
                  method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 780 obf: bootstrap._pjd
              method_1190: () => { type: number };

              // 780 obf: bootstrap._pis
              method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
              // 780 obf: bootstrap._kbf
              field_1374: undefined;

              // 780 obf: bootstrap.start
              start: () => void;

              // 780 obf: bootstrap._btw
              method_1183: () => number;

              // 780 obf: bootstrap._pjq
              method_1136: () => void;

              // 780 obf: bootstrap._pjr
              method_1196: () => void;

              // 780 obf: bootstrap._bue
              method_1124: () => void;

              // 780 obf: bootstrap._pjt
              method_1197: () => void;

              // 780 obf: bootstrap._pjo
              method_1195: () => unknown;
          }
        | undefined
) => void;
// 780 obf: bootstrap.qg.I
let method_4385: (
    arg0: {
        // 780 obf: bootstrap._bdj
        method_842: () => unknown;
    },
    arg1: number,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._jf
        field_1368: unknown;
        // 780 obf: bootstrap.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap._kef
        field_1386: ModelRT7;
        // 780 obf: bootstrap._kee
        field_1387: Float32Array;
        // 780 obf: bootstrap._bqj
        field_1109: Float32Array;
        // 780 obf: bootstrap._bql
        field_1110: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;
// 780 obf: bootstrap.qg.M
let method_4386: (
    arg0: {
        // 780 obf: bootstrap._bdj
        method_842: () => unknown;
    },
    arg1: number,
    arg2: Float32Array | number[],
    arg3: {
        // 780 obf: bootstrap.boxWidth
        boxWidth: number;
        // 780 obf: bootstrap.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap.boxLength
        boxLength: number;
        // 780 obf: bootstrap._kej
        field_1388: ModelRT7;
        // 780 obf: bootstrap._keh
        field_1389: Float32Array;
        // 780 obf: bootstrap._bql
        field_1110: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;

// Candidate method: _bi = init
// Candidate method: _kbi = stopGroup
// Candidate method: _kbw = setMixBussLevel
// Candidate method: _kda = preloadSong
// Candidate method: _kdb = stopSong

// 780 obf: bootstrap.qg.K
let field_5044 = false;
// 780 obf: bootstrap.qg.O
let field_5045 = true;
// 780 obf: bootstrap.qg.A
let field_5046 = false;
// 780 obf: bootstrap.qg.E
let field_5047 = false;
// 780 obf: bootstrap.qg.x
let field_5048 = false;
// 780 obf: bootstrap.qg.j
let field_5049 = false;
// 780 obf: bootstrap.qg.n
let field_5050 = false;
// 780 obf: bootstrap.qg.g
let field_5051 = false;
// 780 obf: bootstrap.qg.ad
let field_5052 = false;
// 780 obf: bootstrap.qg.ai
let field_5053 = false;
// 780 obf: bootstrap.qg.Z
let field_5054 = false;
// 780 obf: bootstrap.qg.S
let method_4387: (arg0: unknown) => unknown;
// 780 obf: bootstrap.qg.V
let method_4388: (arg0: unknown) => unknown;
// 780 obf: bootstrap.qg.T
const field_5055: unknown[] = [];
// 780 obf: bootstrap.qg.i
let field_5056 = false;
// 780 obf: bootstrap.qg.o
let field_5057: { method_1183: () => number } | undefined;
// 780 obf: bootstrap.qg.R
let field_5058: number;
// 780 obf: bootstrap.qg.ae
let field_5059: number;
// 780 obf: bootstrap.qg.z
let field_5060 = 4e3;
// 780 obf: bootstrap.qg.b
let field_5061 = 2;
// 780 obf: bootstrap.qg.u
let field_5062 = 7 * MapConstants.field_937;
// 780 obf: bootstrap.qg.ag
let field_5063 = 15 * MapConstants.field_937;
// 780 obf: bootstrap.qg.X
let field_5064 = false;
// 780 obf: bootstrap.qg.L
let field_5065:
    | {
          method_1183: () => number;
          method_1138: () => { method_1200: () => unknown } | { method_1200: () => number };
          start: () => void;
          method_1136: () => void;
      }
    | null
    | undefined = null;
// 780 obf: bootstrap.qg.B
let field_5066 = false;

// 780 obf: bootstrap.qg.W
const field_5067 = new Float32Array(3);
// 780 obf: bootstrap.qg.af
let field_5068 = 32;
// 780 obf: bootstrap.qg.H
let field_5069 = 0;
// 780 obf: bootstrap.qg.h
const field_5070: (
    | {
          method_1190: () => { type: number };
          method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
          field_1374: undefined;
          start: () => void;
          method_1183: () => number;
          method_1136: () => void;
          method_1196: () => void;
          method_1124: () => void;
          method_1197: () => void;
          method_1195: () => unknown;
      }
    | undefined
)[] = [];
// 780 obf: bootstrap.qg.y
const field_5071: {
    method_1183: () => number;
    method_1137: (arg0: { method_1199: () => { method_1183: unknown } }) => void;
    method_1190: () => {
        type: number;
        field_1368: unknown;
        maxDistance: number;
        field_1386: ModelRT7;
        field_1387: Float32Array;
        field_1109: Float32Array;
        field_1110: Float32Array;
        boxWidth: number;
        boxLength: number;
        field_1388: ModelRT7;
        field_1389: Float32Array;
    };
    method_1132: () => unknown;
    method_1186: () => boolean;
    method_842: () => unknown;
}[] = [];
// 780 obf: bootstrap.qg.e
const field_5072: ({ field_1391: { method_1124: () => void; method_1200: () => number } | undefined; field_1392: boolean } | undefined)[] =
    [];
// 780 obf: bootstrap.qg.N
let field_5073: Float32Array | undefined = undefined;
// 780 obf: bootstrap.qg.Y
let field_5074: ClientOptions;
// 780 obf: bootstrap.qg.C
let field_5075: Float32Array;
// 780 obf: bootstrap.qg.aa
let field_5076:
    | {
          // 780 obf: bootstrap._gqs
          field_953: unknown;
          // 780 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 780 obf: bootstrap.qg.t
let field_5077: Float32Array;
// 780 obf: bootstrap.qg.Q
let field_5078: Float32Array;
// 780 obf: bootstrap.qg.D
let field_5079: LRUCache;
// 780 obf: bootstrap.qg.r
let field_5080 = -1;
// 780 obf: bootstrap.qg.F
let field_5081 = true;

// 780 obf: bootstrap.qg.q
const method_4389 = (): void => {
    SoundManager.addBuss(BussType.field_1360, undefined, 0.5, {
        field_1183: field_5074.field_1323,
        method_1107: field_5074.field_1323.getValue,
        field_1184: 255
    });
    SoundManager.addBuss(BussType.field_1361, undefined, 1, {
        field_1183: field_5074.field_1326,
        method_1107: field_5074.field_1326.getValue,
        field_1184: 255
    });
    SoundManager.addBuss(BussType.field_1362, undefined, 1, {
        field_1183: field_5074.field_1327,
        method_1107: field_5074.field_1327.getValue,
        field_1184: 255
    });
    SoundManager.addBuss(BussType.field_1363, undefined, 0.8, {
        field_1183: field_5074.field_1324,
        method_1107: field_5074.field_1324.getValue,
        field_1184: 255
    });
    SoundManager.addBuss(BussType.field_1364, undefined, 1, {
        field_1183: field_5074.field_1325,
        method_1107: field_5074.field_1325.getValue,
        field_1184: 255
    });
    SoundManager.addBuss(SubBussType.field_1269, BussType.field_1361, 1);
    SoundManager.addBuss(SubBussType.field_1270, BussType.field_1364, 1);
    SoundManager.addBuss(SubBussType.field_1268, BussType.field_1360, 1);
    SoundManager.addBuss(SubBussType.field_1271, BussType.field_1360, 1);
    SoundManager.addBuss(SubBussType.field_1272, BussType.field_1360, 1);
    SoundManager.addBuss(SubBussType.field_1273, BussType.field_1360, 1);
    SoundManager.addBuss(SubBussType.field_1274, BussType.field_1360, 1);
    SoundManager.addBuss(SubBussType.field_1275, BussType.field_1363, 1);
    SoundManager.addBuss(SubBussType.field_1277, SubBussType.field_1275, 1);
    SoundManager.addBuss(SubBussType.field_1276, SubBussType.field_1275, 1);
    (SoundManager.method_1127(SubBussType.field_1269) as { method_1113: (arg0: number) => void }).method_1113(0.75);
    (SoundManager.method_1127(SubBussType.field_1270) as { method_1113: (arg0: number) => void }).method_1113(0.5);
};

// 780 obf: bootstrap.qg.s
const method_4390 = (
    arg0:
        | {
              // 780 obf: bootstrap._gqs
              field_953: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5067) => number[]) & typeof vec3.method_23)(
        arg0!.field_953 as number[],
        arg1,
        field_5067
    );
    const var1 = arg2 * MapConstants.field_937;
    if ((vec3.length as ((arg0: typeof field_5067) => number) & typeof vec3.length)(field_5067) > var1) {
        return false;
    }
    return true;
};

// 780 obf: bootstrap.qg.v
const method_4391 = (arg0: { method_1199: () => { method_1183: () => number } }) => {
    for (let var1 = 0; var1 < field_5071.length; var1++) {
        const var2 = field_5071[var1];
        if (var2.method_1183() === SoundInstanceState.field_1209) {
            var2.method_1137(arg0);
            return var2;
        }
    }
    if (field_5071.length >= field_5068) {
        return undefined;
    }
    const var3 = arg0.method_1199();
    field_5071.push(
        var3 as {
            method_1183: () => number;
            method_1137: (arg0: { method_1199: () => { method_1183: unknown } }) => void;
            method_1190: () => {
                type: number;
                field_1368: unknown;
                maxDistance: number;
                field_1386: ModelRT7;
                field_1387: Float32Array;
                field_1109: Float32Array;
                field_1110: Float32Array;
                boxWidth: number;
                boxLength: number;
                field_1388: ModelRT7;
                field_1389: Float32Array;
            };
            method_1132: () => unknown;
            method_1186: () => boolean;
            method_842: () => unknown;
        }
    );
    return var3;
};

// 780 obf: bootstrap.qg.J
const method_4392 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1127(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1123: () => number }).method_1123() > 0.01;
    }
    return false;
};

// 780 obf: bootstrap.qg.G
const method_4393 = (arg0: number, arg1: boolean) => {
    const var1 = field_5079.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5072.length; var2++) {
            if (field_5072[var2]!.field_1391!.method_1200() === arg0 && field_5072[var2]!.field_1392 === arg1) {
                return field_5072[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 780 obf: bootstrap.qg.k
const method_4395 = (arg0: number) => {
    if (!field_5054) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4396(arg0, false);
};

// 780 obf: bootstrap.qg.p
const method_4396 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5081) {
        return undefined;
    }
    let var1 = method_4393(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_906;
        } else {
            var2 = Js5Archive.field_881;
        }
        var1 = SoundManager.method_1207(Js5ResourceProvider, var2, arg0, method_4397, arg1) as
            { field_1391: { method_1124: () => void; method_1200: () => number } | undefined; field_1392: boolean } | undefined;
        var1 = {
            field_1391: var1,
            field_1392: arg1
        };
        (field_5072.push as ((arg0: typeof var1) => number) & typeof field_5072.push)(var1);
    }
    return var1;
};

// 780 obf: bootstrap.qg.ah
const method_4397 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5072.length; var1++) {
        if (field_5072[var1]!.field_1391 === arg0) {
            field_5072.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5079.put as ((arg0: { field_1391: unknown; field_1392: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5079.put
        )(
            {
                field_1391: arg0,
                field_1392: arg3
            },
            arg1,
            arg2
        );
    }
};

// 780 obf: bootstrap.qg.d
const method_4398 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5070.length; var1++) {
        if ((field_5070[var1]!.method_1138() as ({ method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean }) & { method_1200: () => number }).method_1200() === arg0 && (field_5070[var1]!.method_1138() as ({ method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean }) & { method_1184: () => boolean }).method_1184() === arg1 && field_5070[var1] !== field_5065) {
            return true;
        }
    }
    return false;
};

// 780 obf: bootstrap.qg.U
const method_4399 = (arg0: number) => {
    const var1: ({ method_1136: (arg0: number) => void; method_1138: () => { method_1200: () => unknown } } | undefined)[] = [];
    for (let var2 = 0; var2 < field_5070.length; var2++) {
        const var3 = field_5070[var2]!.method_1190();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5070[var2]);
        }
    }
    return var1;
};

// 780 obf: bootstrap.qg.ab
method_4381 = function method_4401(
    this: {
        // 780 obf: bootstrap.qg.ab._kcx
        field_1380: unknown;
        // 780 obf: bootstrap.qg.ab._kdd
        field_1375: number;
        // 780 obf: bootstrap.qg.ab._kde
        field_1377: number;
        // 780 obf: bootstrap.qg.ab._kdf
        field_1376: number;
        // 780 obf: bootstrap.qg.ab.level
        level: number;
        // 780 obf: bootstrap.qg.ab.width
        width: number;
        // 780 obf: bootstrap.qg.ab.length
        length: number;
        // 780 obf: bootstrap.qg.ab._jf
        field_1368: number;
        // 780 obf: bootstrap.qg.ab.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap.qg.ab._kdh
        field_1199: boolean;
        // 780 obf: bootstrap.qg.ab._kdj
        field_1379: unknown[];
        // 780 obf: bootstrap.qg.ab._kdk
        field_1385: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: SoundBounds
): void {
    this.field_1380 = arg0;
    this.field_1375 = arg1[0];
    this.field_1377 = arg1[1];
    this.field_1376 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1365 : 0;
    this.length = arg3 !== undefined ? arg3.field_1367 : 0;
    this.field_1368 = arg3 !== undefined ? arg3.field_1368 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1199 = true;
    this.field_1379 = [];
    this.field_1385 = true;
} as {
    // 780 obf: bootstrap.qg.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 780 obf: bootstrap.qg.ab._kcx
        field_1380: unknown;
        // 780 obf: bootstrap.qg.ab._kdd
        field_1375: number;
        // 780 obf: bootstrap.qg.ab._kde
        field_1377: number;
        // 780 obf: bootstrap.qg.ab._kdf
        field_1376: number;
        // 780 obf: bootstrap.qg.ab.level
        level: number;
        // 780 obf: bootstrap.qg.ab.width
        width: number;
        // 780 obf: bootstrap.qg.ab.length
        length: number;
        // 780 obf: bootstrap.qg.ab._jf
        field_1368: number;
        // 780 obf: bootstrap.qg.ab.maxDistance
        maxDistance: number;
        // 780 obf: bootstrap.qg.ab._kdh
        field_1199: boolean;
        // 780 obf: bootstrap.qg.ab._kdj
        field_1379: unknown[];
        // 780 obf: bootstrap.qg.ab._kdk
        field_1385: boolean;
    };

    // 780 obf: bootstrap.qg.ab.<init>
    (
        this: {
            // 780 obf: bootstrap.qg.ab._kcx
            field_1380: unknown;
            // 780 obf: bootstrap.qg.ab._kdd
            field_1375: number;
            // 780 obf: bootstrap.qg.ab._kde
            field_1377: number;
            // 780 obf: bootstrap.qg.ab._kdf
            field_1376: number;
            // 780 obf: bootstrap.qg.ab.level
            level: number;
            // 780 obf: bootstrap.qg.ab.width
            width: number;
            // 780 obf: bootstrap.qg.ab.length
            length: number;
            // 780 obf: bootstrap.qg.ab._jf
            field_1368: number;
            // 780 obf: bootstrap.qg.ab.maxDistance
            maxDistance: number;
            // 780 obf: bootstrap.qg.ab._kdh
            field_1199: boolean;
            // 780 obf: bootstrap.qg.ab._kdj
            field_1379: unknown[];
            // 780 obf: bootstrap.qg.ab._kdk
            field_1385: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 780 mapped synthetic member
    prototype: object;
};

// 780 obf: bootstrap.qg.c
const method_4400 = function initializeSoundSystemCInstance(
    this: {
        // 780 obf: bootstrap.qg.c._kcx
        field_1380: unknown;
        // 780 obf: bootstrap.qg.c._kcy
        field_1390: typeof SoundSystem;
        // 780 obf: bootstrap.qg.c.type
        type: unknown;
        // 780 obf: bootstrap.qg.c._jf
        field_1368: number;
        // 780 obf: bootstrap.qg.c.maxDistance
        maxDistance: number;
    },
    arg0:
        | {
              method_1194: (arg0: unknown) => void;
              method_1192: (arg0: {
                  method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                  method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                  method_1364: (arg0: unknown) => unknown;
                  method_1365: (arg0: unknown) => unknown;
                  method_1366: (arg0: unknown) => unknown;
                  method_1367: () => unknown;
                  method_1368: (arg0: unknown) => unknown;
                  method_1369: () => unknown;
                  method_1370: () => unknown;
                  method_1371: () => unknown;
                  method_1372: () => unknown;
                  method_1373: () => unknown;
                  method_1374: () => unknown;
                  method_1375: () => unknown;
                  method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  method_1376: (arg0: unknown, arg1: unknown) => unknown;
                  method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                  method_1126: (arg0?: unknown) => unknown;
                  method_452: (arg0: unknown, arg1: unknown) => unknown;
                  method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                  method_1379: (arg0?: unknown) => unknown;
                  method_1380: (arg0?: unknown) => unknown;
                  method_1381: (arg0: unknown) => unknown;
                  method_1382: (arg0: unknown) => unknown;
                  method_1383: (arg0: unknown) => unknown;
                  method_1384: (arg0?: unknown) => unknown;
                  method_1385: (arg0: unknown) => unknown;
                  method_1386: (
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
                  method_1387: (arg0: unknown, arg1: unknown) => unknown;
                  method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                  method_1389: (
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
                      arg10?: unknown,
                      arg11?: unknown
                  ) => unknown;
                  method_1390: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown,
                      arg4: unknown,
                      arg5?: unknown,
                      arg6?: unknown,
                      arg7?: unknown,
                      arg8?: unknown,
                      arg9?: unknown
                  ) => unknown;
                  method_1391: (arg0: unknown) => unknown;
                  method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
              }) => void;
              method_1185: (arg0: boolean) => void;
              setPosition: (arg0: number[]) => void;
              method_1151: (arg0: number, arg1: number) => void;
              method_1145: (
                  arg0:
                      | ((
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                field_1380: { method_1190: unknown };
                                field_1194: unknown;
                                setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                field_1368: unknown;
                                maxDistance: number;
                                field_1205: number;
                                field_1381: Float32Array;
                                field_1382: Float32Array;
                                field_1383: Float32Array;
                                field_1384: Float32Array;
                                level: unknown;
                                field_1195: boolean;
                                field_1196: number;
                                field_1197: number;
                                method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                field_1198: unknown;
                                field_1385: boolean;
                                method_1147: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                field_1379: unknown[];
                            }
                        ) => void)
                      | ((
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                field_1194: unknown;
                                setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                field_1375: number;
                                field_1376: number;
                                field_1377: unknown;
                                field_1368: number;
                                maxDistance: number;
                                width: number;
                                length: number;
                                setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                method_1146: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                field_1205: number;
                                field_1378: Float32Array;
                                level: unknown;
                                field_1195: boolean;
                                field_1196: number;
                                field_1197: number;
                                method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                field_1198: unknown;
                                field_1379: unknown[];
                            }
                        ) => void),
                  arg1: {
                      // 780 obf: bootstrap.qg.ab._kcx
                      field_1380: unknown;
                      // 780 obf: bootstrap.qg.ab._kdd
                      field_1375: number;
                      // 780 obf: bootstrap.qg.ab._kde
                      field_1377: number;
                      // 780 obf: bootstrap.qg.ab._kdf
                      field_1376: number;
                      // 780 obf: bootstrap.qg.ab.level
                      level: number;
                      // 780 obf: bootstrap.qg.ab.width
                      width: number;
                      // 780 obf: bootstrap.qg.ab.length
                      length: number;
                      // 780 obf: bootstrap.qg.ab._jf
                      field_1368: number;
                      // 780 obf: bootstrap.qg.ab.maxDistance
                      maxDistance: number;
                      // 780 obf: bootstrap.qg.ab._kdh
                      field_1199: boolean;
                      // 780 obf: bootstrap.qg.ab._kdj
                      field_1379: unknown[];
                      // 780 obf: bootstrap.qg.ab._kdk
                      field_1385: boolean;
                  }
              ) => void;
              method_1134: (arg0: number) => void;
              method_1191: (arg0: number) => void;
              method_1187: (arg0: boolean, arg1: number) => void;
              method_1189: (arg0: {
                  // 780 obf: bootstrap.qg.c._kcx
                  field_1380: unknown;
                  // 780 obf: bootstrap.qg.c._kcy
                  field_1390: {
                      method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1363: (
                          arg0: undefined,
                          arg1?:
                              | {
                                    field_1374: undefined;
                                    method_1192: (arg0: {
                                        method_1362: unknown;
                                        method_1363: unknown;
                                        method_1364: unknown;
                                        method_1365: unknown;
                                        method_1366: unknown;
                                        method_1367: unknown;
                                        method_1368: unknown;
                                        method_1369: unknown;
                                        method_1370: unknown;
                                        method_1371: unknown;
                                        method_1372: unknown;
                                        method_1373: unknown;
                                        method_1374: unknown;
                                        method_1375: unknown;
                                        method_7: unknown;
                                        addBuss: unknown;
                                        method_1376: unknown;
                                        method_1377: unknown;
                                        method_1126: unknown;
                                        method_452: unknown;
                                        method_1378: unknown;
                                        method_1379: unknown;
                                        method_1380: unknown;
                                        method_1381: unknown;
                                        method_1382: unknown;
                                        method_1383: unknown;
                                        method_1384: unknown;
                                        method_1385: unknown;
                                        method_1386: unknown;
                                        method_1387: unknown;
                                        method_1388: unknown;
                                        method_1389: unknown;
                                        method_1390: unknown;
                                        method_1391: unknown;
                                        method_1392: unknown;
                                        mainDraw: unknown;
                                    }) => void;
                                    method_1190: () => { type: unknown };
                                    method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                    start: () => void;
                                    method_1183: () => number;
                                    method_1136: () => void;
                                    method_1196: () => void;
                                    method_1124: () => void;
                                    method_1197: () => void;
                                    method_1195: () => unknown;
                                }
                              | undefined
                      ) => undefined;
                      method_1364: (arg0: unknown) => undefined;
                      method_1365: (arg0: unknown) => undefined;
                      method_1366: (arg0: unknown) => undefined;
                      method_1367: () => void;
                      method_1368: (arg0: boolean) => void;
                      method_1369: () => void;
                      method_1370: () => void;
                      method_1371: () => void;
                      method_1372: () => void;
                      method_1373: () => void;
                      method_1374: () => void;
                      method_1375: () => void;
                      method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1376: (arg0: unknown, arg1: number) => void;
                      method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1126: (arg0?: unknown) => void;
                      method_452: (
                          arg0: {
                              // 780 obf: bootstrap._ji
                              ready: () => unknown;

                              // 780 obf: bootstrap._khb
                              method_1308: (arg0: Float32Array) => void;

                              // 780 obf: bootstrap._kha
                              method_1307: (arg0: Float32Array) => void;

                              // 780 obf: bootstrap._khm
                              getViewMatrix: (arg0: Float32Array) => void;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1378: (arg0: number, arg1?: boolean) => void;
                      method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                      method_1380: (arg0?: {
                          method_1190: () => { is3D: unknown; maxDistance: unknown };
                          method_842: () => unknown;
                          field_1374: unknown;
                          start: () => void;
                      }) => undefined;
                      method_1381: (arg0: number) => void;
                      method_1382: (arg0: boolean) => void;
                      method_1383: (arg0: boolean) => undefined;
                      method_1384: (arg0?: number[]) => undefined;
                      method_1385: (arg0: number) => undefined;
                      method_1386: (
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
                      method_1387: (arg0: number, arg1: number) => undefined;
                      method_1388: (arg0: number, arg1?: number) => undefined;
                      method_1389: (
                          arg0: unknown,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5: {
                              method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                              method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                              method_1364: (arg0: unknown) => unknown;
                              method_1365: (arg0: unknown) => unknown;
                              method_1366: (arg0: unknown) => unknown;
                              method_1367: () => unknown;
                              method_1368: (arg0: unknown) => unknown;
                              method_1369: () => unknown;
                              method_1370: () => unknown;
                              method_1371: () => unknown;
                              method_1372: () => unknown;
                              method_1373: () => unknown;
                              method_1374: () => unknown;
                              method_1375: () => unknown;
                              method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                              addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              method_1376: (arg0: unknown, arg1: unknown) => unknown;
                              method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                              method_1126: (arg0?: unknown) => unknown;
                              method_452: (arg0: unknown, arg1: unknown) => unknown;
                              method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                              method_1379: (arg0?: unknown) => unknown;
                              method_1380: (arg0?: unknown) => unknown;
                              method_1381: (arg0: unknown) => unknown;
                              method_1382: (arg0: unknown) => unknown;
                              method_1383: (arg0: unknown) => unknown;
                              method_1384: (arg0?: unknown) => unknown;
                              method_1385: (arg0: unknown) => unknown;
                              method_1386: (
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
                              method_1387: (arg0: unknown, arg1: unknown) => unknown;
                              method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                              method_1389: (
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
                                  arg10?: unknown,
                                  arg11?: unknown
                              ) => unknown;
                              method_1390: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5?: unknown,
                                  arg6?: unknown,
                                  arg7?: unknown,
                                  arg8?: unknown,
                                  arg9?: unknown
                              ) => unknown;
                              method_1391: (arg0: unknown) => unknown;
                              method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                          },
                          arg6: number,
                          arg7: SoundBounds,
                          arg8: number[],
                          arg9: number,
                          arg10?: number,
                          arg11?: undefined
                      ) => undefined;
                      method_1390: (
                          arg0: unknown,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5?: number,
                          arg6?: SoundBounds,
                          arg7?: number[],
                          arg8?: number,
                          arg9?: number
                      ) => undefined;
                      method_1391: (
                          arg0:
                              | {
                                    method_1192: (arg0: {
                                        method_1362: unknown;
                                        method_1363: unknown;
                                        method_1364: unknown;
                                        method_1365: unknown;
                                        method_1366: unknown;
                                        method_1367: unknown;
                                        method_1368: unknown;
                                        method_1369: unknown;
                                        method_1370: unknown;
                                        method_1371: unknown;
                                        method_1372: unknown;
                                        method_1373: unknown;
                                        method_1374: unknown;
                                        method_1375: unknown;
                                        method_7: unknown;
                                        addBuss: unknown;
                                        method_1376: unknown;
                                        method_1377: unknown;
                                        method_1126: unknown;
                                        method_452: unknown;
                                        method_1378: unknown;
                                        method_1379: unknown;
                                        method_1380: unknown;
                                        method_1381: unknown;
                                        method_1382: unknown;
                                        method_1383: unknown;
                                        method_1384: unknown;
                                        method_1385: unknown;
                                        method_1386: unknown;
                                        method_1387: unknown;
                                        method_1388: unknown;
                                        method_1389: unknown;
                                        method_1390: unknown;
                                        method_1391: unknown;
                                        method_1392: unknown;
                                        mainDraw: unknown;
                                    }) => void;
                                    method_1190: () => { type: unknown };
                                    method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                    field_1374: undefined;
                                    start: () => void;
                                    method_1183: () => number;
                                    method_1136: () => void;
                                    method_1196: () => void;
                                    method_1124: () => void;
                                    method_1197: () => void;
                                    method_1195: () => unknown;
                                }
                              | undefined
                      ) => undefined;
                      method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                  };
                  // 780 obf: bootstrap.qg.c.type
                  type: unknown;
                  // 780 obf: bootstrap.qg.c._jf
                  field_1368: number;
                  // 780 obf: bootstrap.qg.c.maxDistance
                  maxDistance: number;
              }) => void;
              field_1374: undefined;
          }
        | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1380 = arg0;
    this.field_1390 = SoundSystem;
    this.type = arg1;
    this.field_1368 = arg2 !== undefined ? arg2.field_1368 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 780 obf: bootstrap.qg.c.<init>
    new (
        arg0:
            | {
                  method_1194: (arg0: unknown) => void;
                  method_1192: (arg0: {
                      method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1364: (arg0: unknown) => unknown;
                      method_1365: (arg0: unknown) => unknown;
                      method_1366: (arg0: unknown) => unknown;
                      method_1367: () => unknown;
                      method_1368: (arg0: unknown) => unknown;
                      method_1369: () => unknown;
                      method_1370: () => unknown;
                      method_1371: () => unknown;
                      method_1372: () => unknown;
                      method_1373: () => unknown;
                      method_1374: () => unknown;
                      method_1375: () => unknown;
                      method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1376: (arg0: unknown, arg1: unknown) => unknown;
                      method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1126: (arg0?: unknown) => unknown;
                      method_452: (arg0: unknown, arg1: unknown) => unknown;
                      method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1379: (arg0?: unknown) => unknown;
                      method_1380: (arg0?: unknown) => unknown;
                      method_1381: (arg0: unknown) => unknown;
                      method_1382: (arg0: unknown) => unknown;
                      method_1383: (arg0: unknown) => unknown;
                      method_1384: (arg0?: unknown) => unknown;
                      method_1385: (arg0: unknown) => unknown;
                      method_1386: (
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
                      method_1387: (arg0: unknown, arg1: unknown) => unknown;
                      method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1389: (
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
                          arg10?: unknown,
                          arg11?: unknown
                      ) => unknown;
                      method_1390: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5?: unknown,
                          arg6?: unknown,
                          arg7?: unknown,
                          arg8?: unknown,
                          arg9?: unknown
                      ) => unknown;
                      method_1391: (arg0: unknown) => unknown;
                      method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1185: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1151: (arg0: number, arg1: number) => void;
                  method_1145: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1380: { method_1190: unknown };
                                    field_1194: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1368: unknown;
                                    maxDistance: number;
                                    field_1205: number;
                                    field_1381: Float32Array;
                                    field_1382: Float32Array;
                                    field_1383: Float32Array;
                                    field_1384: Float32Array;
                                    level: unknown;
                                    field_1195: boolean;
                                    field_1196: number;
                                    field_1197: number;
                                    method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1198: unknown;
                                    field_1385: boolean;
                                    method_1147: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1379: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1194: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1375: number;
                                    field_1376: number;
                                    field_1377: unknown;
                                    field_1368: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1146: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1205: number;
                                    field_1378: Float32Array;
                                    level: unknown;
                                    field_1195: boolean;
                                    field_1196: number;
                                    field_1197: number;
                                    method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1198: unknown;
                                    field_1379: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 780 obf: bootstrap.qg.ab._kcx
                          field_1380: unknown;
                          // 780 obf: bootstrap.qg.ab._kdd
                          field_1375: number;
                          // 780 obf: bootstrap.qg.ab._kde
                          field_1377: number;
                          // 780 obf: bootstrap.qg.ab._kdf
                          field_1376: number;
                          // 780 obf: bootstrap.qg.ab.level
                          level: number;
                          // 780 obf: bootstrap.qg.ab.width
                          width: number;
                          // 780 obf: bootstrap.qg.ab.length
                          length: number;
                          // 780 obf: bootstrap.qg.ab._jf
                          field_1368: number;
                          // 780 obf: bootstrap.qg.ab.maxDistance
                          maxDistance: number;
                          // 780 obf: bootstrap.qg.ab._kdh
                          field_1199: boolean;
                          // 780 obf: bootstrap.qg.ab._kdj
                          field_1379: unknown[];
                          // 780 obf: bootstrap.qg.ab._kdk
                          field_1385: boolean;
                      }
                  ) => void;
                  method_1134: (arg0: number) => void;
                  method_1191: (arg0: number) => void;
                  method_1187: (arg0: boolean, arg1: number) => void;
                  method_1189: (arg0: {
                      // 780 obf: bootstrap.qg.c._kcx
                      field_1380: unknown;
                      // 780 obf: bootstrap.qg.c._kcy
                      field_1390: {
                          method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1363: (
                              arg0: undefined,
                              arg1?:
                                  | {
                                        field_1374: undefined;
                                        method_1192: (arg0: {
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_7: unknown;
                                            addBuss: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
                                            method_1126: unknown;
                                            method_452: unknown;
                                            method_1378: unknown;
                                            method_1379: unknown;
                                            method_1380: unknown;
                                            method_1381: unknown;
                                            method_1382: unknown;
                                            method_1383: unknown;
                                            method_1384: unknown;
                                            method_1385: unknown;
                                            method_1386: unknown;
                                            method_1387: unknown;
                                            method_1388: unknown;
                                            method_1389: unknown;
                                            method_1390: unknown;
                                            method_1391: unknown;
                                            method_1392: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1190: () => { type: unknown };
                                        method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                        start: () => void;
                                        method_1183: () => number;
                                        method_1136: () => void;
                                        method_1196: () => void;
                                        method_1124: () => void;
                                        method_1197: () => void;
                                        method_1195: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1364: (arg0: unknown) => undefined;
                          method_1365: (arg0: unknown) => undefined;
                          method_1366: (arg0: unknown) => undefined;
                          method_1367: () => void;
                          method_1368: (arg0: boolean) => void;
                          method_1369: () => void;
                          method_1370: () => void;
                          method_1371: () => void;
                          method_1372: () => void;
                          method_1373: () => void;
                          method_1374: () => void;
                          method_1375: () => void;
                          method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1376: (arg0: unknown, arg1: number) => void;
                          method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1126: (arg0?: unknown) => void;
                          method_452: (
                              arg0: {
                                  // 780 obf: bootstrap._ji
                                  ready: () => unknown;

                                  // 780 obf: bootstrap._khb
                                  method_1308: (arg0: Float32Array) => void;

                                  // 780 obf: bootstrap._kha
                                  method_1307: (arg0: Float32Array) => void;

                                  // 780 obf: bootstrap._khm
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1378: (arg0: number, arg1?: boolean) => void;
                          method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                          method_1380: (arg0?: {
                              method_1190: () => { is3D: unknown; maxDistance: unknown };
                              method_842: () => unknown;
                              field_1374: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1381: (arg0: number) => void;
                          method_1382: (arg0: boolean) => void;
                          method_1383: (arg0: boolean) => undefined;
                          method_1384: (arg0?: number[]) => undefined;
                          method_1385: (arg0: number) => undefined;
                          method_1386: (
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
                          method_1387: (arg0: number, arg1: number) => undefined;
                          method_1388: (arg0: number, arg1?: number) => undefined;
                          method_1389: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1364: (arg0: unknown) => unknown;
                                  method_1365: (arg0: unknown) => unknown;
                                  method_1366: (arg0: unknown) => unknown;
                                  method_1367: () => unknown;
                                  method_1368: (arg0: unknown) => unknown;
                                  method_1369: () => unknown;
                                  method_1370: () => unknown;
                                  method_1371: () => unknown;
                                  method_1372: () => unknown;
                                  method_1373: () => unknown;
                                  method_1374: () => unknown;
                                  method_1375: () => unknown;
                                  method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1376: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1126: (arg0?: unknown) => unknown;
                                  method_452: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1379: (arg0?: unknown) => unknown;
                                  method_1380: (arg0?: unknown) => unknown;
                                  method_1381: (arg0: unknown) => unknown;
                                  method_1382: (arg0: unknown) => unknown;
                                  method_1383: (arg0: unknown) => unknown;
                                  method_1384: (arg0?: unknown) => unknown;
                                  method_1385: (arg0: unknown) => unknown;
                                  method_1386: (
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
                                  method_1387: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1389: (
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
                                      arg10?: unknown,
                                      arg11?: unknown
                                  ) => unknown;
                                  method_1390: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5?: unknown,
                                      arg6?: unknown,
                                      arg7?: unknown,
                                      arg8?: unknown,
                                      arg9?: unknown
                                  ) => unknown;
                                  method_1391: (arg0: unknown) => unknown;
                                  method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number,
                              arg11?: undefined
                          ) => undefined;
                          method_1390: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5?: number,
                              arg6?: SoundBounds,
                              arg7?: number[],
                              arg8?: number,
                              arg9?: number
                          ) => undefined;
                          method_1391: (
                              arg0:
                                  | {
                                        method_1192: (arg0: {
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_7: unknown;
                                            addBuss: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
                                            method_1126: unknown;
                                            method_452: unknown;
                                            method_1378: unknown;
                                            method_1379: unknown;
                                            method_1380: unknown;
                                            method_1381: unknown;
                                            method_1382: unknown;
                                            method_1383: unknown;
                                            method_1384: unknown;
                                            method_1385: unknown;
                                            method_1386: unknown;
                                            method_1387: unknown;
                                            method_1388: unknown;
                                            method_1389: unknown;
                                            method_1390: unknown;
                                            method_1391: unknown;
                                            method_1392: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1190: () => { type: unknown };
                                        method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                        field_1374: undefined;
                                        start: () => void;
                                        method_1183: () => number;
                                        method_1136: () => void;
                                        method_1196: () => void;
                                        method_1124: () => void;
                                        method_1197: () => void;
                                        method_1195: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 780 obf: bootstrap.qg.c.type
                      type: unknown;
                      // 780 obf: bootstrap.qg.c._jf
                      field_1368: number;
                      // 780 obf: bootstrap.qg.c.maxDistance
                      maxDistance: number;
                  }) => void;
                  field_1374: undefined;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 780 obf: bootstrap.qg.c._kcx
        field_1380: unknown;
        // 780 obf: bootstrap.qg.c._kcy
        field_1390: {
            method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1363: (
                arg0: undefined,
                arg1?:
                    | {
                          field_1374: undefined;
                          method_1192: (arg0: {
                              method_1362: unknown;
                              method_1363: unknown;
                              method_1364: unknown;
                              method_1365: unknown;
                              method_1366: unknown;
                              method_1367: unknown;
                              method_1368: unknown;
                              method_1369: unknown;
                              method_1370: unknown;
                              method_1371: unknown;
                              method_1372: unknown;
                              method_1373: unknown;
                              method_1374: unknown;
                              method_1375: unknown;
                              method_7: unknown;
                              addBuss: unknown;
                              method_1376: unknown;
                              method_1377: unknown;
                              method_1126: unknown;
                              method_452: unknown;
                              method_1378: unknown;
                              method_1379: unknown;
                              method_1380: unknown;
                              method_1381: unknown;
                              method_1382: unknown;
                              method_1383: unknown;
                              method_1384: unknown;
                              method_1385: unknown;
                              method_1386: unknown;
                              method_1387: unknown;
                              method_1388: unknown;
                              method_1389: unknown;
                              method_1390: unknown;
                              method_1391: unknown;
                              method_1392: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1190: () => { type: unknown };
                          method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                          start: () => void;
                          method_1183: () => number;
                          method_1136: () => void;
                          method_1196: () => void;
                          method_1124: () => void;
                          method_1197: () => void;
                          method_1195: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1364: (arg0: unknown) => undefined;
            method_1365: (arg0: unknown) => undefined;
            method_1366: (arg0: unknown) => undefined;
            method_1367: () => void;
            method_1368: (arg0: boolean) => void;
            method_1369: () => void;
            method_1370: () => void;
            method_1371: () => void;
            method_1372: () => void;
            method_1373: () => void;
            method_1374: () => void;
            method_1375: () => void;
            method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1376: (arg0: unknown, arg1: number) => void;
            method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1126: (arg0?: unknown) => void;
            method_452: (
                arg0: {
                    // 780 obf: bootstrap._ji
                    ready: () => unknown;

                    // 780 obf: bootstrap._khb
                    method_1308: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._kha
                    method_1307: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._khm
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1378: (arg0: number, arg1?: boolean) => void;
            method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
            method_1380: (arg0?: {
                method_1190: () => { is3D: unknown; maxDistance: unknown };
                method_842: () => unknown;
                field_1374: unknown;
                start: () => void;
            }) => undefined;
            method_1381: (arg0: number) => void;
            method_1382: (arg0: boolean) => void;
            method_1383: (arg0: boolean) => undefined;
            method_1384: (arg0?: number[]) => undefined;
            method_1385: (arg0: number) => undefined;
            method_1386: (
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
            method_1387: (arg0: number, arg1: number) => undefined;
            method_1388: (arg0: number, arg1?: number) => undefined;
            method_1389: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1364: (arg0: unknown) => unknown;
                    method_1365: (arg0: unknown) => unknown;
                    method_1366: (arg0: unknown) => unknown;
                    method_1367: () => unknown;
                    method_1368: (arg0: unknown) => unknown;
                    method_1369: () => unknown;
                    method_1370: () => unknown;
                    method_1371: () => unknown;
                    method_1372: () => unknown;
                    method_1373: () => unknown;
                    method_1374: () => unknown;
                    method_1375: () => unknown;
                    method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1376: (arg0: unknown, arg1: unknown) => unknown;
                    method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1126: (arg0?: unknown) => unknown;
                    method_452: (arg0: unknown, arg1: unknown) => unknown;
                    method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1379: (arg0?: unknown) => unknown;
                    method_1380: (arg0?: unknown) => unknown;
                    method_1381: (arg0: unknown) => unknown;
                    method_1382: (arg0: unknown) => unknown;
                    method_1383: (arg0: unknown) => unknown;
                    method_1384: (arg0?: unknown) => unknown;
                    method_1385: (arg0: unknown) => unknown;
                    method_1386: (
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
                    method_1387: (arg0: unknown, arg1: unknown) => unknown;
                    method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1389: (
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
                        arg10?: unknown,
                        arg11?: unknown
                    ) => unknown;
                    method_1390: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown,
                        arg4: unknown,
                        arg5?: unknown,
                        arg6?: unknown,
                        arg7?: unknown,
                        arg8?: unknown,
                        arg9?: unknown
                    ) => unknown;
                    method_1391: (arg0: unknown) => unknown;
                    method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number,
                arg11?: undefined
            ) => undefined;
            method_1390: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5?: number,
                arg6?: SoundBounds,
                arg7?: number[],
                arg8?: number,
                arg9?: number
            ) => undefined;
            method_1391: (
                arg0:
                    | {
                          method_1192: (arg0: {
                              method_1362: unknown;
                              method_1363: unknown;
                              method_1364: unknown;
                              method_1365: unknown;
                              method_1366: unknown;
                              method_1367: unknown;
                              method_1368: unknown;
                              method_1369: unknown;
                              method_1370: unknown;
                              method_1371: unknown;
                              method_1372: unknown;
                              method_1373: unknown;
                              method_1374: unknown;
                              method_1375: unknown;
                              method_7: unknown;
                              addBuss: unknown;
                              method_1376: unknown;
                              method_1377: unknown;
                              method_1126: unknown;
                              method_452: unknown;
                              method_1378: unknown;
                              method_1379: unknown;
                              method_1380: unknown;
                              method_1381: unknown;
                              method_1382: unknown;
                              method_1383: unknown;
                              method_1384: unknown;
                              method_1385: unknown;
                              method_1386: unknown;
                              method_1387: unknown;
                              method_1388: unknown;
                              method_1389: unknown;
                              method_1390: unknown;
                              method_1391: unknown;
                              method_1392: unknown;
                              mainDraw: unknown;
                          }) => void;
                          method_1190: () => { type: unknown };
                          method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                          field_1374: undefined;
                          start: () => void;
                          method_1183: () => number;
                          method_1136: () => void;
                          method_1196: () => void;
                          method_1124: () => void;
                          method_1197: () => void;
                          method_1195: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1392: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        };
        // 780 obf: bootstrap.qg.c.type
        type: unknown;
        // 780 obf: bootstrap.qg.c._jf
        field_1368: number;
        // 780 obf: bootstrap.qg.c.maxDistance
        maxDistance: number;
    };

    // 780 obf: bootstrap.qg.c.<init>
    (
        this: {
            // 780 obf: bootstrap.qg.c._kcx
            field_1380: unknown;
            // 780 obf: bootstrap.qg.c._kcy
            field_1390: {
                method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1363: (
                    arg0: undefined,
                    arg1?:
                        | {
                              field_1374: undefined;
                              method_1192: (arg0: {
                                  method_1362: unknown;
                                  method_1363: unknown;
                                  method_1364: unknown;
                                  method_1365: unknown;
                                  method_1366: unknown;
                                  method_1367: unknown;
                                  method_1368: unknown;
                                  method_1369: unknown;
                                  method_1370: unknown;
                                  method_1371: unknown;
                                  method_1372: unknown;
                                  method_1373: unknown;
                                  method_1374: unknown;
                                  method_1375: unknown;
                                  method_7: unknown;
                                  addBuss: unknown;
                                  method_1376: unknown;
                                  method_1377: unknown;
                                  method_1126: unknown;
                                  method_452: unknown;
                                  method_1378: unknown;
                                  method_1379: unknown;
                                  method_1380: unknown;
                                  method_1381: unknown;
                                  method_1382: unknown;
                                  method_1383: unknown;
                                  method_1384: unknown;
                                  method_1385: unknown;
                                  method_1386: unknown;
                                  method_1387: unknown;
                                  method_1388: unknown;
                                  method_1389: unknown;
                                  method_1390: unknown;
                                  method_1391: unknown;
                                  method_1392: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1190: () => { type: unknown };
                              method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                              start: () => void;
                              method_1183: () => number;
                              method_1136: () => void;
                              method_1196: () => void;
                              method_1124: () => void;
                              method_1197: () => void;
                              method_1195: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1364: (arg0: unknown) => undefined;
                method_1365: (arg0: unknown) => undefined;
                method_1366: (arg0: unknown) => undefined;
                method_1367: () => void;
                method_1368: (arg0: boolean) => void;
                method_1369: () => void;
                method_1370: () => void;
                method_1371: () => void;
                method_1372: () => void;
                method_1373: () => void;
                method_1374: () => void;
                method_1375: () => void;
                method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1376: (arg0: unknown, arg1: number) => void;
                method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1126: (arg0?: unknown) => void;
                method_452: (
                    arg0: {
                        // 780 obf: bootstrap._ji
                        ready: () => unknown;

                        // 780 obf: bootstrap._khb
                        method_1308: (arg0: Float32Array) => void;

                        // 780 obf: bootstrap._kha
                        method_1307: (arg0: Float32Array) => void;

                        // 780 obf: bootstrap._khm
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1378: (arg0: number, arg1?: boolean) => void;
                method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                method_1380: (arg0?: {
                    method_1190: () => { is3D: unknown; maxDistance: unknown };
                    method_842: () => unknown;
                    field_1374: unknown;
                    start: () => void;
                }) => undefined;
                method_1381: (arg0: number) => void;
                method_1382: (arg0: boolean) => void;
                method_1383: (arg0: boolean) => undefined;
                method_1384: (arg0?: number[]) => undefined;
                method_1385: (arg0: number) => undefined;
                method_1386: (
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
                method_1387: (arg0: number, arg1: number) => undefined;
                method_1388: (arg0: number, arg1?: number) => undefined;
                method_1389: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1364: (arg0: unknown) => unknown;
                        method_1365: (arg0: unknown) => unknown;
                        method_1366: (arg0: unknown) => unknown;
                        method_1367: () => unknown;
                        method_1368: (arg0: unknown) => unknown;
                        method_1369: () => unknown;
                        method_1370: () => unknown;
                        method_1371: () => unknown;
                        method_1372: () => unknown;
                        method_1373: () => unknown;
                        method_1374: () => unknown;
                        method_1375: () => unknown;
                        method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1376: (arg0: unknown, arg1: unknown) => unknown;
                        method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1126: (arg0?: unknown) => unknown;
                        method_452: (arg0: unknown, arg1: unknown) => unknown;
                        method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1379: (arg0?: unknown) => unknown;
                        method_1380: (arg0?: unknown) => unknown;
                        method_1381: (arg0: unknown) => unknown;
                        method_1382: (arg0: unknown) => unknown;
                        method_1383: (arg0: unknown) => unknown;
                        method_1384: (arg0?: unknown) => unknown;
                        method_1385: (arg0: unknown) => unknown;
                        method_1386: (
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
                        method_1387: (arg0: unknown, arg1: unknown) => unknown;
                        method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1389: (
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
                            arg10?: unknown,
                            arg11?: unknown
                        ) => unknown;
                        method_1390: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown,
                            arg4: unknown,
                            arg5?: unknown,
                            arg6?: unknown,
                            arg7?: unknown,
                            arg8?: unknown,
                            arg9?: unknown
                        ) => unknown;
                        method_1391: (arg0: unknown) => unknown;
                        method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number,
                    arg11?: undefined
                ) => undefined;
                method_1390: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5?: number,
                    arg6?: SoundBounds,
                    arg7?: number[],
                    arg8?: number,
                    arg9?: number
                ) => undefined;
                method_1391: (
                    arg0:
                        | {
                              method_1192: (arg0: {
                                  method_1362: unknown;
                                  method_1363: unknown;
                                  method_1364: unknown;
                                  method_1365: unknown;
                                  method_1366: unknown;
                                  method_1367: unknown;
                                  method_1368: unknown;
                                  method_1369: unknown;
                                  method_1370: unknown;
                                  method_1371: unknown;
                                  method_1372: unknown;
                                  method_1373: unknown;
                                  method_1374: unknown;
                                  method_1375: unknown;
                                  method_7: unknown;
                                  addBuss: unknown;
                                  method_1376: unknown;
                                  method_1377: unknown;
                                  method_1126: unknown;
                                  method_452: unknown;
                                  method_1378: unknown;
                                  method_1379: unknown;
                                  method_1380: unknown;
                                  method_1381: unknown;
                                  method_1382: unknown;
                                  method_1383: unknown;
                                  method_1384: unknown;
                                  method_1385: unknown;
                                  method_1386: unknown;
                                  method_1387: unknown;
                                  method_1388: unknown;
                                  method_1389: unknown;
                                  method_1390: unknown;
                                  method_1391: unknown;
                                  method_1392: unknown;
                                  mainDraw: unknown;
                              }) => void;
                              method_1190: () => { type: unknown };
                              method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                              field_1374: undefined;
                              start: () => void;
                              method_1183: () => number;
                              method_1136: () => void;
                              method_1196: () => void;
                              method_1124: () => void;
                              method_1197: () => void;
                              method_1195: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            };
            // 780 obf: bootstrap.qg.c.type
            type: unknown;
            // 780 obf: bootstrap.qg.c._jf
            field_1368: number;
            // 780 obf: bootstrap.qg.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1194: (arg0: unknown) => void;
                  method_1192: (arg0: {
                      method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1364: (arg0: unknown) => unknown;
                      method_1365: (arg0: unknown) => unknown;
                      method_1366: (arg0: unknown) => unknown;
                      method_1367: () => unknown;
                      method_1368: (arg0: unknown) => unknown;
                      method_1369: () => unknown;
                      method_1370: () => unknown;
                      method_1371: () => unknown;
                      method_1372: () => unknown;
                      method_1373: () => unknown;
                      method_1374: () => unknown;
                      method_1375: () => unknown;
                      method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1376: (arg0: unknown, arg1: unknown) => unknown;
                      method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1126: (arg0?: unknown) => unknown;
                      method_452: (arg0: unknown, arg1: unknown) => unknown;
                      method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1379: (arg0?: unknown) => unknown;
                      method_1380: (arg0?: unknown) => unknown;
                      method_1381: (arg0: unknown) => unknown;
                      method_1382: (arg0: unknown) => unknown;
                      method_1383: (arg0: unknown) => unknown;
                      method_1384: (arg0?: unknown) => unknown;
                      method_1385: (arg0: unknown) => unknown;
                      method_1386: (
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
                      method_1387: (arg0: unknown, arg1: unknown) => unknown;
                      method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1389: (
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
                          arg10?: unknown,
                          arg11?: unknown
                      ) => unknown;
                      method_1390: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: unknown,
                          arg4: unknown,
                          arg5?: unknown,
                          arg6?: unknown,
                          arg7?: unknown,
                          arg8?: unknown,
                          arg9?: unknown
                      ) => unknown;
                      method_1391: (arg0: unknown) => unknown;
                      method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1185: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1151: (arg0: number, arg1: number) => void;
                  method_1145: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1380: { method_1190: unknown };
                                    field_1194: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1368: unknown;
                                    maxDistance: number;
                                    field_1205: number;
                                    field_1381: Float32Array;
                                    field_1382: Float32Array;
                                    field_1383: Float32Array;
                                    field_1384: Float32Array;
                                    level: unknown;
                                    field_1195: boolean;
                                    field_1196: number;
                                    field_1197: number;
                                    method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1198: unknown;
                                    field_1385: boolean;
                                    method_1147: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1379: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1194: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1375: number;
                                    field_1376: number;
                                    field_1377: unknown;
                                    field_1368: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1146: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1205: number;
                                    field_1378: Float32Array;
                                    level: unknown;
                                    field_1195: boolean;
                                    field_1196: number;
                                    field_1197: number;
                                    method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1198: unknown;
                                    field_1379: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 780 obf: bootstrap.qg.ab._kcx
                          field_1380: unknown;
                          // 780 obf: bootstrap.qg.ab._kdd
                          field_1375: number;
                          // 780 obf: bootstrap.qg.ab._kde
                          field_1377: number;
                          // 780 obf: bootstrap.qg.ab._kdf
                          field_1376: number;
                          // 780 obf: bootstrap.qg.ab.level
                          level: number;
                          // 780 obf: bootstrap.qg.ab.width
                          width: number;
                          // 780 obf: bootstrap.qg.ab.length
                          length: number;
                          // 780 obf: bootstrap.qg.ab._jf
                          field_1368: number;
                          // 780 obf: bootstrap.qg.ab.maxDistance
                          maxDistance: number;
                          // 780 obf: bootstrap.qg.ab._kdh
                          field_1199: boolean;
                          // 780 obf: bootstrap.qg.ab._kdj
                          field_1379: unknown[];
                          // 780 obf: bootstrap.qg.ab._kdk
                          field_1385: boolean;
                      }
                  ) => void;
                  method_1134: (arg0: number) => void;
                  method_1191: (arg0: number) => void;
                  method_1187: (arg0: boolean, arg1: number) => void;
                  method_1189: (arg0: {
                      // 780 obf: bootstrap.qg.c._kcx
                      field_1380: unknown;
                      // 780 obf: bootstrap.qg.c._kcy
                      field_1390: {
                          method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1363: (
                              arg0: undefined,
                              arg1?:
                                  | {
                                        field_1374: undefined;
                                        method_1192: (arg0: {
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_7: unknown;
                                            addBuss: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
                                            method_1126: unknown;
                                            method_452: unknown;
                                            method_1378: unknown;
                                            method_1379: unknown;
                                            method_1380: unknown;
                                            method_1381: unknown;
                                            method_1382: unknown;
                                            method_1383: unknown;
                                            method_1384: unknown;
                                            method_1385: unknown;
                                            method_1386: unknown;
                                            method_1387: unknown;
                                            method_1388: unknown;
                                            method_1389: unknown;
                                            method_1390: unknown;
                                            method_1391: unknown;
                                            method_1392: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1190: () => { type: unknown };
                                        method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                        start: () => void;
                                        method_1183: () => number;
                                        method_1136: () => void;
                                        method_1196: () => void;
                                        method_1124: () => void;
                                        method_1197: () => void;
                                        method_1195: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1364: (arg0: unknown) => undefined;
                          method_1365: (arg0: unknown) => undefined;
                          method_1366: (arg0: unknown) => undefined;
                          method_1367: () => void;
                          method_1368: (arg0: boolean) => void;
                          method_1369: () => void;
                          method_1370: () => void;
                          method_1371: () => void;
                          method_1372: () => void;
                          method_1373: () => void;
                          method_1374: () => void;
                          method_1375: () => void;
                          method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1376: (arg0: unknown, arg1: number) => void;
                          method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1126: (arg0?: unknown) => void;
                          method_452: (
                              arg0: {
                                  // 780 obf: bootstrap._ji
                                  ready: () => unknown;

                                  // 780 obf: bootstrap._khb
                                  method_1308: (arg0: Float32Array) => void;

                                  // 780 obf: bootstrap._kha
                                  method_1307: (arg0: Float32Array) => void;

                                  // 780 obf: bootstrap._khm
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1378: (arg0: number, arg1?: boolean) => void;
                          method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                          method_1380: (arg0?: {
                              method_1190: () => { is3D: unknown; maxDistance: unknown };
                              method_842: () => unknown;
                              field_1374: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1381: (arg0: number) => void;
                          method_1382: (arg0: boolean) => void;
                          method_1383: (arg0: boolean) => undefined;
                          method_1384: (arg0?: number[]) => undefined;
                          method_1385: (arg0: number) => undefined;
                          method_1386: (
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
                          method_1387: (arg0: number, arg1: number) => undefined;
                          method_1388: (arg0: number, arg1?: number) => undefined;
                          method_1389: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1364: (arg0: unknown) => unknown;
                                  method_1365: (arg0: unknown) => unknown;
                                  method_1366: (arg0: unknown) => unknown;
                                  method_1367: () => unknown;
                                  method_1368: (arg0: unknown) => unknown;
                                  method_1369: () => unknown;
                                  method_1370: () => unknown;
                                  method_1371: () => unknown;
                                  method_1372: () => unknown;
                                  method_1373: () => unknown;
                                  method_1374: () => unknown;
                                  method_1375: () => unknown;
                                  method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1376: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1126: (arg0?: unknown) => unknown;
                                  method_452: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1379: (arg0?: unknown) => unknown;
                                  method_1380: (arg0?: unknown) => unknown;
                                  method_1381: (arg0: unknown) => unknown;
                                  method_1382: (arg0: unknown) => unknown;
                                  method_1383: (arg0: unknown) => unknown;
                                  method_1384: (arg0?: unknown) => unknown;
                                  method_1385: (arg0: unknown) => unknown;
                                  method_1386: (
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
                                  method_1387: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1389: (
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
                                      arg10?: unknown,
                                      arg11?: unknown
                                  ) => unknown;
                                  method_1390: (
                                      arg0: unknown,
                                      arg1: unknown,
                                      arg2: unknown,
                                      arg3: unknown,
                                      arg4: unknown,
                                      arg5?: unknown,
                                      arg6?: unknown,
                                      arg7?: unknown,
                                      arg8?: unknown,
                                      arg9?: unknown
                                  ) => unknown;
                                  method_1391: (arg0: unknown) => unknown;
                                  method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number,
                              arg11?: undefined
                          ) => undefined;
                          method_1390: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5?: number,
                              arg6?: SoundBounds,
                              arg7?: number[],
                              arg8?: number,
                              arg9?: number
                          ) => undefined;
                          method_1391: (
                              arg0:
                                  | {
                                        method_1192: (arg0: {
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_7: unknown;
                                            addBuss: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
                                            method_1126: unknown;
                                            method_452: unknown;
                                            method_1378: unknown;
                                            method_1379: unknown;
                                            method_1380: unknown;
                                            method_1381: unknown;
                                            method_1382: unknown;
                                            method_1383: unknown;
                                            method_1384: unknown;
                                            method_1385: unknown;
                                            method_1386: unknown;
                                            method_1387: unknown;
                                            method_1388: unknown;
                                            method_1389: unknown;
                                            method_1390: unknown;
                                            method_1391: unknown;
                                            method_1392: unknown;
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1190: () => { type: unknown };
                                        method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                        field_1374: undefined;
                                        start: () => void;
                                        method_1183: () => number;
                                        method_1136: () => void;
                                        method_1196: () => void;
                                        method_1124: () => void;
                                        method_1197: () => void;
                                        method_1195: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 780 obf: bootstrap.qg.c.type
                      type: unknown;
                      // 780 obf: bootstrap.qg.c._jf
                      field_1368: number;
                      // 780 obf: bootstrap.qg.c.maxDistance
                      maxDistance: number;
                  }) => void;
                  field_1374: undefined;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 780 mapped synthetic member
    prototype: object;
};

// 780 obf: bootstrap.qg.f
method_4382 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1194 === undefined || arg2.setPosition === undefined || arg2.field_1375 === undefined || arg2.field_1376 === undefined || arg2.field_1377 === undefined || arg2.field_1368 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1146 === undefined || arg2.field_1205 === undefined) {
    }
    arg2.setPosition(arg2.field_1194, arg0);
    arg2.setVelocity(arg2.field_1194, arg1);
    const var1 = arg2.field_1375;
    const var2 = arg2.field_1376;
    const var3 = arg2.width * MapConstants.field_937;
    const var4 = arg2.length * MapConstants.field_937;
    const var5 = arg2.field_1368 * MapConstants.field_937;
    const var6 = arg2.maxDistance * MapConstants.field_937;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1378 === undefined) {
        arg2.field_1378 = vec3.create();
    }
    vec3.set(field_5076!.field_953 as unknown[], arg2.field_1378);
    if (field_5076!.level === arg2.level) {
        if (arg2.field_1378[0] > var1 - var7 / 2 && arg2.field_1378[0] < var1 + var7 / 2) {
            if (arg2.field_1378[2] > var2 - var8 / 2 && arg2.field_1378[2] < var2 + var8 / 2) {
                const var10 = Math.abs(arg2.field_1378[0] - (var1 + var7 / 2));
                const var11 = Math.abs(arg2.field_1378[0] - (var1 - var7 / 2));
                const var12 = Math.abs(arg2.field_1378[2] - (var2 + var8 / 2));
                const var13 = Math.abs(arg2.field_1378[2] - (var2 - var8 / 2));
                const var14 = var6 - var5;
                const var15 = Math.min(var10, var11);
                const var16 = Math.min(var12, var13);
                let var17 = (1 / var14) * var15;
                let var18 = (1 / var14) * var16;
                var17 = Math.min(Math.max(var17, 0), 1);
                var18 = Math.min(Math.max(var18, 0), 1);
                var9 = Math.min(var17, var18);
                if (arg2.field_1195 === true) {
                    const var19 = arg2.field_1196;
                    const var20 = arg2.field_1197;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1148(arg2.field_1194, var21, arg2.field_1198, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1379;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1205; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1146(arg2.field_1194, var22, arg2);
};

// 780 obf: bootstrap.qg.a
method_4383 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1380 === undefined || arg2.field_1194 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1146 === undefined || arg2.field_1368 === undefined || arg2.maxDistance === undefined || arg2.field_1205 === undefined) {
    }
    arg2.setPosition(arg2.field_1194, arg0);
    arg2.setVelocity(arg2.field_1194, arg1);
    if (arg2.field_1381 === undefined) {
        arg2.field_1381 = vec3.create();
    }
    if (arg2.field_1382 === undefined) {
        arg2.field_1382 = vec3.create();
    }
    if (arg2.field_1383 === undefined) {
        arg2.field_1383 = vec3.create();
    }
    if (arg2.field_1384 === undefined) {
        arg2.field_1384 = vec3.create();
    }
    let var1 = 0;
    let var2 = 0;
    if (field_5076!.level === arg2.level) {
        vec3.set(field_5076!.field_953 as unknown[], arg2.field_1382);
        (vec3.set as ((arg0: typeof field_5073, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5073,
            arg2.field_1383
        );
        vec3.set(arg0 as unknown[], arg2.field_1384);
        arg2.field_1382[1] = 0;
        arg2.field_1383[1] = 0;
        arg2.field_1384[1] = 0;
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_23
        )(arg2.field_1382, arg2.field_1384, arg2.field_1381);
        const var3 = arg2.maxDistance * MapConstants.field_937;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1381);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1195 === true) {
            const var5 = arg2.field_1196;
            const var6 = arg2.field_1197;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_937));
            arg2.method_1148(arg2.field_1194, var7, arg2.field_1198, 0);
        }
        if (field_5064 === true && arg2.field_1385 === true) {
            if ((var4 as number) > field_5062) {
                let var8 = field_5060;
                const var9 = field_5061;
                const var10 = field_5063;
                if ((var4 as number) < field_5062 + var10) {
                    const var11 = (var4 as number) - field_5062;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1147(arg2.field_1194, var8, var9, 0);
            } else {
                arg2.method_1147(arg2.field_1194, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1148(arg2.field_1194, 0, 0, 0);
    }
    const var13 = arg2.field_1379;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1205; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1380.method_1190();
    arg2.method_1146(arg2.field_1194, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1172 ? 0.25 : undefined);
};

// 780 obf: bootstrap.qg.P
method_4384 = (
    arg0:
        | {
              // 780 obf: bootstrap._pji
              method_1192: (arg0: {
                  method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1363: (
                      arg0: undefined,
                      arg1?:
                          | {
                                field_1374: undefined;
                                method_1192: unknown;
                                method_1190: () => unknown;
                                method_1138: () => unknown;
                                start: () => unknown;
                                method_1183: () => unknown;
                                method_1136: () => unknown;
                                method_1196: () => unknown;
                                method_1124: () => unknown;
                                method_1197: () => unknown;
                                method_1195: () => unknown;
                            }
                          | undefined
                  ) => undefined;
                  method_1364: (arg0: unknown) => undefined;
                  method_1365: (arg0: unknown) => undefined;
                  method_1366: (arg0: unknown) => undefined;
                  method_1367: () => void;
                  method_1368: (arg0: boolean) => void;
                  method_1369: () => void;
                  method_1370: () => void;
                  method_1371: () => void;
                  method_1372: () => void;
                  method_1373: () => void;
                  method_1374: () => void;
                  method_1375: () => void;
                  method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1376: (arg0: unknown, arg1: number) => void;
                  method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1126: (arg0?: unknown) => void;
                  method_452: (
                      arg0: {
                          ready: () => unknown;
                          method_1308: (arg0: unknown) => unknown;
                          method_1307: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1378: (arg0: number, arg1?: boolean) => void;
                  method_1379: (arg0?: SoundInstance) => undefined;
                  method_1380: (arg0?: {
                      method_1190: () => unknown;
                      method_842: () => unknown;
                      field_1374: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1381: (arg0: number) => void;
                  method_1382: (arg0: boolean) => void;
                  method_1383: (arg0: boolean) => undefined;
                  method_1384: (arg0?: number[]) => undefined;
                  method_1385: (arg0: number) => undefined;
                  method_1386: (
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
                  method_1387: (arg0: number, arg1: number) => undefined;
                  method_1388: (arg0: number, arg1?: number) => undefined;
                  method_1389: (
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
                      arg10?: number,
                      arg11?: undefined
                  ) => undefined;
                  method_1390: (
                      arg0: unknown,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: SoundBounds,
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number
                  ) => undefined;
                  method_1391: (arg0: unknown) => undefined;
                  method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 780 obf: bootstrap._pjd
              method_1190: () => { type: number };

              // 780 obf: bootstrap._pis
              method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
              // 780 obf: bootstrap._kbf
              field_1374: undefined;

              // 780 obf: bootstrap.start
              start: () => void;

              // 780 obf: bootstrap._btw
              method_1183: () => number;

              // 780 obf: bootstrap._pjq
              method_1136: () => void;

              // 780 obf: bootstrap._pjr
              method_1196: () => void;

              // 780 obf: bootstrap._bue
              method_1124: () => void;

              // 780 obf: bootstrap._pjt
              method_1197: () => void;

              // 780 obf: bootstrap._pjo
              method_1195: () => unknown;
          }
        | undefined
) => {
    if (!field_5054) {
        return;
    }
    (arg0!.method_1192 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5070.push(arg0);
};

// 780 obf: bootstrap.qg.ac
// 780 obf: bootstrap.qg
export class SoundSystem {
    private constructor() {}

    // 780 obf: bootstrap.qg._kbd
    static method_1362(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5064 = arg0;
        field_5060 = arg1;
        field_5061 = arg2;
        field_5062 = arg3;
        field_5063 = arg4;
    }

    // 780 obf: bootstrap.qg._kbe
    static method_1363(
        arg0: unknown,
        arg1?: {
            field_1374: unknown;
            method_1192: (arg0: {
                method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1363: (arg0: undefined, arg1?: unknown) => undefined;
                method_1364: (arg0: unknown) => undefined;
                method_1365: (arg0: unknown) => undefined;
                method_1366: (arg0: unknown) => undefined;
                method_1367: () => void;
                method_1368: (arg0: boolean) => void;
                method_1369: () => void;
                method_1370: () => void;
                method_1371: () => void;
                method_1372: () => void;
                method_1373: () => void;
                method_1374: () => void;
                method_1375: () => void;
                method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1376: (arg0: unknown, arg1: number) => void;
                method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1126: (arg0?: unknown) => void;
                method_452: (
                    arg0: {
                        ready: () => unknown;
                        method_1308: (arg0: unknown) => unknown;
                        method_1307: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1378: (arg0: number, arg1?: boolean) => void;
                method_1379: (arg0?: SoundInstance) => undefined;
                method_1380: (arg0?: {
                    method_1190: () => unknown;
                    method_842: () => unknown;
                    field_1374: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1381: (arg0: number) => void;
                method_1382: (arg0: boolean) => void;
                method_1383: (arg0: boolean) => undefined;
                method_1384: (arg0?: number[]) => undefined;
                method_1385: (arg0: number) => undefined;
                method_1386: (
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
                method_1387: (arg0: number, arg1: number) => undefined;
                method_1388: (arg0: number, arg1?: number) => undefined;
                method_1389: (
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
                    arg10?: number,
                    arg11?: undefined
                ) => undefined;
                method_1390: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5?: number,
                    arg6?: SoundBounds,
                    arg7?: number[],
                    arg8?: number,
                    arg9?: number
                ) => undefined;
                method_1391: (
                    arg0:
                        | {
                              method_1192: unknown;
                              method_1190: () => unknown;
                              method_1138: () => unknown;
                              field_1374: undefined;
                              start: () => unknown;
                              method_1183: () => unknown;
                              method_1136: () => unknown;
                              method_1196: () => unknown;
                              method_1124: () => unknown;
                              method_1197: () => unknown;
                              method_1195: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            }) => void;
            method_1190: () => { type: number };
            method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
            start: () => void;
            method_1183: () => number;
            method_1136: () => void;
            method_1196: () => void;
            method_1124: () => void;
            method_1197: () => void;
            method_1195: () => unknown;
        }
    ): undefined {
        if (!field_5054) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1374 = arg0;
            (method_4384 as ((arg0: typeof arg1) => void) & typeof method_4384)(arg1);
        }
    }

    // 780 obf: bootstrap.qg._kbh
    static method_1364(arg0: unknown): undefined {
        if (!field_5054) {
            return;
        }
        for (let var1 = 0; var1 < field_5070.length; var1++) {
            const var2 = field_5070[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0) {
                var2!.start();
            }
        }
    }

    // 780 obf: bootstrap.qg._kbi
    static method_1365(arg0: unknown): undefined {
        if (!field_5054) {
            return;
        }
        for (let var1 = 0; var1 < field_5070.length; var1++) {
            const var2 = field_5070[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0 && var2!.method_1183() !== SoundInstanceState.field_1188 && var2!.method_1183() !== SoundInstanceState.STOPPED) {
                var2!.method_1136();
            }
        }
    }

    // 780 obf: bootstrap.qg._kbj
    static method_1366(arg0: unknown): undefined {
        if (!field_5054) {
            return;
        }
        for (let var1 = 0; var1 < field_5070.length; var1++) {
            const var2 = field_5070[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0) {
                var2!.method_1196();
            }
        }
    }

    // 780 obf: bootstrap.qg._kbl
    static method_1367(): void {
        field_5044 = !field_5044;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5044 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5044 ? 'green' : 'red';
    }

    // 780 obf: bootstrap.qg._kbm
    static method_1368(arg0: boolean): void {
        field_5045 = arg0;
    }

    // 780 obf: bootstrap.qg._kbn
    static method_1369(): void {
        field_5047 = !field_5047;
        field_5046 = !field_5046;
        field_5051 = !field_5051;
    }

    // 780 obf: bootstrap.qg._kbp
    static method_1370(): void {
        field_5048 = !field_5048;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5048 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 780 obf: bootstrap.qg._kbr
    static method_1371(): void {
        field_5050 = !field_5050;
    }

    // 780 obf: bootstrap.qg._kbs
    static method_1372(): void {
        field_5049 = !field_5049;
    }

    // 780 obf: bootstrap.qg._kbt
    static method_1373(): void {
        field_5051 = !field_5051;
    }

    // 780 obf: bootstrap.qg._kbu
    static method_1374(): void {
        field_5052 = !field_5052;
    }

    // 780 obf: bootstrap.qg._kbv
    static method_1375(): void {
        field_5053 = !field_5053;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5053 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 780 obf: bootstrap.qg._bi
    static method_7(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_17(document, 'audioContext');
        field_5068 = arg0;
        field_5074 = arg2;
        field_5069 = field_5068;
        field_5075 = vec3.create();
        field_5077 = vec3.create();
        field_5078 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1360();
        field_5054 = SoundManager.method_1204(var2);
        if (field_5054) {
            method_4389();
            field_5079 = new LRUCache({ cacheSize: arg1 });
        }
        method_4388 = arg3;
        method_4387 = arg4;
    }

    // 780 obf: bootstrap.qg._efl
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1127(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 780 obf: bootstrap.qg._kbw
    static method_1376(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1127(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1113: (arg0: number) => void }).method_1113(var2);
        }
    }

    // 780 obf: bootstrap.qg._kbx
    static method_1377(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1127(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1119: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1119(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 780 obf: bootstrap.qg._kby
    static method_1126(arg0?: unknown): void {}

    // 780 obf: bootstrap.qg._oy
    static method_452(
        arg0: {
            // 780 obf: bootstrap._ji
            ready: () => unknown;

            // 780 obf: bootstrap._khb
            method_1308: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._kha
            method_1307: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._khm
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5054) {
            return;
        }
        field_5076 = arg1;
        SoundManager.method_1180();
        if (arg0.ready()) {
            arg0.method_1308(field_5075);
            arg0.method_1307(field_5077);
            arg0.getViewMatrix(field_5078);
            field_5073 = field_5075;
            SoundManager.method_1182(field_5075, field_5077);
        }
        for (let var1 = 0; var1 < field_5072.length; var1++) {
            field_5072[var1]!.field_1391!.method_1124();
        }
        if (field_5065 !== null && field_5066 === false) {
            if (field_5065!.method_1183() === SoundInstanceState.field_1187) {
                if (method_4388 !== undefined) {
                    method_4388(field_5065!.method_1138().method_1200());
                }
                field_5066 = true;
            }
        }
        for (let var2 = 0; var2 < field_5070.length; var2++) {
            const var3 = field_5070[var2];
            var3!.method_1124();
            if (var3!.method_1183() === SoundInstanceState.field_1188 || var3!.method_1183() === SoundInstanceState.STOPPED) {
                if (var3 === field_5057) {
                    field_5057 = undefined;
                    field_5056 = false;
                    var3!.method_1197();
                    field_5070.splice(var2, 1);
                    --var2;
                    if (field_5059 >= 0) {
                        SoundSystem.method_1378(field_5059);
                        field_5059 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1195();
                    const var5 = method_4392(var4);
                    if (var4 === SubBussType.field_1269) {
                        if (var5) {
                            if (method_4387 !== undefined && (var3!.method_1138() as ({ method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean }) & { method_1200: () => number }).method_1200() === field_5058) {
                                const var6 = field_5070[var2]!.method_1190();
                                if (var6 !== undefined && var6.type === SoundType.field_1180) {
                                    method_4387(
                                        (
                                            field_5070[var2]!.method_1138() as (
                                                | { method_1200: () => unknown }
                                                | { method_1200: () => number }
                                                | { method_1184: () => boolean }
                                            ) & { method_1200: () => unknown }
                                        ).method_1200()
                                    );
                                }
                            }
                            var3!.method_1197();
                            field_5070.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1197();
                        field_5070.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1195();
                if (var7 === SubBussType.field_1269) {
                    const var8 = method_4392(var7);
                    if (var8 === false) {
                        (var3!.method_1136 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5068;
        for (let var10 = 0; var10 < field_5071.length; var10++) {
            const var11 = field_5071[var10].method_1183();
            if (var11 !== SoundInstanceState.field_1209) {
                --var9;
            }
        }
    }

    // 780 obf: bootstrap.qg._kcf
    static method_1379(arg0?: {
        // 780 obf: bootstrap._pjd
        method_1190: () => { type: number };

        // 780 obf: bootstrap._pjq
        method_1136: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1190();
        if (var1.type === SoundType.field_1172) {
            arg0.method_1136();
        } else {
            arg0.method_1136();
        }
    }

    // 780 obf: bootstrap.qg._kcg
    static method_1380(arg0?: {
        // 780 obf: bootstrap._pjd
        method_1190: () => { is3D: unknown; maxDistance: number };

        // 780 obf: bootstrap._bdj
        method_842: () => unknown;
        // 780 obf: bootstrap._kbf
        field_1374: unknown;

        // 780 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1190();
        if (var1.is3D) {
            if (method_4390(field_5076, arg0.method_842() as number[], var1.maxDistance)) {
                if (arg0.field_1374 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 780 obf: bootstrap.qg._kch
    static method_1381(arg0: number): void {
        field_5080 = arg0;
    }

    // 780 obf: bootstrap.qg._kci
    static method_1382(arg0: boolean): void {
        field_5081 = arg0;
        if (!field_5081) {
            SoundSystem.method_1383(true);
        }
    }

    // 780 obf: bootstrap.qg._kck
    // 780 obf: bootstrap.qg.m
    static method_1384(arg0?: number[]): void {
        if (!field_5054) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4395(arg0[var1]);
        }
    }

    // 780 obf: bootstrap.qg._kcl
    static readonly method_1385: (arg0: number) => void = method_4395;

    // 780 obf: bootstrap.qg._kct
    static method_1378(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1386(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 780 obf: bootstrap.qg._kcv
    static method_1386(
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
        if (!field_5054) {
            return;
        }
        if (!field_5045) {
            return;
        }
        if (field_5056) {
            field_5059 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1383(false);
            return;
        }
        if (method_4398(arg0, true)) {
            return;
        }
        const var1 = method_4399(SoundType.field_1180);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5065) {
                var1[var2]!.method_1136(2);
            }
        }
        if (field_5065 != null && field_5065.method_1138().method_1200() === arg0) {
            field_5065.start();
            field_5065 = null;
            field_5058 = arg0;
            return;
        }
        const var3 = method_4396(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1391: unknown }).field_1391;
        const var5 = (method_4391 as ((arg0: typeof var4) => { method_1183: () => number } | undefined) & typeof method_4391)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1194: (arg0: number) => void }).method_1194(
            arg1 === undefined || arg1 === false ? SubBussType.field_1269 : BussType.field_1362
        );
        (var5 as typeof var5 & { method_1134: (arg0: number) => void }).method_1134(arg2 / 255);
        (var5 as typeof var5 & { method_1187: (arg0: boolean, arg1: number) => void }).method_1187(false, 0);
        const var6 = {
            field_1380: var5,
            field_1390: SoundSystem,
            type: SoundType.field_1180
        };
        (
            var5 as typeof var5 & {
                method_1189: (arg0: { field_1380: { method_1183: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1189(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1185: (arg0: boolean) => void }).method_1185(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_937;
            const var9 = arg8 * MapConstants.field_937;
            (var5 as typeof var5 & { method_1151: (arg0: number, arg1: number) => void }).method_1151(var8, var9);
            const var10 = new method_4381(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1145: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 780 obf: bootstrap._kcx
                                field_1380: { method_1190: () => { type: number } };
                                // 780 obf: bootstrap._tgt
                                field_1194: unknown;

                                // 780 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 780 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 780 obf: bootstrap._jpq
                                method_1146: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 780 obf: bootstrap._jf
                                field_1368: unknown;
                                // 780 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 780 obf: bootstrap._joj
                                field_1205: number;
                                // 780 obf: bootstrap._kdu
                                field_1381: Float32Array;
                                // 780 obf: bootstrap._kdv
                                field_1382: Float32Array;
                                // 780 obf: bootstrap._kdx
                                field_1383: Float32Array;
                                // 780 obf: bootstrap._kdz
                                field_1384: Float32Array;
                                // 780 obf: bootstrap.level
                                level: unknown;
                                // 780 obf: bootstrap._tgv
                                field_1195: boolean;
                                // 780 obf: bootstrap._tgx
                                field_1196: number;
                                // 780 obf: bootstrap._tgy
                                field_1197: number;

                                // 780 obf: bootstrap._jpf
                                method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 780 obf: bootstrap._tha
                                field_1198: unknown;
                                // 780 obf: bootstrap._kdk
                                field_1385: boolean;

                                // 780 obf: bootstrap._jpe
                                method_1147: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 780 obf: bootstrap._kdj
                                field_1379: number[];
                            }
                        ) => void,
                        arg1: {
                            // 780 obf: bootstrap.qg.ab._kcx
                            field_1380: unknown;
                            // 780 obf: bootstrap.qg.ab._kdd
                            field_1375: number;
                            // 780 obf: bootstrap.qg.ab._kde
                            field_1377: number;
                            // 780 obf: bootstrap.qg.ab._kdf
                            field_1376: number;
                            // 780 obf: bootstrap.qg.ab.level
                            level: number;
                            // 780 obf: bootstrap.qg.ab.width
                            width: number;
                            // 780 obf: bootstrap.qg.ab.length
                            length: number;
                            // 780 obf: bootstrap.qg.ab._jf
                            field_1368: number;
                            // 780 obf: bootstrap.qg.ab.maxDistance
                            maxDistance: number;
                            // 780 obf: bootstrap.qg.ab._kdh
                            field_1199: boolean;
                            // 780 obf: bootstrap.qg.ab._kdj
                            field_1379: unknown[];
                            // 780 obf: bootstrap.qg.ab._kdk
                            field_1385: boolean;
                        }
                    ) => void;
                }
            ).method_1145(method_4383, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5058 = arg0;
        (method_4384 as ((arg0: typeof var5) => void) & typeof method_4384)(var5);
        if (method_4388 !== undefined) {
            method_4388(field_5058);
        }
    }

    // 780 obf: bootstrap.qg._kda
    static method_1387(arg0: number, arg1: number): undefined {
        if (!field_5054) {
            return;
        }
        if (!field_5045) {
            return;
        }
        const var1 = method_4396(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1391: unknown }).field_1391;
        const var3 = (method_4391 as ((arg0: typeof var2) => { method_1183: () => number } | undefined) & typeof method_4391)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1194: (arg0: number) => void }).method_1194(SubBussType.field_1269);
        (var3 as typeof var3 & { method_1134: (arg0: number) => void }).method_1134(arg1 / 255);
        (var3 as typeof var3 & { method_1187: (arg0: boolean, arg1: number) => void }).method_1187(false, 0);
        const var4 = {
            field_1380: var3,
            field_1390: SoundSystem,
            type: SoundType.field_1180
        };
        (
            var3 as typeof var3 & {
                method_1189: (arg0: { field_1380: { method_1183: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1189(var4);
        (var3 as typeof var3 & { method_1196: () => void }).method_1196();
        if (field_5065 !== null) {
            field_5065!.method_1136();
        }
        (field_5065 as
            | {
                  method_1183: () => number;
                  method_1138: () => { method_1200: () => unknown } | { method_1200: () => number };
                  start: () => void;
                  method_1136: () => void;
              }
            | { method_1183: () => number }
            | null
            | undefined) = var3;
        field_5066 = false;
        (method_4384 as ((arg0: typeof var3) => void) & typeof method_4384)(var3);
    }

    // 780 obf: bootstrap.qg._kdb
    static method_1383(arg0: boolean): undefined {
        if (!field_5054) {
            return;
        }
        if (!field_5045) {
            return;
        }
        const var1 = method_4399(SoundType.field_1180);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1138().method_1200();
            var1[var2]!.method_1136(2);
            if (method_4387 !== undefined && arg0) {
                method_4387(
                    (
                        field_5070[var2]!.method_1138() as (
                            { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean }
                        ) & {
                            method_1200: () => unknown;
                        }
                    ).method_1200()
                );
            }
        }
        field_5058 = -1;
        field_5059 = -1;
    }

    // 780 obf: bootstrap.qg._kdc
    static method_1388(arg0: number, arg1?: number): undefined {
        if (!field_5054) {
            return;
        }
        if (field_5056) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4399(SoundType.field_1180);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1136(0.15);
                }
            }
            field_5059 = field_5058;
            field_5058 = -1;
            const var3 = method_4396(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1391: unknown }).field_1391;
            const var5 = (method_4391 as ((arg0: typeof var4) => { method_1183: () => number } | undefined) & typeof method_4391)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1194: (arg0: number) => void }).method_1194(SubBussType.field_1269);
            (var5 as typeof var5 & { method_1134: (arg0: number) => void }).method_1134(1);
            (var5 as typeof var5 & { method_1187: (arg0: boolean, arg1: number) => void }).method_1187(false, 0);
            const var6 = {
                field_1380: var5,
                field_1390: SoundSystem,
                type: SoundType.field_1180
            };
            (
                var5 as typeof var5 & {
                    method_1189: (arg0: { field_1380: { method_1183: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1189(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5056 = true;
            field_5057 = var5;
            (method_4384 as ((arg0: typeof var5) => void) & typeof method_4384)(var5);
        }
    }

    // 780 obf: bootstrap.qg._kdm
    static method_1389(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._kbd
            method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 780 obf: bootstrap._kbe
            method_1363: (
                arg0: undefined,
                arg1?:
                    | {
                          field_1374: undefined;
                          method_1192: (arg0: unknown) => void;
                          method_1190: () => { type: unknown };
                          method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                          start: () => void;
                          method_1183: () => number;
                          method_1136: () => void;
                          method_1196: () => void;
                          method_1124: () => void;
                          method_1197: () => void;
                          method_1195: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 780 obf: bootstrap._kbh
            method_1364: (arg0: unknown) => undefined;

            // 780 obf: bootstrap._kbi
            method_1365: (arg0: unknown) => undefined;

            // 780 obf: bootstrap._kbj
            method_1366: (arg0: unknown) => undefined;

            // 780 obf: bootstrap._kbl
            method_1367: () => void;

            // 780 obf: bootstrap._kbm
            method_1368: (arg0: boolean) => void;

            // 780 obf: bootstrap._kbn
            method_1369: () => void;

            // 780 obf: bootstrap._kbp
            method_1370: () => void;

            // 780 obf: bootstrap._kbr
            method_1371: () => void;

            // 780 obf: bootstrap._kbs
            method_1372: () => void;

            // 780 obf: bootstrap._kbt
            method_1373: () => void;

            // 780 obf: bootstrap._kbu
            method_1374: () => void;

            // 780 obf: bootstrap._kbv
            method_1375: () => void;

            // 780 obf: bootstrap._bi
            method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 780 obf: bootstrap._efl
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 780 obf: bootstrap._kbw
            method_1376: (arg0: unknown, arg1: number) => void;

            // 780 obf: bootstrap._kbx
            method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 780 obf: bootstrap._kby
            method_1126: (arg0?: unknown) => void;

            // 780 obf: bootstrap._oy
            method_452: (
                arg0: {
                    // 780 obf: bootstrap._ji
                    ready: () => unknown;

                    // 780 obf: bootstrap._khb
                    method_1308: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._kha
                    method_1307: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._khm
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 780 obf: bootstrap._kct
            method_1378: (arg0: number, arg1?: boolean) => void;

            // 780 obf: bootstrap._kcf
            method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;

            // 780 obf: bootstrap._kcg
            method_1380: (arg0?: {
                method_1190: () => { is3D: unknown; maxDistance: unknown };
                method_842: () => unknown;
                field_1374: unknown;
                start: () => void;
            }) => undefined;

            // 780 obf: bootstrap._kch
            method_1381: (arg0: number) => void;

            // 780 obf: bootstrap._kci
            method_1382: (arg0: boolean) => void;

            // 780 obf: bootstrap._kdb
            method_1383: (arg0: boolean) => undefined;

            // 780 obf: bootstrap._kck
            method_1384: (arg0?: number[]) => undefined;

            // 780 obf: bootstrap._kcl
            method_1385: (arg0: number) => undefined;

            // 780 obf: bootstrap._kcv
            method_1386: (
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

            // 780 obf: bootstrap._kda
            method_1387: (arg0: number, arg1: number) => undefined;

            // 780 obf: bootstrap._kdc
            method_1388: (arg0: number, arg1?: number) => undefined;

            // 780 obf: bootstrap._kdm
            method_1389: (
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
                arg10?: number,
                arg11?: undefined
            ) => undefined;

            // 780 obf: bootstrap._kdr
            method_1390: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5?: number,
                arg6?: SoundBounds,
                arg7?: number[],
                arg8?: number,
                arg9?: number
            ) => undefined;

            // 780 obf: bootstrap._kec
            method_1391: (
                arg0:
                    | {
                          method_1192: (arg0: unknown) => void;
                          method_1190: () => { type: unknown };
                          method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                          field_1374: undefined;
                          start: () => void;
                          method_1183: () => number;
                          method_1136: () => void;
                          method_1196: () => void;
                          method_1124: () => void;
                          method_1197: () => void;
                          method_1195: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 780 obf: bootstrap._ked
            method_1392: (arg0: unknown, arg1?: boolean) => undefined;

            // 780 obf: bootstrap._ij
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number,
        arg11?: unknown
    ): { method_1183: () => number } | undefined {
        if (!field_5054) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, Math.min(arg10!, 255));
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1373;
        }
        if (arg6 !== SoundShape.field_1373) {
            if (!method_4390(field_5076, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1268;
        }
        const var1 = method_4396(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1391: unknown }).field_1391;
        const var3 = (method_4391 as ((arg0: typeof var2) => { method_1183: () => number } | undefined) & typeof method_4391)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1194: (arg0: unknown) => void }).method_1194(arg4);
        (
            var3 as typeof var3 & {
                method_1192: (arg0: {
                    // 780 obf: bootstrap._kbd
                    method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 780 obf: bootstrap._kbe
                    method_1363: (
                        arg0: undefined,
                        arg1?:
                            | {
                                  field_1374: undefined;
                                  method_1192: (arg0: unknown) => void;
                                  method_1190: () => { type: unknown };
                                  method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                  start: () => void;
                                  method_1183: () => number;
                                  method_1136: () => void;
                                  method_1196: () => void;
                                  method_1124: () => void;
                                  method_1197: () => void;
                                  method_1195: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 780 obf: bootstrap._kbh
                    method_1364: (arg0: unknown) => undefined;

                    // 780 obf: bootstrap._kbi
                    method_1365: (arg0: unknown) => undefined;

                    // 780 obf: bootstrap._kbj
                    method_1366: (arg0: unknown) => undefined;

                    // 780 obf: bootstrap._kbl
                    method_1367: () => void;

                    // 780 obf: bootstrap._kbm
                    method_1368: (arg0: boolean) => void;

                    // 780 obf: bootstrap._kbn
                    method_1369: () => void;

                    // 780 obf: bootstrap._kbp
                    method_1370: () => void;

                    // 780 obf: bootstrap._kbr
                    method_1371: () => void;

                    // 780 obf: bootstrap._kbs
                    method_1372: () => void;

                    // 780 obf: bootstrap._kbt
                    method_1373: () => void;

                    // 780 obf: bootstrap._kbu
                    method_1374: () => void;

                    // 780 obf: bootstrap._kbv
                    method_1375: () => void;

                    // 780 obf: bootstrap._bi
                    method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 780 obf: bootstrap._efl
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 780 obf: bootstrap._kbw
                    method_1376: (arg0: unknown, arg1: number) => void;

                    // 780 obf: bootstrap._kbx
                    method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 780 obf: bootstrap._kby
                    method_1126: (arg0?: unknown) => void;

                    // 780 obf: bootstrap._oy
                    method_452: (
                        arg0: {
                            // 780 obf: bootstrap._ji
                            ready: () => unknown;

                            // 780 obf: bootstrap._khb
                            method_1308: (arg0: Float32Array) => void;

                            // 780 obf: bootstrap._kha
                            method_1307: (arg0: Float32Array) => void;

                            // 780 obf: bootstrap._khm
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 780 obf: bootstrap._kct
                    method_1378: (arg0: number, arg1?: boolean) => void;

                    // 780 obf: bootstrap._kcf
                    method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;

                    // 780 obf: bootstrap._kcg
                    method_1380: (arg0?: {
                        method_1190: () => { is3D: unknown; maxDistance: unknown };
                        method_842: () => unknown;
                        field_1374: unknown;
                        start: () => void;
                    }) => undefined;

                    // 780 obf: bootstrap._kch
                    method_1381: (arg0: number) => void;

                    // 780 obf: bootstrap._kci
                    method_1382: (arg0: boolean) => void;

                    // 780 obf: bootstrap._kdb
                    method_1383: (arg0: boolean) => undefined;

                    // 780 obf: bootstrap._kck
                    method_1384: (arg0?: number[]) => undefined;

                    // 780 obf: bootstrap._kcl
                    method_1385: (arg0: number) => undefined;

                    // 780 obf: bootstrap._kcv
                    method_1386: (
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

                    // 780 obf: bootstrap._kda
                    method_1387: (arg0: number, arg1: number) => undefined;

                    // 780 obf: bootstrap._kdc
                    method_1388: (arg0: number, arg1?: number) => undefined;

                    // 780 obf: bootstrap._kdm
                    method_1389: (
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
                        arg10?: number,
                        arg11?: undefined
                    ) => undefined;

                    // 780 obf: bootstrap._kdr
                    method_1390: (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5?: number,
                        arg6?: SoundBounds,
                        arg7?: number[],
                        arg8?: number,
                        arg9?: number
                    ) => undefined;

                    // 780 obf: bootstrap._kec
                    method_1391: (
                        arg0:
                            | {
                                  method_1192: (arg0: unknown) => void;
                                  method_1190: () => { type: unknown };
                                  method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                  field_1374: undefined;
                                  start: () => void;
                                  method_1183: () => number;
                                  method_1136: () => void;
                                  method_1196: () => void;
                                  method_1124: () => void;
                                  method_1197: () => void;
                                  method_1195: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 780 obf: bootstrap._ked
                    method_1392: (arg0: unknown, arg1?: boolean) => undefined;

                    // 780 obf: bootstrap._ij
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                }) => void;
            }
        ).method_1192(arg5);
        if (arg6 !== SoundShape.field_1373) {
            (var3 as typeof var3 & { method_1185: (arg0: boolean) => void }).method_1185(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1368 * MapConstants.field_937 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_937 : 0;
            (var3 as typeof var3 & { method_1151: (arg0: number, arg1: number) => void }).method_1151(var4, var5);
            if (arg6 === SoundShape.field_1369) {
                const var6: {
                    // 780 obf: bootstrap.qg.ab._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.ab._kdd
                    field_1375: number;
                    // 780 obf: bootstrap.qg.ab._kde
                    field_1377: number;
                    // 780 obf: bootstrap.qg.ab._kdf
                    field_1376: number;
                    // 780 obf: bootstrap.qg.ab.level
                    level: number;
                    // 780 obf: bootstrap.qg.ab.width
                    width: number;
                    // 780 obf: bootstrap.qg.ab.length
                    length: number;
                    // 780 obf: bootstrap.qg.ab._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.ab.maxDistance
                    maxDistance: number;
                    // 780 obf: bootstrap.qg.ab._kdh
                    field_1199: boolean;
                    // 780 obf: bootstrap.qg.ab._kdj
                    field_1379: unknown[];
                    // 780 obf: bootstrap.qg.ab._kdk
                    field_1385: boolean;
                } = new (
                    method_4381 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 780 obf: bootstrap.qg.ab._kcx
                        field_1380: unknown;
                        // 780 obf: bootstrap.qg.ab._kdd
                        field_1375: number;
                        // 780 obf: bootstrap.qg.ab._kde
                        field_1377: number;
                        // 780 obf: bootstrap.qg.ab._kdf
                        field_1376: number;
                        // 780 obf: bootstrap.qg.ab.level
                        level: number;
                        // 780 obf: bootstrap.qg.ab.width
                        width: number;
                        // 780 obf: bootstrap.qg.ab.length
                        length: number;
                        // 780 obf: bootstrap.qg.ab._jf
                        field_1368: number;
                        // 780 obf: bootstrap.qg.ab.maxDistance
                        maxDistance: number;
                        // 780 obf: bootstrap.qg.ab._kdh
                        field_1199: boolean;
                        // 780 obf: bootstrap.qg.ab._kdj
                        field_1379: unknown[];
                        // 780 obf: bootstrap.qg.ab._kdk
                        field_1385: boolean;
                    }) &
                        typeof method_4381
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1145: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 780 obf: bootstrap._kcx
                                    field_1380: { method_1190: () => { type: number } };
                                    // 780 obf: bootstrap._tgt
                                    field_1194: unknown;

                                    // 780 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap._jpq
                                    method_1146: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 780 obf: bootstrap._jf
                                    field_1368: unknown;
                                    // 780 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 780 obf: bootstrap._joj
                                    field_1205: number;
                                    // 780 obf: bootstrap._kdu
                                    field_1381: Float32Array;
                                    // 780 obf: bootstrap._kdv
                                    field_1382: Float32Array;
                                    // 780 obf: bootstrap._kdx
                                    field_1383: Float32Array;
                                    // 780 obf: bootstrap._kdz
                                    field_1384: Float32Array;
                                    // 780 obf: bootstrap.level
                                    level: unknown;
                                    // 780 obf: bootstrap._tgv
                                    field_1195: boolean;
                                    // 780 obf: bootstrap._tgx
                                    field_1196: number;
                                    // 780 obf: bootstrap._tgy
                                    field_1197: number;

                                    // 780 obf: bootstrap._jpf
                                    method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 780 obf: bootstrap._tha
                                    field_1198: unknown;
                                    // 780 obf: bootstrap._kdk
                                    field_1385: boolean;

                                    // 780 obf: bootstrap._jpe
                                    method_1147: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 780 obf: bootstrap._kdj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 780 obf: bootstrap.qg.ab._kcx
                                field_1380: unknown;
                                // 780 obf: bootstrap.qg.ab._kdd
                                field_1375: number;
                                // 780 obf: bootstrap.qg.ab._kde
                                field_1377: number;
                                // 780 obf: bootstrap.qg.ab._kdf
                                field_1376: number;
                                // 780 obf: bootstrap.qg.ab.level
                                level: number;
                                // 780 obf: bootstrap.qg.ab.width
                                width: number;
                                // 780 obf: bootstrap.qg.ab.length
                                length: number;
                                // 780 obf: bootstrap.qg.ab._jf
                                field_1368: number;
                                // 780 obf: bootstrap.qg.ab.maxDistance
                                maxDistance: number;
                                // 780 obf: bootstrap.qg.ab._kdh
                                field_1199: boolean;
                                // 780 obf: bootstrap.qg.ab._kdj
                                field_1379: unknown[];
                                // 780 obf: bootstrap.qg.ab._kdk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1145(method_4383, var6);
            } else if (arg6 === SoundShape.field_1370) {
                const var7: {
                    // 780 obf: bootstrap.qg.ab._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.ab._kdd
                    field_1375: number;
                    // 780 obf: bootstrap.qg.ab._kde
                    field_1377: number;
                    // 780 obf: bootstrap.qg.ab._kdf
                    field_1376: number;
                    // 780 obf: bootstrap.qg.ab.level
                    level: number;
                    // 780 obf: bootstrap.qg.ab.width
                    width: number;
                    // 780 obf: bootstrap.qg.ab.length
                    length: number;
                    // 780 obf: bootstrap.qg.ab._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.ab.maxDistance
                    maxDistance: number;
                    // 780 obf: bootstrap.qg.ab._kdh
                    field_1199: boolean;
                    // 780 obf: bootstrap.qg.ab._kdj
                    field_1379: unknown[];
                    // 780 obf: bootstrap.qg.ab._kdk
                    field_1385: boolean;
                } = new (
                    method_4381 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 780 obf: bootstrap.qg.ab._kcx
                        field_1380: unknown;
                        // 780 obf: bootstrap.qg.ab._kdd
                        field_1375: number;
                        // 780 obf: bootstrap.qg.ab._kde
                        field_1377: number;
                        // 780 obf: bootstrap.qg.ab._kdf
                        field_1376: number;
                        // 780 obf: bootstrap.qg.ab.level
                        level: number;
                        // 780 obf: bootstrap.qg.ab.width
                        width: number;
                        // 780 obf: bootstrap.qg.ab.length
                        length: number;
                        // 780 obf: bootstrap.qg.ab._jf
                        field_1368: number;
                        // 780 obf: bootstrap.qg.ab.maxDistance
                        maxDistance: number;
                        // 780 obf: bootstrap.qg.ab._kdh
                        field_1199: boolean;
                        // 780 obf: bootstrap.qg.ab._kdj
                        field_1379: unknown[];
                        // 780 obf: bootstrap.qg.ab._kdk
                        field_1385: boolean;
                    }) &
                        typeof method_4381
                )(var3, arg8, arg9, arg7);
                var7.field_1385 = false;
                (
                    var3 as typeof var3 & {
                        method_1145: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 780 obf: bootstrap._tgt
                                    field_1194: unknown;

                                    // 780 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 780 obf: bootstrap._kdd
                                    field_1375: number;
                                    // 780 obf: bootstrap._kdf
                                    field_1376: number;
                                    // 780 obf: bootstrap._kde
                                    field_1377: unknown;
                                    // 780 obf: bootstrap._jf
                                    field_1368: number;
                                    // 780 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 780 obf: bootstrap.width
                                    width: number;
                                    // 780 obf: bootstrap.length
                                    length: number;

                                    // 780 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap._jpq
                                    method_1146: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 780 obf: bootstrap._joj
                                    field_1205: number;
                                    // 780 obf: bootstrap._kds
                                    field_1378: Float32Array;
                                    // 780 obf: bootstrap.level
                                    level: unknown;
                                    // 780 obf: bootstrap._tgv
                                    field_1195: boolean;
                                    // 780 obf: bootstrap._tgx
                                    field_1196: number;
                                    // 780 obf: bootstrap._tgy
                                    field_1197: number;

                                    // 780 obf: bootstrap._jpf
                                    method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 780 obf: bootstrap._tha
                                    field_1198: unknown;
                                    // 780 obf: bootstrap._kdj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 780 obf: bootstrap.qg.ab._kcx
                                field_1380: unknown;
                                // 780 obf: bootstrap.qg.ab._kdd
                                field_1375: number;
                                // 780 obf: bootstrap.qg.ab._kde
                                field_1377: number;
                                // 780 obf: bootstrap.qg.ab._kdf
                                field_1376: number;
                                // 780 obf: bootstrap.qg.ab.level
                                level: number;
                                // 780 obf: bootstrap.qg.ab.width
                                width: number;
                                // 780 obf: bootstrap.qg.ab.length
                                length: number;
                                // 780 obf: bootstrap.qg.ab._jf
                                field_1368: number;
                                // 780 obf: bootstrap.qg.ab.maxDistance
                                maxDistance: number;
                                // 780 obf: bootstrap.qg.ab._kdh
                                field_1199: boolean;
                                // 780 obf: bootstrap.qg.ab._kdj
                                field_1379: unknown[];
                                // 780 obf: bootstrap.qg.ab._kdk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1145(method_4382, var7);
            } else if (arg6 === SoundShape.field_1371) {
                const var8: {
                    // 780 obf: bootstrap.qg.ab._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.ab._kdd
                    field_1375: number;
                    // 780 obf: bootstrap.qg.ab._kde
                    field_1377: number;
                    // 780 obf: bootstrap.qg.ab._kdf
                    field_1376: number;
                    // 780 obf: bootstrap.qg.ab.level
                    level: number;
                    // 780 obf: bootstrap.qg.ab.width
                    width: number;
                    // 780 obf: bootstrap.qg.ab.length
                    length: number;
                    // 780 obf: bootstrap.qg.ab._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.ab.maxDistance
                    maxDistance: number;
                    // 780 obf: bootstrap.qg.ab._kdh
                    field_1199: boolean;
                    // 780 obf: bootstrap.qg.ab._kdj
                    field_1379: unknown[];
                    // 780 obf: bootstrap.qg.ab._kdk
                    field_1385: boolean;
                } = new (
                    method_4381 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 780 obf: bootstrap.qg.ab._kcx
                        field_1380: unknown;
                        // 780 obf: bootstrap.qg.ab._kdd
                        field_1375: number;
                        // 780 obf: bootstrap.qg.ab._kde
                        field_1377: number;
                        // 780 obf: bootstrap.qg.ab._kdf
                        field_1376: number;
                        // 780 obf: bootstrap.qg.ab.level
                        level: number;
                        // 780 obf: bootstrap.qg.ab.width
                        width: number;
                        // 780 obf: bootstrap.qg.ab.length
                        length: number;
                        // 780 obf: bootstrap.qg.ab._jf
                        field_1368: number;
                        // 780 obf: bootstrap.qg.ab.maxDistance
                        maxDistance: number;
                        // 780 obf: bootstrap.qg.ab._kdh
                        field_1199: boolean;
                        // 780 obf: bootstrap.qg.ab._kdj
                        field_1379: unknown[];
                        // 780 obf: bootstrap.qg.ab._kdk
                        field_1385: boolean;
                    }) &
                        typeof method_4381
                )(var3, arg8, arg9, arg7);
                var8.field_1199 = false;
                (
                    var3 as typeof var3 & {
                        method_1145: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 780 obf: bootstrap._kcx
                                    field_1380: { method_1190: () => { type: number } };
                                    // 780 obf: bootstrap._tgt
                                    field_1194: unknown;

                                    // 780 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap._jpq
                                    method_1146: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 780 obf: bootstrap._jf
                                    field_1368: unknown;
                                    // 780 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 780 obf: bootstrap._joj
                                    field_1205: number;
                                    // 780 obf: bootstrap._kdu
                                    field_1381: Float32Array;
                                    // 780 obf: bootstrap._kdv
                                    field_1382: Float32Array;
                                    // 780 obf: bootstrap._kdx
                                    field_1383: Float32Array;
                                    // 780 obf: bootstrap._kdz
                                    field_1384: Float32Array;
                                    // 780 obf: bootstrap.level
                                    level: unknown;
                                    // 780 obf: bootstrap._tgv
                                    field_1195: boolean;
                                    // 780 obf: bootstrap._tgx
                                    field_1196: number;
                                    // 780 obf: bootstrap._tgy
                                    field_1197: number;

                                    // 780 obf: bootstrap._jpf
                                    method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 780 obf: bootstrap._tha
                                    field_1198: unknown;
                                    // 780 obf: bootstrap._kdk
                                    field_1385: boolean;

                                    // 780 obf: bootstrap._jpe
                                    method_1147: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 780 obf: bootstrap._kdj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 780 obf: bootstrap.qg.ab._kcx
                                field_1380: unknown;
                                // 780 obf: bootstrap.qg.ab._kdd
                                field_1375: number;
                                // 780 obf: bootstrap.qg.ab._kde
                                field_1377: number;
                                // 780 obf: bootstrap.qg.ab._kdf
                                field_1376: number;
                                // 780 obf: bootstrap.qg.ab.level
                                level: number;
                                // 780 obf: bootstrap.qg.ab.width
                                width: number;
                                // 780 obf: bootstrap.qg.ab.length
                                length: number;
                                // 780 obf: bootstrap.qg.ab._jf
                                field_1368: number;
                                // 780 obf: bootstrap.qg.ab.maxDistance
                                maxDistance: number;
                                // 780 obf: bootstrap.qg.ab._kdh
                                field_1199: boolean;
                                // 780 obf: bootstrap.qg.ab._kdj
                                field_1379: unknown[];
                                // 780 obf: bootstrap.qg.ab._kdk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1145(method_4383, var8);
            } else if (arg6 === SoundShape.field_1372) {
                const var9: {
                    // 780 obf: bootstrap.qg.ab._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.ab._kdd
                    field_1375: number;
                    // 780 obf: bootstrap.qg.ab._kde
                    field_1377: number;
                    // 780 obf: bootstrap.qg.ab._kdf
                    field_1376: number;
                    // 780 obf: bootstrap.qg.ab.level
                    level: number;
                    // 780 obf: bootstrap.qg.ab.width
                    width: number;
                    // 780 obf: bootstrap.qg.ab.length
                    length: number;
                    // 780 obf: bootstrap.qg.ab._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.ab.maxDistance
                    maxDistance: number;
                    // 780 obf: bootstrap.qg.ab._kdh
                    field_1199: boolean;
                    // 780 obf: bootstrap.qg.ab._kdj
                    field_1379: unknown[];
                    // 780 obf: bootstrap.qg.ab._kdk
                    field_1385: boolean;
                } = new (
                    method_4381 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 780 obf: bootstrap.qg.ab._kcx
                        field_1380: unknown;
                        // 780 obf: bootstrap.qg.ab._kdd
                        field_1375: number;
                        // 780 obf: bootstrap.qg.ab._kde
                        field_1377: number;
                        // 780 obf: bootstrap.qg.ab._kdf
                        field_1376: number;
                        // 780 obf: bootstrap.qg.ab.level
                        level: number;
                        // 780 obf: bootstrap.qg.ab.width
                        width: number;
                        // 780 obf: bootstrap.qg.ab.length
                        length: number;
                        // 780 obf: bootstrap.qg.ab._jf
                        field_1368: number;
                        // 780 obf: bootstrap.qg.ab.maxDistance
                        maxDistance: number;
                        // 780 obf: bootstrap.qg.ab._kdh
                        field_1199: boolean;
                        // 780 obf: bootstrap.qg.ab._kdj
                        field_1379: unknown[];
                        // 780 obf: bootstrap.qg.ab._kdk
                        field_1385: boolean;
                    }) &
                        typeof method_4381
                )(var3, arg8, arg9, arg7);
                var9.field_1385 = false;
                var9.field_1199 = false;
                (
                    var3 as typeof var3 & {
                        method_1145: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 780 obf: bootstrap._tgt
                                    field_1194: unknown;

                                    // 780 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 780 obf: bootstrap._kdd
                                    field_1375: number;
                                    // 780 obf: bootstrap._kdf
                                    field_1376: number;
                                    // 780 obf: bootstrap._kde
                                    field_1377: unknown;
                                    // 780 obf: bootstrap._jf
                                    field_1368: number;
                                    // 780 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 780 obf: bootstrap.width
                                    width: number;
                                    // 780 obf: bootstrap.length
                                    length: number;

                                    // 780 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 780 obf: bootstrap._jpq
                                    method_1146: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 780 obf: bootstrap._joj
                                    field_1205: number;
                                    // 780 obf: bootstrap._kds
                                    field_1378: Float32Array;
                                    // 780 obf: bootstrap.level
                                    level: unknown;
                                    // 780 obf: bootstrap._tgv
                                    field_1195: boolean;
                                    // 780 obf: bootstrap._tgx
                                    field_1196: number;
                                    // 780 obf: bootstrap._tgy
                                    field_1197: number;

                                    // 780 obf: bootstrap._jpf
                                    method_1148: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 780 obf: bootstrap._tha
                                    field_1198: unknown;
                                    // 780 obf: bootstrap._kdj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 780 obf: bootstrap.qg.ab._kcx
                                field_1380: unknown;
                                // 780 obf: bootstrap.qg.ab._kdd
                                field_1375: number;
                                // 780 obf: bootstrap.qg.ab._kde
                                field_1377: number;
                                // 780 obf: bootstrap.qg.ab._kdf
                                field_1376: number;
                                // 780 obf: bootstrap.qg.ab.level
                                level: number;
                                // 780 obf: bootstrap.qg.ab.width
                                width: number;
                                // 780 obf: bootstrap.qg.ab.length
                                length: number;
                                // 780 obf: bootstrap.qg.ab._jf
                                field_1368: number;
                                // 780 obf: bootstrap.qg.ab.maxDistance
                                maxDistance: number;
                                // 780 obf: bootstrap.qg.ab._kdh
                                field_1199: boolean;
                                // 780 obf: bootstrap.qg.ab._kdj
                                field_1379: unknown[];
                                // 780 obf: bootstrap.qg.ab._kdk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1145(method_4382, var9);
            }
        }
        (var3 as typeof var3 & { method_1134: (arg0: number) => void }).method_1134(arg3 / 255);
        (var3 as typeof var3 & { method_1191: (arg0: number) => void }).method_1191(arg10 / 255);
        (var3 as typeof var3 & { method_1187: (arg0: boolean, arg1: number) => void }).method_1187(arg2 !== 0, arg2);
        (
            var3 as typeof var3 & {
                method_1189: (arg0: {
                    // 780 obf: bootstrap.qg.c._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.c._kcy
                    field_1390: {
                        method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1363: (
                            arg0: undefined,
                            arg1?:
                                | {
                                      field_1374: undefined;
                                      method_1192: (arg0: {
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_7: unknown;
                                          addBuss: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
                                          method_1126: unknown;
                                          method_452: unknown;
                                          method_1378: unknown;
                                          method_1379: unknown;
                                          method_1380: unknown;
                                          method_1381: unknown;
                                          method_1382: unknown;
                                          method_1383: unknown;
                                          method_1384: unknown;
                                          method_1385: unknown;
                                          method_1386: unknown;
                                          method_1387: unknown;
                                          method_1388: unknown;
                                          method_1389: unknown;
                                          method_1390: unknown;
                                          method_1391: unknown;
                                          method_1392: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1190: () => { type: unknown };
                                      method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                      start: () => void;
                                      method_1183: () => number;
                                      method_1136: () => void;
                                      method_1196: () => void;
                                      method_1124: () => void;
                                      method_1197: () => void;
                                      method_1195: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1364: (arg0: unknown) => undefined;
                        method_1365: (arg0: unknown) => undefined;
                        method_1366: (arg0: unknown) => undefined;
                        method_1367: () => void;
                        method_1368: (arg0: boolean) => void;
                        method_1369: () => void;
                        method_1370: () => void;
                        method_1371: () => void;
                        method_1372: () => void;
                        method_1373: () => void;
                        method_1374: () => void;
                        method_1375: () => void;
                        method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1376: (arg0: unknown, arg1: number) => void;
                        method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1126: (arg0?: unknown) => void;
                        method_452: (
                            arg0: {
                                // 780 obf: bootstrap._ji
                                ready: () => unknown;

                                // 780 obf: bootstrap._khb
                                method_1308: (arg0: Float32Array) => void;

                                // 780 obf: bootstrap._kha
                                method_1307: (arg0: Float32Array) => void;

                                // 780 obf: bootstrap._khm
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1378: (arg0: number, arg1?: boolean) => void;
                        method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                        method_1380: (arg0?: {
                            method_1190: () => { is3D: unknown; maxDistance: unknown };
                            method_842: () => unknown;
                            field_1374: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1381: (arg0: number) => void;
                        method_1382: (arg0: boolean) => void;
                        method_1383: (arg0: boolean) => undefined;
                        method_1384: (arg0?: number[]) => undefined;
                        method_1385: (arg0: number) => undefined;
                        method_1386: (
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
                        method_1387: (arg0: number, arg1: number) => undefined;
                        method_1388: (arg0: number, arg1?: number) => undefined;
                        method_1389: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1364: (arg0: unknown) => unknown;
                                method_1365: (arg0: unknown) => unknown;
                                method_1366: (arg0: unknown) => unknown;
                                method_1367: () => unknown;
                                method_1368: (arg0: unknown) => unknown;
                                method_1369: () => unknown;
                                method_1370: () => unknown;
                                method_1371: () => unknown;
                                method_1372: () => unknown;
                                method_1373: () => unknown;
                                method_1374: () => unknown;
                                method_1375: () => unknown;
                                method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1376: (arg0: unknown, arg1: unknown) => unknown;
                                method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1126: (arg0?: unknown) => unknown;
                                method_452: (arg0: unknown, arg1: unknown) => unknown;
                                method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1379: (arg0?: unknown) => unknown;
                                method_1380: (arg0?: unknown) => unknown;
                                method_1381: (arg0: unknown) => unknown;
                                method_1382: (arg0: unknown) => unknown;
                                method_1383: (arg0: unknown) => unknown;
                                method_1384: (arg0?: unknown) => unknown;
                                method_1385: (arg0: unknown) => unknown;
                                method_1386: (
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
                                method_1387: (arg0: unknown, arg1: unknown) => unknown;
                                method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1389: (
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
                                    arg10?: unknown,
                                    arg11?: unknown
                                ) => unknown;
                                method_1390: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5?: unknown,
                                    arg6?: unknown,
                                    arg7?: unknown,
                                    arg8?: unknown,
                                    arg9?: unknown
                                ) => unknown;
                                method_1391: (arg0: unknown) => unknown;
                                method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number,
                            arg11?: undefined
                        ) => undefined;
                        method_1390: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5?: number,
                            arg6?: SoundBounds,
                            arg7?: number[],
                            arg8?: number,
                            arg9?: number
                        ) => undefined;
                        method_1391: (
                            arg0:
                                | {
                                      method_1192: (arg0: {
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_7: unknown;
                                          addBuss: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
                                          method_1126: unknown;
                                          method_452: unknown;
                                          method_1378: unknown;
                                          method_1379: unknown;
                                          method_1380: unknown;
                                          method_1381: unknown;
                                          method_1382: unknown;
                                          method_1383: unknown;
                                          method_1384: unknown;
                                          method_1385: unknown;
                                          method_1386: unknown;
                                          method_1387: unknown;
                                          method_1388: unknown;
                                          method_1389: unknown;
                                          method_1390: unknown;
                                          method_1391: unknown;
                                          method_1392: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1190: () => { type: unknown };
                                      method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                      field_1374: undefined;
                                      start: () => void;
                                      method_1183: () => number;
                                      method_1136: () => void;
                                      method_1196: () => void;
                                      method_1124: () => void;
                                      method_1197: () => void;
                                      method_1195: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 780 obf: bootstrap.qg.c.type
                    type: unknown;
                    // 780 obf: bootstrap.qg.c._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1189(
            new (
                method_4400 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 780 obf: bootstrap.qg.c._kcx
                    field_1380: unknown;
                    // 780 obf: bootstrap.qg.c._kcy
                    field_1390: {
                        method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1363: (
                            arg0: undefined,
                            arg1?:
                                | {
                                      field_1374: undefined;
                                      method_1192: (arg0: {
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_7: unknown;
                                          addBuss: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
                                          method_1126: unknown;
                                          method_452: unknown;
                                          method_1378: unknown;
                                          method_1379: unknown;
                                          method_1380: unknown;
                                          method_1381: unknown;
                                          method_1382: unknown;
                                          method_1383: unknown;
                                          method_1384: unknown;
                                          method_1385: unknown;
                                          method_1386: unknown;
                                          method_1387: unknown;
                                          method_1388: unknown;
                                          method_1389: unknown;
                                          method_1390: unknown;
                                          method_1391: unknown;
                                          method_1392: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1190: () => { type: unknown };
                                      method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                      start: () => void;
                                      method_1183: () => number;
                                      method_1136: () => void;
                                      method_1196: () => void;
                                      method_1124: () => void;
                                      method_1197: () => void;
                                      method_1195: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1364: (arg0: unknown) => undefined;
                        method_1365: (arg0: unknown) => undefined;
                        method_1366: (arg0: unknown) => undefined;
                        method_1367: () => void;
                        method_1368: (arg0: boolean) => void;
                        method_1369: () => void;
                        method_1370: () => void;
                        method_1371: () => void;
                        method_1372: () => void;
                        method_1373: () => void;
                        method_1374: () => void;
                        method_1375: () => void;
                        method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1376: (arg0: unknown, arg1: number) => void;
                        method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1126: (arg0?: unknown) => void;
                        method_452: (
                            arg0: {
                                // 780 obf: bootstrap._ji
                                ready: () => unknown;

                                // 780 obf: bootstrap._khb
                                method_1308: (arg0: Float32Array) => void;

                                // 780 obf: bootstrap._kha
                                method_1307: (arg0: Float32Array) => void;

                                // 780 obf: bootstrap._khm
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1378: (arg0: number, arg1?: boolean) => void;
                        method_1379: (arg0?: { method_1190: () => { type: unknown }; method_1136: () => void }) => undefined;
                        method_1380: (arg0?: {
                            method_1190: () => { is3D: unknown; maxDistance: unknown };
                            method_842: () => unknown;
                            field_1374: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1381: (arg0: number) => void;
                        method_1382: (arg0: boolean) => void;
                        method_1383: (arg0: boolean) => undefined;
                        method_1384: (arg0?: number[]) => undefined;
                        method_1385: (arg0: number) => undefined;
                        method_1386: (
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
                        method_1387: (arg0: number, arg1: number) => undefined;
                        method_1388: (arg0: number, arg1?: number) => undefined;
                        method_1389: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1362: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1363: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1364: (arg0: unknown) => unknown;
                                method_1365: (arg0: unknown) => unknown;
                                method_1366: (arg0: unknown) => unknown;
                                method_1367: () => unknown;
                                method_1368: (arg0: unknown) => unknown;
                                method_1369: () => unknown;
                                method_1370: () => unknown;
                                method_1371: () => unknown;
                                method_1372: () => unknown;
                                method_1373: () => unknown;
                                method_1374: () => unknown;
                                method_1375: () => unknown;
                                method_7: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1376: (arg0: unknown, arg1: unknown) => unknown;
                                method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1126: (arg0?: unknown) => unknown;
                                method_452: (arg0: unknown, arg1: unknown) => unknown;
                                method_1378: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1379: (arg0?: unknown) => unknown;
                                method_1380: (arg0?: unknown) => unknown;
                                method_1381: (arg0: unknown) => unknown;
                                method_1382: (arg0: unknown) => unknown;
                                method_1383: (arg0: unknown) => unknown;
                                method_1384: (arg0?: unknown) => unknown;
                                method_1385: (arg0: unknown) => unknown;
                                method_1386: (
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
                                method_1387: (arg0: unknown, arg1: unknown) => unknown;
                                method_1388: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1389: (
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
                                    arg10?: unknown,
                                    arg11?: unknown
                                ) => unknown;
                                method_1390: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: unknown,
                                    arg3: unknown,
                                    arg4: unknown,
                                    arg5?: unknown,
                                    arg6?: unknown,
                                    arg7?: unknown,
                                    arg8?: unknown,
                                    arg9?: unknown
                                ) => unknown;
                                method_1391: (arg0: unknown) => unknown;
                                method_1392: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number,
                            arg11?: undefined
                        ) => undefined;
                        method_1390: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5?: number,
                            arg6?: SoundBounds,
                            arg7?: number[],
                            arg8?: number,
                            arg9?: number
                        ) => undefined;
                        method_1391: (
                            arg0:
                                | {
                                      method_1192: (arg0: {
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_7: unknown;
                                          addBuss: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
                                          method_1126: unknown;
                                          method_452: unknown;
                                          method_1378: unknown;
                                          method_1379: unknown;
                                          method_1380: unknown;
                                          method_1381: unknown;
                                          method_1382: unknown;
                                          method_1383: unknown;
                                          method_1384: unknown;
                                          method_1385: unknown;
                                          method_1386: unknown;
                                          method_1387: unknown;
                                          method_1388: unknown;
                                          method_1389: unknown;
                                          method_1390: unknown;
                                          method_1391: unknown;
                                          method_1392: unknown;
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1190: () => { type: unknown };
                                      method_1138: () => { method_1200: unknown } | { method_1184: unknown };
                                      field_1374: undefined;
                                      start: () => void;
                                      method_1183: () => number;
                                      method_1136: () => void;
                                      method_1196: () => void;
                                      method_1124: () => void;
                                      method_1197: () => void;
                                      method_1195: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 780 obf: bootstrap.qg.c.type
                    type: unknown;
                    // 780 obf: bootstrap.qg.c._jf
                    field_1368: number;
                    // 780 obf: bootstrap.qg.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4400
            )(var3, arg0, arg7)
        );
        if (arg11 !== undefined) {
            (
                SoundSystem.method_1363 as ((arg0: typeof arg11, arg1: typeof var3) => ReturnType<typeof SoundSystem.method_1363>) &
                    typeof SoundSystem.method_1363
            )(arg11, var3);
        }
        return var3;
    }

    // 780 obf: bootstrap.qg._kdr
    static method_1390(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5?: number,
        arg6?: SoundBounds,
        arg7?: number[],
        arg8?: number,
        arg9?: number
    ): undefined {
        if (!field_5054) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1389 as ((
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
                arg10: typeof arg9,
                arg11: undefined
            ) => { method_1183: () => number } | undefined) &
                typeof SoundSystem.method_1389
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9, undefined);
        if (var1 !== null && var1 !== undefined) {
            (method_4384 as ((arg0: typeof var1) => void) & typeof method_4384)(var1);
            (var1 as typeof var1 & { start: () => void }).start();
        }
    }

    // 780 obf: bootstrap.qg._kec
    static readonly method_1391: (
        arg0:
            | {
                  // 780 obf: bootstrap._pji
                  method_1192: (arg0: {
                      method_1362: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1363: (
                          arg0: undefined,
                          arg1?:
                              | {
                                    field_1374: undefined;
                                    method_1192: unknown;
                                    method_1190: () => unknown;
                                    method_1138: () => unknown;
                                    start: () => unknown;
                                    method_1183: () => unknown;
                                    method_1136: () => unknown;
                                    method_1196: () => unknown;
                                    method_1124: () => unknown;
                                    method_1197: () => unknown;
                                    method_1195: () => unknown;
                                }
                              | undefined
                      ) => undefined;
                      method_1364: (arg0: unknown) => undefined;
                      method_1365: (arg0: unknown) => undefined;
                      method_1366: (arg0: unknown) => undefined;
                      method_1367: () => void;
                      method_1368: (arg0: boolean) => void;
                      method_1369: () => void;
                      method_1370: () => void;
                      method_1371: () => void;
                      method_1372: () => void;
                      method_1373: () => void;
                      method_1374: () => void;
                      method_1375: () => void;
                      method_7: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1376: (arg0: unknown, arg1: number) => void;
                      method_1377: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1126: (arg0?: unknown) => void;
                      method_452: (
                          arg0: {
                              ready: () => unknown;
                              method_1308: (arg0: unknown) => unknown;
                              method_1307: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1378: (arg0: number, arg1?: boolean) => void;
                      method_1379: (arg0?: SoundInstance) => undefined;
                      method_1380: (arg0?: {
                          method_1190: () => unknown;
                          method_842: () => unknown;
                          field_1374: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1381: (arg0: number) => void;
                      method_1382: (arg0: boolean) => void;
                      method_1383: (arg0: boolean) => undefined;
                      method_1384: (arg0?: number[]) => undefined;
                      method_1385: (arg0: number) => undefined;
                      method_1386: (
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
                      method_1387: (arg0: number, arg1: number) => undefined;
                      method_1388: (arg0: number, arg1?: number) => undefined;
                      method_1389: (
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
                          arg10?: number,
                          arg11?: undefined
                      ) => undefined;
                      method_1390: (
                          arg0: unknown,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5?: number,
                          arg6?: SoundBounds,
                          arg7?: number[],
                          arg8?: number,
                          arg9?: number
                      ) => undefined;
                      method_1391: (arg0: unknown) => undefined;
                      method_1392: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                  }) => void;

                  // 780 obf: bootstrap._pjd
                  method_1190: () => { type: number };

                  // 780 obf: bootstrap._pis
                  method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
                  // 780 obf: bootstrap._kbf
                  field_1374: undefined;

                  // 780 obf: bootstrap.start
                  start: () => void;

                  // 780 obf: bootstrap._btw
                  method_1183: () => number;

                  // 780 obf: bootstrap._pjq
                  method_1136: () => void;

                  // 780 obf: bootstrap._pjr
                  method_1196: () => void;

                  // 780 obf: bootstrap._bue
                  method_1124: () => void;

                  // 780 obf: bootstrap._pjt
                  method_1197: () => void;

                  // 780 obf: bootstrap._pjo
                  method_1195: () => unknown;
              }
            | undefined
    ) => void = method_4384;

    // 780 obf: bootstrap.qg._ked
    static method_1392(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5054) {
            return;
        }
        let var1:
            | typeof field_5071
            | (
                  | {
                        method_1190: () => { type: number };
                        method_1138: () => { method_1200: () => unknown } | { method_1200: () => number } | { method_1184: () => boolean };
                        field_1374: undefined;
                        start: () => void;
                        method_1183: () => number;
                        method_1136: () => void;
                        method_1196: () => void;
                        method_1124: () => void;
                        method_1197: () => void;
                        method_1195: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5070;
        } else {
            var1 = field_5071;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1183();
            const var5 = (
                var3 as {
                    method_1183: () => number;
                    method_1137: (arg0: { method_1199: () => { method_1183: unknown } }) => void;
                    method_1190: () => {
                        type: number;
                        field_1368: unknown;
                        maxDistance: number;
                        field_1386: ModelRT7;
                        field_1387: Float32Array;
                        field_1109: Float32Array;
                        field_1110: Float32Array;
                        boxWidth: number;
                        boxLength: number;
                        field_1388: ModelRT7;
                        field_1389: Float32Array;
                    };
                    method_1132: () => unknown;
                    method_1186: () => boolean;
                    method_842: () => unknown;
                } & { method_1195: () => unknown }
            ).method_1195();
            const var6 = SoundManager.method_1208(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as {
                        method_1183: () => number;
                        method_1137: (arg0: { method_1199: () => { method_1183: unknown } }) => void;
                        method_1190: () => {
                            type: number;
                            field_1368: unknown;
                            maxDistance: number;
                            field_1386: ModelRT7;
                            field_1387: Float32Array;
                            field_1109: Float32Array;
                            field_1110: Float32Array;
                            boxWidth: number;
                            boxLength: number;
                            field_1388: ModelRT7;
                            field_1389: Float32Array;
                        };
                        method_1132: () => unknown;
                        method_1186: () => boolean;
                        method_842: () => unknown;
                    } & { method_1136: (arg0: number) => void }
                ).method_1136(0.15);
            }
        }
    }

    // 780 obf: bootstrap.qg._ij
    static mainDraw(arg0: unknown, arg1: Float32Array | number[], arg2: unknown): undefined {
        if (!field_5054) {
            return;
        }
        if (!field_5044) {
            return;
        }
        {
            return;
        }
        for (let var1 = 0; var1 < field_5071.length; var1++) {
            const var2 = field_5071[var1];
            if (var2.method_1183() !== SoundInstanceState.PLAYING || var2.method_1183() !== SoundInstanceState.field_1208) {
                continue;
            }
            const var3 = var2.method_1190();
            if (var3.type === SoundType.field_1172 && field_5048 === true) {
                if (var2.method_1132()) {
                    method_4386(var2, 38740538, arg1, var3, arg2, arg0);
                }
            }
            if (var3.type === SoundType.field_1173 && field_5049 === true) {
                method_4386(var2, 38740538, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1177 && var2.method_1186() === true && field_5052 === true) {
                method_4385(var2, 20967482, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1175 && var2.method_1186() === true && field_5050 === true) {
                method_4385(var2, 20909882, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1176 && var2.method_1186() === true && field_5051 === true) {
                method_4385(var2, 19988282, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1174 && var2.method_1186() === true && (globalThis as typeof globalThis & { debugDrawSoundAnimations: boolean }).debugDrawSoundAnimations === true) {
                method_4385(var2, 20971322, arg1, var3, arg2, arg0);
            } else if ((var3.type === SoundType.field_1171 || var3.type === SoundType.field_1179 || var3.type === SoundType.field_1178) && var2.method_1186() === true && field_5047 === true) {
                method_4385(var2, 0xff3f003a, arg1, var3, arg2, arg0);
            }
        }
    }
}

// 780 obf: bootstrap.qg.I
method_4385 = (arg0, arg1: number, arg2: unknown, arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.field_1368;
    const var3 = arg3.maxDistance;
    let var4 = arg3.field_1386;
    if (var4 === undefined) {
        arg3.field_1387 = vec3.create();
        vec3.set(arg0.method_842() as unknown[], arg3.field_1387);
        const var5 = new CreateCylinder({
            field_1182: 50,
            materialRgba: arg1
        });
        const var6 = var5.method_887();
        var4 = new ModelRT7(undefined, var6, RT7Core);
        arg3.field_1386 = var4;
        arg3.field_1109 = mat4.create();
        const var7 = mat4.create();
        const var8 = mat4.create();
        mat4.translate(var7, [arg3.field_1387[0], 0, arg3.field_1387[2]]);
        mat4.scale(var8, [arg3.maxDistance * MapConstants.field_937, 6e3, arg3.maxDistance * MapConstants.field_937]);
        mat4.method_24(var7, var8, arg3.field_1109);
    }
    if (arg3.field_1110 === undefined) {
        arg3.field_1110 = mat3_.create();
    }
    mat4.method_41(arg3.field_1109, arg3.field_1110);
    (
        var4.method_768 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2: Float32Array<ArrayBufferLike>,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_768
    )(arg4, arg5, arg3.field_1109, arg3.field_1110, null);
};

// 780 obf: bootstrap.qg.M
method_4386 = (arg0, arg1: number, arg2: Float32Array | number[], arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.boxWidth === undefined ? arg3.maxDistance : arg3.boxWidth;
    const var3 = arg3.boxLength === undefined ? arg3.maxDistance : arg3.boxLength;
    let var4 = arg3.field_1388;
    if (var4 === undefined) {
        arg3.field_1389 = vec3.create(arg0.method_842() as number[] | undefined);
        arg3.field_1389[1] += var1 * 0.5;
        const var5 = new CreateCube({
            position: arg3.field_1389,
            size: [var2 * MapConstants.field_937, var1, var3 * MapConstants.field_937],
            materialRgba: arg1
        });
        var4 = new ModelRT7(undefined, var5.method_887(), RT7Core);
        arg3.field_1388 = var4;
    }
    if (arg3.field_1110 === undefined) {
        arg3.field_1110 = mat3_.create();
    }
    mat4.method_41(arg2, arg3.field_1110);
    (
        var4.method_768 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2_2: typeof arg2,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_768
    )(arg4, arg5, arg2, arg3.field_1110, null);
};

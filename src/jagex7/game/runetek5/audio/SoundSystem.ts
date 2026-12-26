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

// 789 obf: bootstrap.yb.Z

// 789 obf: bootstrap.yb.Z

// 789 obf: bootstrap.yb.c

// 789 obf: bootstrap.yb.c

// 789 obf: bootstrap.yb.K
let method_4494: (arg0: unknown) => boolean;
// 789 obf: bootstrap.yb.Z
let method_4495: {
    // 789 obf: bootstrap.yb.Z.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 789 obf: bootstrap.yb.Z._kgw
        field_1380: unknown;
        // 789 obf: bootstrap.yb.Z._khd
        field_1375: number;
        // 789 obf: bootstrap.yb.Z._khe
        field_1377: number;
        // 789 obf: bootstrap.yb.Z._khg
        field_1376: number;
        // 789 obf: bootstrap.yb.Z.level
        level: number;
        // 789 obf: bootstrap.yb.Z.width
        width: number;
        // 789 obf: bootstrap.yb.Z.length
        length: number;
        // 789 obf: bootstrap.yb.Z._jq
        field_1342: number;
        // 789 obf: bootstrap.yb.Z.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap.yb.Z._khi
        field_1317: boolean;
        // 789 obf: bootstrap.yb.Z._khj
        field_1379: unknown[];
        // 789 obf: bootstrap.yb.Z._khk
        field_1385: boolean;
    };

    // 789 obf: bootstrap.yb.Z.<init>
    (
        this: {
            // 789 obf: bootstrap.yb.Z._kgw
            field_1380: unknown;
            // 789 obf: bootstrap.yb.Z._khd
            field_1375: number;
            // 789 obf: bootstrap.yb.Z._khe
            field_1377: number;
            // 789 obf: bootstrap.yb.Z._khg
            field_1376: number;
            // 789 obf: bootstrap.yb.Z.level
            level: number;
            // 789 obf: bootstrap.yb.Z.width
            width: number;
            // 789 obf: bootstrap.yb.Z.length
            length: number;
            // 789 obf: bootstrap.yb.Z._jq
            field_1342: number;
            // 789 obf: bootstrap.yb.Z.maxDistance
            maxDistance: number;
            // 789 obf: bootstrap.yb.Z._khi
            field_1317: boolean;
            // 789 obf: bootstrap.yb.Z._khj
            field_1379: unknown[];
            // 789 obf: bootstrap.yb.Z._khk
            field_1385: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 789 mapped synthetic member
    prototype: object;
};
// 789 obf: bootstrap.yb.f
let method_4496: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._ttc
        field_1312: unknown;

        // 789 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;
        // 789 obf: bootstrap._khd
        field_1375: number;
        // 789 obf: bootstrap._khg
        field_1376: number;
        // 789 obf: bootstrap._khe
        field_1377: unknown;
        // 789 obf: bootstrap._jq
        field_1342: number;
        // 789 obf: bootstrap.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.length
        length: number;

        // 789 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 789 obf: bootstrap._jso
        method_1272: (arg0: unknown, arg1: number[], arg2: unknown) => void;
        // 789 obf: bootstrap._jrf
        field_1320: number;
        // 789 obf: bootstrap._khq
        field_1378: Float32Array;
        // 789 obf: bootstrap.level
        level: unknown;
        // 789 obf: bootstrap._tte
        field_1313: boolean;
        // 789 obf: bootstrap._ttf
        field_1314: number;
        // 789 obf: bootstrap._tth
        field_1315: number;

        // 789 obf: bootstrap._jse
        method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 789 obf: bootstrap._tti
        field_1316: unknown;
        // 789 obf: bootstrap._khj
        field_1379: number[];
    }
) => void;
// 789 obf: bootstrap.yb.a
let method_4497: (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._kgw
        field_1380: { method_1216: () => { type: number } };
        // 789 obf: bootstrap._ttc
        field_1312: unknown;

        // 789 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: unknown) => void;

        // 789 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;

        // 789 obf: bootstrap._jso
        method_1272: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        // 789 obf: bootstrap._jq
        field_1342: unknown;
        // 789 obf: bootstrap.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap._jrf
        field_1320: number;
        // 789 obf: bootstrap._khr
        field_1381: Float32Array;
        // 789 obf: bootstrap._kht
        field_1382: Float32Array;
        // 789 obf: bootstrap._khv
        field_1383: Float32Array;
        // 789 obf: bootstrap._khx
        field_1384: Float32Array;
        // 789 obf: bootstrap.level
        level: unknown;
        // 789 obf: bootstrap._tte
        field_1313: boolean;
        // 789 obf: bootstrap._ttf
        field_1314: number;
        // 789 obf: bootstrap._tth
        field_1315: number;

        // 789 obf: bootstrap._jse
        method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 789 obf: bootstrap._tti
        field_1316: unknown;
        // 789 obf: bootstrap._khk
        field_1385: boolean;

        // 789 obf: bootstrap._jsc
        method_1273: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 789 obf: bootstrap._khj
        field_1379: number[];
    }
) => void;
// 789 obf: bootstrap.yb.x
let method_4498: (
    arg0:
        | {
              // 789 obf: bootstrap._pqk
              method_1219: (arg0: {
                  method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1358: (
                      arg0: unknown,
                      arg1: {
                          field_1374: unknown;
                          method_1231: (arg0: unknown, arg1: unknown) => unknown;
                          method_1219: unknown;
                          method_1216: () => unknown;
                          method_1208: () => unknown;
                          method_1232: () => unknown;
                          start: () => unknown;
                          method_1206: () => unknown;
                          method_1225: () => unknown;
                          method_1227: () => unknown;
                          method_1233: () => unknown;
                          method_1234: () => unknown;
                          method_1086: () => unknown;
                          method_1228: () => unknown;
                          method_1222: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1359: (arg0: unknown) => undefined;
                  method_1360: (arg0: unknown) => undefined;
                  method_1361: (arg0: unknown) => undefined;
                  method_1362: () => void;
                  method_1363: (arg0: boolean) => void;
                  method_1364: () => void;
                  method_1365: () => void;
                  method_1366: () => void;
                  method_1367: () => void;
                  method_1368: () => void;
                  method_1369: () => void;
                  method_1370: () => void;
                  method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1371: (arg0: unknown, arg1: number) => void;
                  method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1088: (arg0?: unknown) => void;
                  method_138: (
                      arg0: {
                          ready: () => unknown;
                          method_564: (arg0: unknown) => unknown;
                          method_563: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1373: (arg0: number, arg1?: boolean) => void;
                  method_1374: (arg0?: SoundInstance) => undefined;
                  method_1375: (arg0?: {
                      method_1216: () => unknown;
                      method_573: () => unknown;
                      field_1374: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1376: (arg0: number) => void;
                  method_1377: (arg0: boolean) => void;
                  method_1378: (arg0: boolean) => undefined;
                  method_1379: (arg0?: number[]) => undefined;
                  method_1380: (arg0: number) => undefined;
                  method_1381: (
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
                  method_1382: (arg0: number, arg1: number) => undefined;
                  method_1383: (arg0: number, arg1?: number) => undefined;
                  method_1384: (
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
                  method_1385: (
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
                  method_1386: (arg0: unknown) => undefined;
                  method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 789 obf: bootstrap._pqf
              method_1216: () => { type: number };

              // 789 obf: bootstrap._ppu
              method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };
              // 789 obf: bootstrap._kfa
              field_1374: unknown;

              // 789 obf: bootstrap._prd
              method_1232: () => unknown;

              // 789 obf: bootstrap.start
              start: () => void;

              // 789 obf: bootstrap._bua
              method_1206: () => number;

              // 789 obf: bootstrap._pqs
              method_1225: () => void;

              // 789 obf: bootstrap._pqw
              method_1227: () => void;

              // 789 obf: bootstrap._prf
              method_1233: () => void;

              // 789 obf: bootstrap._prh
              method_1234: () => void;

              // 789 obf: bootstrap._buh
              method_1086: () => void;

              // 789 obf: bootstrap._pqy
              method_1228: () => void;

              // 789 obf: bootstrap._pqp
              method_1222: () => unknown;
          }
        | undefined
) => void;
// 789 obf: bootstrap.yb.H
let method_4499: (
    arg0: {
        // 789 obf: bootstrap._bct
        method_573: () => unknown;
    },
    arg1: number,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._jq
        field_1342: unknown;
        // 789 obf: bootstrap.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap._kie
        field_1386: ModelRT7;
        // 789 obf: bootstrap._kic
        field_1387: Float32Array;
        // 789 obf: bootstrap._bqp
        field_888: Float32Array;
        // 789 obf: bootstrap._bqq
        field_1070: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;
// 789 obf: bootstrap.yb.P
let method_4500: (
    arg0: {
        // 789 obf: bootstrap._bct
        method_573: () => unknown;
    },
    arg1: number,
    arg2: Float32Array | number[],
    arg3: {
        // 789 obf: bootstrap.boxWidth
        boxWidth: number;
        // 789 obf: bootstrap.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap.boxLength
        boxLength: number;
        // 789 obf: bootstrap._kig
        field_1388: ModelRT7;
        // 789 obf: bootstrap._kif
        field_1389: Float32Array;
        // 789 obf: bootstrap._bqq
        field_1070: Float32Array;
    },
    arg4: unknown,
    arg5: unknown
) => void;

// Candidate method: _bi = init
// Candidate method: _kfc = startGroup
// Candidate method: _kfd = stopGroup
// Candidate method: _kfu = setMixBussLevel
// Candidate method: _kgz = preloadSong
// Candidate method: _khb = stopSong
// Candidate method: _khc = playJingle
// Candidate method: _kho = playSound
// Candidate method: _ph = service

// 789 obf: bootstrap.yb.M
let field_5162 = false;
// 789 obf: bootstrap.yb.R
let field_5163 = true;
// 789 obf: bootstrap.yb.A
let field_5164 = false;
// 789 obf: bootstrap.yb.D
let field_5165 = false;
// 789 obf: bootstrap.yb.u
let field_5166 = false;
// 789 obf: bootstrap.yb.j
let field_5167 = false;
// 789 obf: bootstrap.yb.k
let field_5168 = false;
// 789 obf: bootstrap.yb.g
let field_5169 = false;
// 789 obf: bootstrap.yb.ab
let field_5170 = false;
// 789 obf: bootstrap.yb.aj
let field_5171 = false;
// 789 obf: bootstrap.yb.J
let field_5172 = false;
// 789 obf: bootstrap.yb.I
let method_4501: (arg0: unknown) => unknown;
// 789 obf: bootstrap.yb.O
let method_4502: (arg0: unknown) => unknown;
// 789 obf: bootstrap.yb.U
const field_5173: unknown[] = [];
// 789 obf: bootstrap.yb.i
let field_5174 = false;
// 789 obf: bootstrap.yb.m
let field_5175: { method_1206: () => number } | undefined;
// 789 obf: bootstrap.yb.T
let field_5176: number;
// 789 obf: bootstrap.yb.ac
let field_5177: number;
// 789 obf: bootstrap.yb.z
let field_5178 = 4e3;
// 789 obf: bootstrap.yb.b
let field_5179 = 2;
// 789 obf: bootstrap.yb.s
let field_5180 = 7 * MapConstants.field_101;
// 789 obf: bootstrap.yb.ah
let field_5181 = 15 * MapConstants.field_101;
// 789 obf: bootstrap.yb.X
let field_5182 = false;
// 789 obf: bootstrap.yb.N
let field_5183:
    | {
          method_1206: () => number;
          method_1208: () => { method_1245: () => unknown } | { method_1245: () => number };
          start: () => void;
          method_1225: () => void;
      }
    | null
    | undefined = null;
// 789 obf: bootstrap.yb.B
let field_5184 = false;

// 789 obf: bootstrap.yb.W
const field_5185 = new Float32Array(3);
// 789 obf: bootstrap.yb.ad
let field_5186 = 32;
// 789 obf: bootstrap.yb.G
let field_5187 = 0;
// 789 obf: bootstrap.yb.h
const field_5188: (
    | {
          method_1216: () => { type: number };
          method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };
          field_1374: unknown;
          method_1232: () => unknown;
          start: () => void;
          method_1206: () => number;
          method_1225: () => void;
          method_1227: () => void;
          method_1233: () => void;
          method_1234: () => void;
          method_1086: () => void;
          method_1228: () => void;
          method_1222: () => unknown;
      }
    | undefined
)[] = [];
// 789 obf: bootstrap.yb.y
const field_5189: {
    method_1206: () => number;
    method_1224: (arg0: { method_1244: () => { method_1206: unknown } }) => void;
    method_1216: () => {
        type: number;
        field_1342: unknown;
        maxDistance: number;
        field_1386: ModelRT7;
        field_1387: Float32Array;
        field_888: Float32Array;
        field_1070: Float32Array;
        boxWidth: number;
        boxLength: number;
        field_1388: ModelRT7;
        field_1389: Float32Array;
    };
    method_1230: () => unknown;
    method_1211: () => boolean;
    method_573: () => unknown;
}[] = [];
// 789 obf: bootstrap.yb.e
const field_5190: ({ field_1391: { method_1086: () => void; method_1245: () => number } | undefined; field_1392: boolean } | undefined)[] =
    [];
// 789 obf: bootstrap.yb.Q
let field_5191: Float32Array | undefined = undefined;
// 789 obf: bootstrap.yb.Y
let field_5192: ClientOptions;
// 789 obf: bootstrap.yb.v
let field_5193: Float32Array;
// 789 obf: bootstrap.yb.L
let field_5194:
    | {
          // 789 obf: bootstrap._gsz
          field_117: unknown;
          // 789 obf: bootstrap.level
          level: unknown;
      }
    | undefined = undefined;
// 789 obf: bootstrap.yb.r
let field_5195: Float32Array;
// 789 obf: bootstrap.yb.S
let field_5196: Float32Array;
// 789 obf: bootstrap.yb.C
let field_5197: LRUCache;
// 789 obf: bootstrap.yb.o
let field_5198 = -1;
// 789 obf: bootstrap.yb.E
let field_5199 = true;

// 789 obf: bootstrap.yb.n
const method_4503 = (): void => {
    SoundManager.addBuss(BussType.field_1323, undefined, 0.5, {
        field_1152: field_5192.field_1130,
        method_1068: field_5192.field_1130.getValue,
        field_1153: 255
    });
    SoundManager.addBuss(BussType.field_1324, undefined, 1, {
        field_1152: field_5192.field_1133,
        method_1068: field_5192.field_1133.getValue,
        field_1153: 255
    });
    SoundManager.addBuss(BussType.field_1325, undefined, 1, {
        field_1152: field_5192.field_1134,
        method_1068: field_5192.field_1134.getValue,
        field_1153: 255
    });
    SoundManager.addBuss(BussType.field_1326, undefined, 0.8, {
        field_1152: field_5192.field_1131,
        method_1068: field_5192.field_1131.getValue,
        field_1153: 255
    });
    SoundManager.addBuss(BussType.field_1327, undefined, 1, {
        field_1152: field_5192.field_1132,
        method_1068: field_5192.field_1132.getValue,
        field_1153: 255
    });
    SoundManager.addBuss(SubBussType.field_1330, BussType.field_1324, 1);
    SoundManager.addBuss(SubBussType.field_1331, BussType.field_1327, 1);
    SoundManager.addBuss(SubBussType.field_1329, BussType.field_1323, 1);
    SoundManager.addBuss(SubBussType.field_1332, BussType.field_1323, 1);
    SoundManager.addBuss(SubBussType.field_1333, BussType.field_1323, 1);
    SoundManager.addBuss(SubBussType.field_1334, BussType.field_1323, 1);
    SoundManager.addBuss(SubBussType.field_1335, BussType.field_1323, 1);
    SoundManager.addBuss(SubBussType.field_1336, BussType.field_1326, 1);
    SoundManager.addBuss(SubBussType.field_1338, SubBussType.field_1336, 1);
    SoundManager.addBuss(SubBussType.field_1337, SubBussType.field_1336, 1);
    (SoundManager.method_1089(SubBussType.field_1330) as { method_1075: (arg0: number) => void }).method_1075(0.75);
    (SoundManager.method_1089(SubBussType.field_1331) as { method_1075: (arg0: number) => void }).method_1075(0.5);
};

// 789 obf: bootstrap.yb.q
const method_4504 = (
    arg0:
        | {
              // 789 obf: bootstrap._gsz
              field_117: unknown;
          }
        | undefined,
    arg1: number[],
    arg2: number
): boolean => {
    (vec3.method_370 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5185) => number[]) & typeof vec3.method_370)(
        arg0!.field_117 as number[],
        arg1,
        field_5185
    );
    const var1 = arg2 * MapConstants.field_101;
    if ((vec3.length as ((arg0: typeof field_5185) => number) & typeof vec3.length)(field_5185) > var1) {
        return false;
    }
    return true;
};

// 789 obf: bootstrap.yb.t
const method_4505 = (arg0: { method_1244: () => { method_1206: () => number } }) => {
    for (let var1 = 0; var1 < field_5189.length; var1++) {
        const var2 = field_5189[var1];
        if (var2.method_1206() === SoundInstanceState.field_1304) {
            var2.method_1224(arg0);
            return var2;
        }
    }
    if (field_5189.length >= field_5186) {
        return undefined;
    }
    const var3 = arg0.method_1244();
    field_5189.push(
        var3 as {
            method_1206: () => number;
            method_1224: (arg0: { method_1244: () => { method_1206: unknown } }) => void;
            method_1216: () => {
                type: number;
                field_1342: unknown;
                maxDistance: number;
                field_1386: ModelRT7;
                field_1387: Float32Array;
                field_888: Float32Array;
                field_1070: Float32Array;
                boxWidth: number;
                boxLength: number;
                field_1388: ModelRT7;
                field_1389: Float32Array;
            };
            method_1230: () => unknown;
            method_1211: () => boolean;
            method_573: () => unknown;
        }
    );
    return var3;
};

// 789 obf: bootstrap.yb.K
method_4494 = (arg0: unknown): boolean => {
    const var1 = SoundManager.method_1089(arg0);
    if (var1 !== undefined) {
        return (var1 as typeof var1 & { method_1085: () => number }).method_1085() > 0.01;
    }
    return false;
};

// 789 obf: bootstrap.yb.F
const method_4506 = (arg0: number, arg1: boolean) => {
    const var1 = field_5197.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_5190.length; var2++) {
            if (field_5190[var2]!.field_1391!.method_1245() === arg0 && field_5190[var2]!.field_1392 === arg1) {
                return field_5190[var2];
            }
        }
    }
    return var1 ?? undefined;
};

// 789 obf: bootstrap.yb.ae
const method_4508 = (arg0: number) => {
    if (!field_5172) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_4509(arg0, false);
};

// 789 obf: bootstrap.yb.ag
const method_4509 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_5199) {
        return undefined;
    }
    let var1 = method_4506(arg0, arg1);
    if (var1 === undefined) {
        let var2: unknown;
        if (arg1) {
            var2 = Js5Archive.field_307;
        } else {
            var2 = Js5Archive.field_282;
        }
        var1 = SoundManager.method_1303(Js5ResourceProvider, var2, arg0, method_4510, arg1) as
            { field_1391: { method_1086: () => void; method_1245: () => number } | undefined; field_1392: boolean } | undefined;
        var1 = {
            field_1391: var1,
            field_1392: arg1
        };
        (field_5190.push as ((arg0: typeof var1) => number) & typeof field_5190.push)(var1);
    }
    return var1;
};

// 789 obf: bootstrap.yb.ai
const method_4510 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_5190.length; var1++) {
        if (field_5190[var1]!.field_1391 === arg0) {
            field_5190.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_5197.put as ((arg0: { field_1391: unknown; field_1392: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_5197.put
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

// 789 obf: bootstrap.yb.d
const method_4511 = (arg0: number, arg1: boolean): boolean => {
    for (let var1 = 0; var1 < field_5188.length; var1++) {
        if ((field_5188[var1]!.method_1208() as ({ method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean }) & { method_1245: () => number }).method_1245() === arg0 && (field_5188[var1]!.method_1208() as ({ method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean }) & { method_1207: () => boolean }).method_1207() === arg1 && field_5188[var1] !== field_5183) {
            return true;
        }
    }
    return false;
};

// 789 obf: bootstrap.yb.V
const method_4512 = (arg0: number) => {
    const var1: (
        | { method_1225: (arg0: number) => void; method_1208: () => { method_1245: () => unknown }; method_1226: (arg0: number) => void }
        | undefined
    )[] = [];
    for (let var2 = 0; var2 < field_5188.length; var2++) {
        const var3 = field_5188[var2]!.method_1216();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_5188[var2]);
        }
    }
    return var1;
};

// 789 obf: bootstrap.yb.Z
method_4495 = function initializeSoundSystemZInstance(
    this: {
        // 789 obf: bootstrap.yb.Z._kgw
        field_1380: unknown;
        // 789 obf: bootstrap.yb.Z._khd
        field_1375: number;
        // 789 obf: bootstrap.yb.Z._khe
        field_1377: number;
        // 789 obf: bootstrap.yb.Z._khg
        field_1376: number;
        // 789 obf: bootstrap.yb.Z.level
        level: number;
        // 789 obf: bootstrap.yb.Z.width
        width: number;
        // 789 obf: bootstrap.yb.Z.length
        length: number;
        // 789 obf: bootstrap.yb.Z._jq
        field_1342: number;
        // 789 obf: bootstrap.yb.Z.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap.yb.Z._khi
        field_1317: boolean;
        // 789 obf: bootstrap.yb.Z._khj
        field_1379: unknown[];
        // 789 obf: bootstrap.yb.Z._khk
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
    this.width = arg3 !== undefined ? arg3.field_1339 : 0;
    this.length = arg3 !== undefined ? arg3.field_1341 : 0;
    this.field_1342 = arg3 !== undefined ? arg3.field_1342 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_1317 = true;
    this.field_1379 = [];
    this.field_1385 = true;
} as {
    // 789 obf: bootstrap.yb.Z.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): {
        // 789 obf: bootstrap.yb.Z._kgw
        field_1380: unknown;
        // 789 obf: bootstrap.yb.Z._khd
        field_1375: number;
        // 789 obf: bootstrap.yb.Z._khe
        field_1377: number;
        // 789 obf: bootstrap.yb.Z._khg
        field_1376: number;
        // 789 obf: bootstrap.yb.Z.level
        level: number;
        // 789 obf: bootstrap.yb.Z.width
        width: number;
        // 789 obf: bootstrap.yb.Z.length
        length: number;
        // 789 obf: bootstrap.yb.Z._jq
        field_1342: number;
        // 789 obf: bootstrap.yb.Z.maxDistance
        maxDistance: number;
        // 789 obf: bootstrap.yb.Z._khi
        field_1317: boolean;
        // 789 obf: bootstrap.yb.Z._khj
        field_1379: unknown[];
        // 789 obf: bootstrap.yb.Z._khk
        field_1385: boolean;
    };

    // 789 obf: bootstrap.yb.Z.<init>
    (
        this: {
            // 789 obf: bootstrap.yb.Z._kgw
            field_1380: unknown;
            // 789 obf: bootstrap.yb.Z._khd
            field_1375: number;
            // 789 obf: bootstrap.yb.Z._khe
            field_1377: number;
            // 789 obf: bootstrap.yb.Z._khg
            field_1376: number;
            // 789 obf: bootstrap.yb.Z.level
            level: number;
            // 789 obf: bootstrap.yb.Z.width
            width: number;
            // 789 obf: bootstrap.yb.Z.length
            length: number;
            // 789 obf: bootstrap.yb.Z._jq
            field_1342: number;
            // 789 obf: bootstrap.yb.Z.maxDistance
            maxDistance: number;
            // 789 obf: bootstrap.yb.Z._khi
            field_1317: boolean;
            // 789 obf: bootstrap.yb.Z._khj
            field_1379: unknown[];
            // 789 obf: bootstrap.yb.Z._khk
            field_1385: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: SoundBounds
    ): void;
    // 789 mapped synthetic member
    prototype: object;
};

// 789 obf: bootstrap.yb.c
const method_4513 = function initializeSoundSystemCInstance(
    this: {
        // 789 obf: bootstrap.yb.c._kgw
        field_1380: unknown;
        // 789 obf: bootstrap.yb.c._kgx
        field_1390: typeof SoundSystem;
        // 789 obf: bootstrap.yb.c.type
        type: unknown;
        // 789 obf: bootstrap.yb.c._jq
        field_1342: number;
        // 789 obf: bootstrap.yb.c.maxDistance
        maxDistance: number;
    },
    arg0: SoundInstance | undefined,
    arg1: unknown,
    arg2?: SoundBounds
): void {
    this.field_1380 = arg0;
    this.field_1390 = SoundSystem;
    this.type = arg1;
    this.field_1342 = arg2 !== undefined ? arg2.field_1342 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 789 obf: bootstrap.yb.c.<init>
    new (
        arg0:
            | {
                  method_1221: (arg0: unknown) => void;
                  method_1219: (arg0: {
                      method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1359: (arg0: unknown) => unknown;
                      method_1360: (arg0: unknown) => unknown;
                      method_1361: (arg0: unknown) => unknown;
                      method_1362: () => unknown;
                      method_1363: (arg0: unknown) => unknown;
                      method_1364: () => unknown;
                      method_1365: () => unknown;
                      method_1366: () => unknown;
                      method_1367: () => unknown;
                      method_1368: () => unknown;
                      method_1369: () => unknown;
                      method_1370: () => unknown;
                      method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1371: (arg0: unknown, arg1: unknown) => unknown;
                      method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1088: (arg0?: unknown) => unknown;
                      method_138: (arg0: unknown, arg1: unknown) => unknown;
                      method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1374: (arg0?: unknown) => unknown;
                      method_1375: (arg0?: unknown) => unknown;
                      method_1376: (arg0: unknown) => unknown;
                      method_1377: (arg0: unknown) => unknown;
                      method_1378: (arg0: unknown) => unknown;
                      method_1379: (arg0?: unknown) => unknown;
                      method_1380: (arg0: unknown) => unknown;
                      method_1381: (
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
                      method_1382: (arg0: unknown, arg1: unknown) => unknown;
                      method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1384: (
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
                      method_1385: (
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
                      method_1386: (arg0: unknown) => unknown;
                      method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1210: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1217: (arg0: number, arg1: number) => void;
                  method_1214: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1380: { method_1216: unknown };
                                    field_1312: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1272: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    maxDistance: number;
                                    field_1320: number;
                                    field_1381: Float32Array;
                                    field_1382: Float32Array;
                                    field_1383: Float32Array;
                                    field_1384: Float32Array;
                                    level: unknown;
                                    field_1313: boolean;
                                    field_1314: number;
                                    field_1315: number;
                                    method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1316: unknown;
                                    field_1385: boolean;
                                    method_1273: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1379: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1312: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1375: number;
                                    field_1376: number;
                                    field_1377: unknown;
                                    field_1342: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1272: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1320: number;
                                    field_1378: Float32Array;
                                    level: unknown;
                                    field_1313: boolean;
                                    field_1314: number;
                                    field_1315: number;
                                    method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1316: unknown;
                                    field_1379: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 789 obf: bootstrap.yb.Z._kgw
                          field_1380: unknown;
                          // 789 obf: bootstrap.yb.Z._khd
                          field_1375: number;
                          // 789 obf: bootstrap.yb.Z._khe
                          field_1377: number;
                          // 789 obf: bootstrap.yb.Z._khg
                          field_1376: number;
                          // 789 obf: bootstrap.yb.Z.level
                          level: number;
                          // 789 obf: bootstrap.yb.Z.width
                          width: number;
                          // 789 obf: bootstrap.yb.Z.length
                          length: number;
                          // 789 obf: bootstrap.yb.Z._jq
                          field_1342: number;
                          // 789 obf: bootstrap.yb.Z.maxDistance
                          maxDistance: number;
                          // 789 obf: bootstrap.yb.Z._khi
                          field_1317: boolean;
                          // 789 obf: bootstrap.yb.Z._khj
                          field_1379: unknown[];
                          // 789 obf: bootstrap.yb.Z._khk
                          field_1385: boolean;
                      }
                  ) => void;
                  method_1209: (arg0: number) => void;
                  method_1218: (arg0: number) => void;
                  method_1212: (arg0: boolean, arg1: number) => void;
                  method_1215: (arg0: {
                      // 789 obf: bootstrap.yb.c._kgw
                      field_1380: unknown;
                      // 789 obf: bootstrap.yb.c._kgx
                      field_1390: {
                          method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1358: (
                              arg0: unknown,
                              arg1: {
                                  field_1374: unknown;
                                  method_1231: (arg0: number, arg1: boolean) => void;
                                  method_1219: (arg0: {
                                      method_1357: unknown;
                                      method_1358: unknown;
                                      method_1359: unknown;
                                      method_1360: unknown;
                                      method_1361: unknown;
                                      method_1362: unknown;
                                      method_1363: unknown;
                                      method_1364: unknown;
                                      method_1365: unknown;
                                      method_1366: unknown;
                                      method_1367: unknown;
                                      method_1368: unknown;
                                      method_1369: unknown;
                                      method_1370: unknown;
                                      method_27: unknown;
                                      addBuss: unknown;
                                      method_1371: unknown;
                                      method_1372: unknown;
                                      method_1088: unknown;
                                      method_138: unknown;
                                      method_1373: unknown;
                                      method_1374: unknown;
                                      method_1375: unknown;
                                      method_1376: unknown;
                                      method_1377: unknown;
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
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1216: () => { type: unknown };
                                  method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                  method_1232: () => unknown;
                                  start: () => void;
                                  method_1206: () => number;
                                  method_1225: () => void;
                                  method_1227: () => void;
                                  method_1233: () => void;
                                  method_1234: () => void;
                                  method_1086: () => void;
                                  method_1228: () => void;
                                  method_1222: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1359: (arg0: unknown) => undefined;
                          method_1360: (arg0: unknown) => undefined;
                          method_1361: (arg0: unknown) => undefined;
                          method_1362: () => void;
                          method_1363: (arg0: boolean) => void;
                          method_1364: () => void;
                          method_1365: () => void;
                          method_1366: () => void;
                          method_1367: () => void;
                          method_1368: () => void;
                          method_1369: () => void;
                          method_1370: () => void;
                          method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1371: (arg0: unknown, arg1: number) => void;
                          method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1088: (arg0?: unknown) => void;
                          method_138: (
                              arg0: {
                                  // 789 obf: bootstrap._jv
                                  ready: () => unknown;

                                  // 789 obf: bootstrap._kkt
                                  method_564: (arg0: Float32Array) => void;

                                  // 789 obf: bootstrap._kkr
                                  method_563: (arg0: Float32Array) => void;

                                  // 789 obf: bootstrap._klg
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1373: (arg0: number, arg1?: boolean) => void;
                          method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
                          method_1375: (arg0?: {
                              method_1216: () => { is3D: unknown; maxDistance: unknown };
                              method_573: () => unknown;
                              field_1374: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1376: (arg0: number) => void;
                          method_1377: (arg0: boolean) => void;
                          method_1378: (arg0: boolean) => undefined;
                          method_1379: (arg0?: number[]) => undefined;
                          method_1380: (arg0: number) => undefined;
                          method_1381: (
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
                          method_1382: (arg0: number, arg1: number) => undefined;
                          method_1383: (arg0: number, arg1?: number) => undefined;
                          method_1384: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1359: (arg0: unknown) => unknown;
                                  method_1360: (arg0: unknown) => unknown;
                                  method_1361: (arg0: unknown) => unknown;
                                  method_1362: () => unknown;
                                  method_1363: (arg0: unknown) => unknown;
                                  method_1364: () => unknown;
                                  method_1365: () => unknown;
                                  method_1366: () => unknown;
                                  method_1367: () => unknown;
                                  method_1368: () => unknown;
                                  method_1369: () => unknown;
                                  method_1370: () => unknown;
                                  method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1371: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1088: (arg0?: unknown) => unknown;
                                  method_138: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1374: (arg0?: unknown) => unknown;
                                  method_1375: (arg0?: unknown) => unknown;
                                  method_1376: (arg0: unknown) => unknown;
                                  method_1377: (arg0: unknown) => unknown;
                                  method_1378: (arg0: unknown) => unknown;
                                  method_1379: (arg0?: unknown) => unknown;
                                  method_1380: (arg0: unknown) => unknown;
                                  method_1381: (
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
                                  method_1382: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1384: (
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
                                  method_1385: (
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
                                  method_1386: (arg0: unknown) => unknown;
                                  method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1385: (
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
                          method_1386: (
                              arg0:
                                  | {
                                        method_1219: (arg0: {
                                            method_1357: unknown;
                                            method_1358: unknown;
                                            method_1359: unknown;
                                            method_1360: unknown;
                                            method_1361: unknown;
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_27: unknown;
                                            addBuss: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1088: unknown;
                                            method_138: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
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
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1216: () => { type: unknown };
                                        method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                        field_1374: unknown;
                                        method_1232: () => unknown;
                                        start: () => void;
                                        method_1206: () => number;
                                        method_1225: () => void;
                                        method_1227: () => void;
                                        method_1233: () => void;
                                        method_1234: () => void;
                                        method_1086: () => void;
                                        method_1228: () => void;
                                        method_1222: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 789 obf: bootstrap.yb.c.type
                      type: unknown;
                      // 789 obf: bootstrap.yb.c._jq
                      field_1342: number;
                      // 789 obf: bootstrap.yb.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): {
        // 789 obf: bootstrap.yb.c._kgw
        field_1380: unknown;
        // 789 obf: bootstrap.yb.c._kgx
        field_1390: {
            method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            method_1358: (
                arg0: unknown,
                arg1: {
                    field_1374: unknown;
                    method_1231: (arg0: number, arg1: boolean) => void;
                    method_1219: (arg0: {
                        method_1357: unknown;
                        method_1358: unknown;
                        method_1359: unknown;
                        method_1360: unknown;
                        method_1361: unknown;
                        method_1362: unknown;
                        method_1363: unknown;
                        method_1364: unknown;
                        method_1365: unknown;
                        method_1366: unknown;
                        method_1367: unknown;
                        method_1368: unknown;
                        method_1369: unknown;
                        method_1370: unknown;
                        method_27: unknown;
                        addBuss: unknown;
                        method_1371: unknown;
                        method_1372: unknown;
                        method_1088: unknown;
                        method_138: unknown;
                        method_1373: unknown;
                        method_1374: unknown;
                        method_1375: unknown;
                        method_1376: unknown;
                        method_1377: unknown;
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
                        mainDraw: unknown;
                    }) => void;
                    method_1216: () => { type: unknown };
                    method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                    method_1232: () => unknown;
                    start: () => void;
                    method_1206: () => number;
                    method_1225: () => void;
                    method_1227: () => void;
                    method_1233: () => void;
                    method_1234: () => void;
                    method_1086: () => void;
                    method_1228: () => void;
                    method_1222: () => unknown;
                },
                arg2: number
            ) => undefined;
            method_1359: (arg0: unknown) => undefined;
            method_1360: (arg0: unknown) => undefined;
            method_1361: (arg0: unknown) => undefined;
            method_1362: () => void;
            method_1363: (arg0: boolean) => void;
            method_1364: () => void;
            method_1365: () => void;
            method_1366: () => void;
            method_1367: () => void;
            method_1368: () => void;
            method_1369: () => void;
            method_1370: () => void;
            method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
            method_1371: (arg0: unknown, arg1: number) => void;
            method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
            method_1088: (arg0?: unknown) => void;
            method_138: (
                arg0: {
                    // 789 obf: bootstrap._jv
                    ready: () => unknown;

                    // 789 obf: bootstrap._kkt
                    method_564: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._kkr
                    method_563: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._klg
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;
            method_1373: (arg0: number, arg1?: boolean) => void;
            method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
            method_1375: (arg0?: {
                method_1216: () => { is3D: unknown; maxDistance: unknown };
                method_573: () => unknown;
                field_1374: unknown;
                start: () => void;
            }) => undefined;
            method_1376: (arg0: number) => void;
            method_1377: (arg0: boolean) => void;
            method_1378: (arg0: boolean) => undefined;
            method_1379: (arg0?: number[]) => undefined;
            method_1380: (arg0: number) => undefined;
            method_1381: (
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
            method_1382: (arg0: number, arg1: number) => undefined;
            method_1383: (arg0: number, arg1?: number) => undefined;
            method_1384: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: unknown,
                arg5: {
                    method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1359: (arg0: unknown) => unknown;
                    method_1360: (arg0: unknown) => unknown;
                    method_1361: (arg0: unknown) => unknown;
                    method_1362: () => unknown;
                    method_1363: (arg0: unknown) => unknown;
                    method_1364: () => unknown;
                    method_1365: () => unknown;
                    method_1366: () => unknown;
                    method_1367: () => unknown;
                    method_1368: () => unknown;
                    method_1369: () => unknown;
                    method_1370: () => unknown;
                    method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                    addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    method_1371: (arg0: unknown, arg1: unknown) => unknown;
                    method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                    method_1088: (arg0?: unknown) => unknown;
                    method_138: (arg0: unknown, arg1: unknown) => unknown;
                    method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1374: (arg0?: unknown) => unknown;
                    method_1375: (arg0?: unknown) => unknown;
                    method_1376: (arg0: unknown) => unknown;
                    method_1377: (arg0: unknown) => unknown;
                    method_1378: (arg0: unknown) => unknown;
                    method_1379: (arg0?: unknown) => unknown;
                    method_1380: (arg0: unknown) => unknown;
                    method_1381: (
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
                    method_1382: (arg0: unknown, arg1: unknown) => unknown;
                    method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                    method_1384: (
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
                    method_1385: (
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
                    method_1386: (arg0: unknown) => unknown;
                    method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                },
                arg6: number,
                arg7: SoundBounds,
                arg8: number[],
                arg9: number,
                arg10?: number
            ) => undefined;
            method_1385: (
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
            method_1386: (
                arg0:
                    | {
                          method_1219: (arg0: {
                              method_1357: unknown;
                              method_1358: unknown;
                              method_1359: unknown;
                              method_1360: unknown;
                              method_1361: unknown;
                              method_1362: unknown;
                              method_1363: unknown;
                              method_1364: unknown;
                              method_1365: unknown;
                              method_1366: unknown;
                              method_1367: unknown;
                              method_1368: unknown;
                              method_1369: unknown;
                              method_1370: unknown;
                              method_27: unknown;
                              addBuss: unknown;
                              method_1371: unknown;
                              method_1372: unknown;
                              method_1088: unknown;
                              method_138: unknown;
                              method_1373: unknown;
                              method_1374: unknown;
                              method_1375: unknown;
                              method_1376: unknown;
                              method_1377: unknown;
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
                              mainDraw: unknown;
                          }) => void;
                          method_1216: () => { type: unknown };
                          method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                          field_1374: unknown;
                          method_1232: () => unknown;
                          start: () => void;
                          method_1206: () => number;
                          method_1225: () => void;
                          method_1227: () => void;
                          method_1233: () => void;
                          method_1234: () => void;
                          method_1086: () => void;
                          method_1228: () => void;
                          method_1222: () => unknown;
                      }
                    | undefined
            ) => undefined;
            method_1387: (arg0: unknown, arg1?: boolean) => undefined;
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        };
        // 789 obf: bootstrap.yb.c.type
        type: unknown;
        // 789 obf: bootstrap.yb.c._jq
        field_1342: number;
        // 789 obf: bootstrap.yb.c.maxDistance
        maxDistance: number;
    };

    // 789 obf: bootstrap.yb.c.<init>
    (
        this: {
            // 789 obf: bootstrap.yb.c._kgw
            field_1380: unknown;
            // 789 obf: bootstrap.yb.c._kgx
            field_1390: {
                method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1358: (
                    arg0: unknown,
                    arg1: {
                        field_1374: unknown;
                        method_1231: (arg0: number, arg1: boolean) => void;
                        method_1219: (arg0: {
                            method_1357: unknown;
                            method_1358: unknown;
                            method_1359: unknown;
                            method_1360: unknown;
                            method_1361: unknown;
                            method_1362: unknown;
                            method_1363: unknown;
                            method_1364: unknown;
                            method_1365: unknown;
                            method_1366: unknown;
                            method_1367: unknown;
                            method_1368: unknown;
                            method_1369: unknown;
                            method_1370: unknown;
                            method_27: unknown;
                            addBuss: unknown;
                            method_1371: unknown;
                            method_1372: unknown;
                            method_1088: unknown;
                            method_138: unknown;
                            method_1373: unknown;
                            method_1374: unknown;
                            method_1375: unknown;
                            method_1376: unknown;
                            method_1377: unknown;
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
                            mainDraw: unknown;
                        }) => void;
                        method_1216: () => { type: unknown };
                        method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                        method_1232: () => unknown;
                        start: () => void;
                        method_1206: () => number;
                        method_1225: () => void;
                        method_1227: () => void;
                        method_1233: () => void;
                        method_1234: () => void;
                        method_1086: () => void;
                        method_1228: () => void;
                        method_1222: () => unknown;
                    },
                    arg2: number
                ) => undefined;
                method_1359: (arg0: unknown) => undefined;
                method_1360: (arg0: unknown) => undefined;
                method_1361: (arg0: unknown) => undefined;
                method_1362: () => void;
                method_1363: (arg0: boolean) => void;
                method_1364: () => void;
                method_1365: () => void;
                method_1366: () => void;
                method_1367: () => void;
                method_1368: () => void;
                method_1369: () => void;
                method_1370: () => void;
                method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1371: (arg0: unknown, arg1: number) => void;
                method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1088: (arg0?: unknown) => void;
                method_138: (
                    arg0: {
                        // 789 obf: bootstrap._jv
                        ready: () => unknown;

                        // 789 obf: bootstrap._kkt
                        method_564: (arg0: Float32Array) => void;

                        // 789 obf: bootstrap._kkr
                        method_563: (arg0: Float32Array) => void;

                        // 789 obf: bootstrap._klg
                        getViewMatrix: (arg0: Float32Array) => void;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1373: (arg0: number, arg1?: boolean) => void;
                method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
                method_1375: (arg0?: {
                    method_1216: () => { is3D: unknown; maxDistance: unknown };
                    method_573: () => unknown;
                    field_1374: unknown;
                    start: () => void;
                }) => undefined;
                method_1376: (arg0: number) => void;
                method_1377: (arg0: boolean) => void;
                method_1378: (arg0: boolean) => undefined;
                method_1379: (arg0?: number[]) => undefined;
                method_1380: (arg0: number) => undefined;
                method_1381: (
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
                method_1382: (arg0: number, arg1: number) => undefined;
                method_1383: (arg0: number, arg1?: number) => undefined;
                method_1384: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: {
                        method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1359: (arg0: unknown) => unknown;
                        method_1360: (arg0: unknown) => unknown;
                        method_1361: (arg0: unknown) => unknown;
                        method_1362: () => unknown;
                        method_1363: (arg0: unknown) => unknown;
                        method_1364: () => unknown;
                        method_1365: () => unknown;
                        method_1366: () => unknown;
                        method_1367: () => unknown;
                        method_1368: () => unknown;
                        method_1369: () => unknown;
                        method_1370: () => unknown;
                        method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                        method_1371: (arg0: unknown, arg1: unknown) => unknown;
                        method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1088: (arg0?: unknown) => unknown;
                        method_138: (arg0: unknown, arg1: unknown) => unknown;
                        method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1374: (arg0?: unknown) => unknown;
                        method_1375: (arg0?: unknown) => unknown;
                        method_1376: (arg0: unknown) => unknown;
                        method_1377: (arg0: unknown) => unknown;
                        method_1378: (arg0: unknown) => unknown;
                        method_1379: (arg0?: unknown) => unknown;
                        method_1380: (arg0: unknown) => unknown;
                        method_1381: (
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
                        method_1382: (arg0: unknown, arg1: unknown) => unknown;
                        method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                        method_1384: (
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
                        method_1385: (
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
                        method_1386: (arg0: unknown) => unknown;
                        method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    },
                    arg6: number,
                    arg7: SoundBounds,
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                method_1385: (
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
                method_1386: (
                    arg0:
                        | {
                              method_1219: (arg0: {
                                  method_1357: unknown;
                                  method_1358: unknown;
                                  method_1359: unknown;
                                  method_1360: unknown;
                                  method_1361: unknown;
                                  method_1362: unknown;
                                  method_1363: unknown;
                                  method_1364: unknown;
                                  method_1365: unknown;
                                  method_1366: unknown;
                                  method_1367: unknown;
                                  method_1368: unknown;
                                  method_1369: unknown;
                                  method_1370: unknown;
                                  method_27: unknown;
                                  addBuss: unknown;
                                  method_1371: unknown;
                                  method_1372: unknown;
                                  method_1088: unknown;
                                  method_138: unknown;
                                  method_1373: unknown;
                                  method_1374: unknown;
                                  method_1375: unknown;
                                  method_1376: unknown;
                                  method_1377: unknown;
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
                                  mainDraw: unknown;
                              }) => void;
                              method_1216: () => { type: unknown };
                              method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                              field_1374: unknown;
                              method_1232: () => unknown;
                              start: () => void;
                              method_1206: () => number;
                              method_1225: () => void;
                              method_1227: () => void;
                              method_1233: () => void;
                              method_1234: () => void;
                              method_1086: () => void;
                              method_1228: () => void;
                              method_1222: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            };
            // 789 obf: bootstrap.yb.c.type
            type: unknown;
            // 789 obf: bootstrap.yb.c._jq
            field_1342: number;
            // 789 obf: bootstrap.yb.c.maxDistance
            maxDistance: number;
        },
        arg0:
            | {
                  method_1221: (arg0: unknown) => void;
                  method_1219: (arg0: {
                      method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1359: (arg0: unknown) => unknown;
                      method_1360: (arg0: unknown) => unknown;
                      method_1361: (arg0: unknown) => unknown;
                      method_1362: () => unknown;
                      method_1363: (arg0: unknown) => unknown;
                      method_1364: () => unknown;
                      method_1365: () => unknown;
                      method_1366: () => unknown;
                      method_1367: () => unknown;
                      method_1368: () => unknown;
                      method_1369: () => unknown;
                      method_1370: () => unknown;
                      method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                      addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                      method_1371: (arg0: unknown, arg1: unknown) => unknown;
                      method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1088: (arg0?: unknown) => unknown;
                      method_138: (arg0: unknown, arg1: unknown) => unknown;
                      method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1374: (arg0?: unknown) => unknown;
                      method_1375: (arg0?: unknown) => unknown;
                      method_1376: (arg0: unknown) => unknown;
                      method_1377: (arg0: unknown) => unknown;
                      method_1378: (arg0: unknown) => unknown;
                      method_1379: (arg0?: unknown) => unknown;
                      method_1380: (arg0: unknown) => unknown;
                      method_1381: (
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
                      method_1382: (arg0: unknown, arg1: unknown) => unknown;
                      method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                      method_1384: (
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
                      method_1385: (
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
                      method_1386: (arg0: unknown) => unknown;
                      method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                  }) => void;
                  method_1210: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_1217: (arg0: number, arg1: number) => void;
                  method_1214: (
                      arg0:
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1380: { method_1216: unknown };
                                    field_1312: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1272: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1342: unknown;
                                    maxDistance: number;
                                    field_1320: number;
                                    field_1381: Float32Array;
                                    field_1382: Float32Array;
                                    field_1383: Float32Array;
                                    field_1384: Float32Array;
                                    level: unknown;
                                    field_1313: boolean;
                                    field_1314: number;
                                    field_1315: number;
                                    method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1316: unknown;
                                    field_1385: boolean;
                                    method_1273: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1379: unknown[];
                                }
                            ) => void)
                          | ((
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    field_1312: unknown;
                                    setPosition: (arg0: unknown, arg1: unknown) => unknown;
                                    field_1375: number;
                                    field_1376: number;
                                    field_1377: unknown;
                                    field_1342: number;
                                    maxDistance: number;
                                    width: number;
                                    length: number;
                                    setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                                    method_1272: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                    field_1320: number;
                                    field_1378: Float32Array;
                                    level: unknown;
                                    field_1313: boolean;
                                    field_1314: number;
                                    field_1315: number;
                                    method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                    field_1316: unknown;
                                    field_1379: unknown[];
                                }
                            ) => void),
                      arg1: {
                          // 789 obf: bootstrap.yb.Z._kgw
                          field_1380: unknown;
                          // 789 obf: bootstrap.yb.Z._khd
                          field_1375: number;
                          // 789 obf: bootstrap.yb.Z._khe
                          field_1377: number;
                          // 789 obf: bootstrap.yb.Z._khg
                          field_1376: number;
                          // 789 obf: bootstrap.yb.Z.level
                          level: number;
                          // 789 obf: bootstrap.yb.Z.width
                          width: number;
                          // 789 obf: bootstrap.yb.Z.length
                          length: number;
                          // 789 obf: bootstrap.yb.Z._jq
                          field_1342: number;
                          // 789 obf: bootstrap.yb.Z.maxDistance
                          maxDistance: number;
                          // 789 obf: bootstrap.yb.Z._khi
                          field_1317: boolean;
                          // 789 obf: bootstrap.yb.Z._khj
                          field_1379: unknown[];
                          // 789 obf: bootstrap.yb.Z._khk
                          field_1385: boolean;
                      }
                  ) => void;
                  method_1209: (arg0: number) => void;
                  method_1218: (arg0: number) => void;
                  method_1212: (arg0: boolean, arg1: number) => void;
                  method_1215: (arg0: {
                      // 789 obf: bootstrap.yb.c._kgw
                      field_1380: unknown;
                      // 789 obf: bootstrap.yb.c._kgx
                      field_1390: {
                          method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                          method_1358: (
                              arg0: unknown,
                              arg1: {
                                  field_1374: unknown;
                                  method_1231: (arg0: number, arg1: boolean) => void;
                                  method_1219: (arg0: {
                                      method_1357: unknown;
                                      method_1358: unknown;
                                      method_1359: unknown;
                                      method_1360: unknown;
                                      method_1361: unknown;
                                      method_1362: unknown;
                                      method_1363: unknown;
                                      method_1364: unknown;
                                      method_1365: unknown;
                                      method_1366: unknown;
                                      method_1367: unknown;
                                      method_1368: unknown;
                                      method_1369: unknown;
                                      method_1370: unknown;
                                      method_27: unknown;
                                      addBuss: unknown;
                                      method_1371: unknown;
                                      method_1372: unknown;
                                      method_1088: unknown;
                                      method_138: unknown;
                                      method_1373: unknown;
                                      method_1374: unknown;
                                      method_1375: unknown;
                                      method_1376: unknown;
                                      method_1377: unknown;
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
                                      mainDraw: unknown;
                                  }) => void;
                                  method_1216: () => { type: unknown };
                                  method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                  method_1232: () => unknown;
                                  start: () => void;
                                  method_1206: () => number;
                                  method_1225: () => void;
                                  method_1227: () => void;
                                  method_1233: () => void;
                                  method_1234: () => void;
                                  method_1086: () => void;
                                  method_1228: () => void;
                                  method_1222: () => unknown;
                              },
                              arg2: number
                          ) => undefined;
                          method_1359: (arg0: unknown) => undefined;
                          method_1360: (arg0: unknown) => undefined;
                          method_1361: (arg0: unknown) => undefined;
                          method_1362: () => void;
                          method_1363: (arg0: boolean) => void;
                          method_1364: () => void;
                          method_1365: () => void;
                          method_1366: () => void;
                          method_1367: () => void;
                          method_1368: () => void;
                          method_1369: () => void;
                          method_1370: () => void;
                          method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                          addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                          method_1371: (arg0: unknown, arg1: number) => void;
                          method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                          method_1088: (arg0?: unknown) => void;
                          method_138: (
                              arg0: {
                                  // 789 obf: bootstrap._jv
                                  ready: () => unknown;

                                  // 789 obf: bootstrap._kkt
                                  method_564: (arg0: Float32Array) => void;

                                  // 789 obf: bootstrap._kkr
                                  method_563: (arg0: Float32Array) => void;

                                  // 789 obf: bootstrap._klg
                                  getViewMatrix: (arg0: Float32Array) => void;
                              },
                              arg1: CoordFine
                          ) => undefined;
                          method_1373: (arg0: number, arg1?: boolean) => void;
                          method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
                          method_1375: (arg0?: {
                              method_1216: () => { is3D: unknown; maxDistance: unknown };
                              method_573: () => unknown;
                              field_1374: unknown;
                              start: () => void;
                          }) => undefined;
                          method_1376: (arg0: number) => void;
                          method_1377: (arg0: boolean) => void;
                          method_1378: (arg0: boolean) => undefined;
                          method_1379: (arg0?: number[]) => undefined;
                          method_1380: (arg0: number) => undefined;
                          method_1381: (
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
                          method_1382: (arg0: number, arg1: number) => undefined;
                          method_1383: (arg0: number, arg1?: number) => undefined;
                          method_1384: (
                              arg0: unknown,
                              arg1: number,
                              arg2: number,
                              arg3: number,
                              arg4: unknown,
                              arg5: {
                                  method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1359: (arg0: unknown) => unknown;
                                  method_1360: (arg0: unknown) => unknown;
                                  method_1361: (arg0: unknown) => unknown;
                                  method_1362: () => unknown;
                                  method_1363: (arg0: unknown) => unknown;
                                  method_1364: () => unknown;
                                  method_1365: () => unknown;
                                  method_1366: () => unknown;
                                  method_1367: () => unknown;
                                  method_1368: () => unknown;
                                  method_1369: () => unknown;
                                  method_1370: () => unknown;
                                  method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                  addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                  method_1371: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                  method_1088: (arg0?: unknown) => unknown;
                                  method_138: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1374: (arg0?: unknown) => unknown;
                                  method_1375: (arg0?: unknown) => unknown;
                                  method_1376: (arg0: unknown) => unknown;
                                  method_1377: (arg0: unknown) => unknown;
                                  method_1378: (arg0: unknown) => unknown;
                                  method_1379: (arg0?: unknown) => unknown;
                                  method_1380: (arg0: unknown) => unknown;
                                  method_1381: (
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
                                  method_1382: (arg0: unknown, arg1: unknown) => unknown;
                                  method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                                  method_1384: (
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
                                  method_1385: (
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
                                  method_1386: (arg0: unknown) => unknown;
                                  method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                              },
                              arg6: number,
                              arg7: SoundBounds,
                              arg8: number[],
                              arg9: number,
                              arg10?: number
                          ) => undefined;
                          method_1385: (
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
                          method_1386: (
                              arg0:
                                  | {
                                        method_1219: (arg0: {
                                            method_1357: unknown;
                                            method_1358: unknown;
                                            method_1359: unknown;
                                            method_1360: unknown;
                                            method_1361: unknown;
                                            method_1362: unknown;
                                            method_1363: unknown;
                                            method_1364: unknown;
                                            method_1365: unknown;
                                            method_1366: unknown;
                                            method_1367: unknown;
                                            method_1368: unknown;
                                            method_1369: unknown;
                                            method_1370: unknown;
                                            method_27: unknown;
                                            addBuss: unknown;
                                            method_1371: unknown;
                                            method_1372: unknown;
                                            method_1088: unknown;
                                            method_138: unknown;
                                            method_1373: unknown;
                                            method_1374: unknown;
                                            method_1375: unknown;
                                            method_1376: unknown;
                                            method_1377: unknown;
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
                                            mainDraw: unknown;
                                        }) => void;
                                        method_1216: () => { type: unknown };
                                        method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                        field_1374: unknown;
                                        method_1232: () => unknown;
                                        start: () => void;
                                        method_1206: () => number;
                                        method_1225: () => void;
                                        method_1227: () => void;
                                        method_1233: () => void;
                                        method_1234: () => void;
                                        method_1086: () => void;
                                        method_1228: () => void;
                                        method_1222: () => unknown;
                                    }
                                  | undefined
                          ) => undefined;
                          method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                          mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                      };
                      // 789 obf: bootstrap.yb.c.type
                      type: unknown;
                      // 789 obf: bootstrap.yb.c._jq
                      field_1342: number;
                      // 789 obf: bootstrap.yb.c.maxDistance
                      maxDistance: number;
                  }) => void;
              }
            | undefined,
        arg1: unknown,
        arg2?: SoundBounds
    ): void;
    // 789 mapped synthetic member
    prototype: object;
};

// 789 obf: bootstrap.yb.f
method_4496 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1312 === undefined || arg2.setPosition === undefined || arg2.field_1375 === undefined || arg2.field_1376 === undefined || arg2.field_1377 === undefined || arg2.field_1342 === undefined || arg2.maxDistance === undefined || arg2.width === undefined || arg2.length === undefined || arg2.setVelocity === undefined || arg2.method_1272 === undefined || arg2.field_1320 === undefined) {
    }
    arg2.setPosition(arg2.field_1312, arg0);
    arg2.setVelocity(arg2.field_1312, arg1);
    const var1 = arg2.field_1375;
    const var2 = arg2.field_1376;
    const var3 = arg2.width * MapConstants.field_101;
    const var4 = arg2.length * MapConstants.field_101;
    const var5 = arg2.field_1342 * MapConstants.field_101;
    const var6 = arg2.maxDistance * MapConstants.field_101;
    const var7 = var5 + var6;
    const var8 = var5 + var6;
    let var9 = 0;
    if (arg2.field_1378 === undefined) {
        arg2.field_1378 = vec3.create();
    }
    vec3.set(field_5194!.field_117 as unknown[], arg2.field_1378);
    if (field_5194!.level === arg2.level) {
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
                if (arg2.field_1313 === true) {
                    const var19 = arg2.field_1314;
                    const var20 = arg2.field_1315;
                    const var21 = var20 + (var19 - var20) * (1 / var9);
                    arg2.method_1274(arg2.field_1312, var21, arg2.field_1316, 0);
                }
            }
        }
    }
    const var22 = arg2.field_1379;
    var22.splice(0, var22.length);
    for (let var23 = 0; var23 < arg2.field_1320; var23++) {
        const var24 = var9;
        if (var23 < var22.length) {
            var22[var23] = var24;
        } else {
            var22.push(var24);
        }
    }
    arg2.method_1272(arg2.field_1312, var22, arg2);
};

// 789 obf: bootstrap.yb.a
method_4497 = (arg0: unknown, arg1: unknown, arg2): void => {
    if (arg2.field_1380 === undefined || arg2.field_1312 === undefined || arg2.setPosition === undefined || arg2.setVelocity === undefined || arg2.method_1272 === undefined || arg2.field_1342 === undefined || arg2.maxDistance === undefined || arg2.field_1320 === undefined) {
    }
    arg2.setPosition(arg2.field_1312, arg0);
    arg2.setVelocity(arg2.field_1312, arg1);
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
    if (field_5194!.level === arg2.level) {
        vec3.set(field_5194!.field_117 as unknown[], arg2.field_1382);
        (vec3.set as ((arg0: typeof field_5191, arg1: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.set)(
            field_5191,
            arg2.field_1383
        );
        vec3.set(arg0 as unknown[], arg2.field_1384);
        arg2.field_1382[1] = 0;
        arg2.field_1383[1] = 0;
        arg2.field_1384[1] = 0;
        (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike>,
                arg2: Float32Array<ArrayBufferLike>
            ) => number[]) &
                typeof vec3.method_370
        )(arg2.field_1382, arg2.field_1384, arg2.field_1381);
        const var3 = arg2.maxDistance * MapConstants.field_101;
        const var4 = (vec3.length as ((arg0: Float32Array<ArrayBufferLike>) => unknown) & typeof vec3.length)(arg2.field_1381);
        var1 = 1 - (1 / var3) * (var4 as number);
        if (var1 < 0 || var1 > 1) {
            var1 = Math.min(Math.max(var1, 0), 1);
        }
        var2 = var1 * var1;
        if (arg2.field_1313 === true) {
            const var5 = arg2.field_1314;
            const var6 = arg2.field_1315;
            const var7 = var6 + (var5 - var6) * ((var4 as number) / (arg2.maxDistance * MapConstants.field_101));
            arg2.method_1274(arg2.field_1312, var7, arg2.field_1316, 0);
        }
        if (field_5182 === true && arg2.field_1385 === true) {
            if ((var4 as number) > field_5180) {
                let var8 = field_5178;
                const var9 = field_5179;
                const var10 = field_5181;
                if ((var4 as number) < field_5180 + var10) {
                    const var11 = (var4 as number) - field_5180;
                    const var12 = 22e3 - var8;
                    var8 = var8 + (var12 - (var12 / var10) * var11);
                }
                arg2.method_1273(arg2.field_1312, var8, var9, 0);
            } else {
                arg2.method_1273(arg2.field_1312, 22e3, 0, 0);
            }
        }
    } else {
        arg2.method_1274(arg2.field_1312, 0, 0, 0);
    }
    const var13 = arg2.field_1379;
    var13.splice(0, var13.length);
    for (let var14 = 0; var14 < arg2.field_1320; var14++) {
        if (var14 < var13.length) {
            var13[var14] = var1;
        } else {
            var13.push(var1);
        }
    }
    const var15 = arg2.field_1380.method_1216();
    arg2.method_1272(arg2.field_1312, var13, arg2, var15 !== undefined && var15.type === SoundType.field_1364 ? 0.25 : undefined);
};

// 789 obf: bootstrap.yb.x
method_4498 = (
    arg0:
        | {
              // 789 obf: bootstrap._pqk
              method_1219: (arg0: {
                  method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1358: (
                      arg0: unknown,
                      arg1: {
                          field_1374: unknown;
                          method_1231: (arg0: unknown, arg1: unknown) => unknown;
                          method_1219: unknown;
                          method_1216: () => unknown;
                          method_1208: () => unknown;
                          method_1232: () => unknown;
                          start: () => unknown;
                          method_1206: () => unknown;
                          method_1225: () => unknown;
                          method_1227: () => unknown;
                          method_1233: () => unknown;
                          method_1234: () => unknown;
                          method_1086: () => unknown;
                          method_1228: () => unknown;
                          method_1222: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  method_1359: (arg0: unknown) => undefined;
                  method_1360: (arg0: unknown) => undefined;
                  method_1361: (arg0: unknown) => undefined;
                  method_1362: () => void;
                  method_1363: (arg0: boolean) => void;
                  method_1364: () => void;
                  method_1365: () => void;
                  method_1366: () => void;
                  method_1367: () => void;
                  method_1368: () => void;
                  method_1369: () => void;
                  method_1370: () => void;
                  method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  method_1371: (arg0: unknown, arg1: number) => void;
                  method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_1088: (arg0?: unknown) => void;
                  method_138: (
                      arg0: {
                          ready: () => unknown;
                          method_564: (arg0: unknown) => unknown;
                          method_563: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: CoordFine
                  ) => undefined;
                  method_1373: (arg0: number, arg1?: boolean) => void;
                  method_1374: (arg0?: SoundInstance) => undefined;
                  method_1375: (arg0?: {
                      method_1216: () => unknown;
                      method_573: () => unknown;
                      field_1374: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1376: (arg0: number) => void;
                  method_1377: (arg0: boolean) => void;
                  method_1378: (arg0: boolean) => undefined;
                  method_1379: (arg0?: number[]) => undefined;
                  method_1380: (arg0: number) => undefined;
                  method_1381: (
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
                  method_1382: (arg0: number, arg1: number) => undefined;
                  method_1383: (arg0: number, arg1?: number) => undefined;
                  method_1384: (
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
                  method_1385: (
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
                  method_1386: (arg0: unknown) => undefined;
                  method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
              }) => void;

              // 789 obf: bootstrap._pqf
              method_1216: () => { type: number };

              // 789 obf: bootstrap._ppu
              method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };
              // 789 obf: bootstrap._kfa
              field_1374: unknown;

              // 789 obf: bootstrap._prd
              method_1232: () => unknown;

              // 789 obf: bootstrap.start
              start: () => void;

              // 789 obf: bootstrap._bua
              method_1206: () => number;

              // 789 obf: bootstrap._pqs
              method_1225: () => void;

              // 789 obf: bootstrap._pqw
              method_1227: () => void;

              // 789 obf: bootstrap._prf
              method_1233: () => void;

              // 789 obf: bootstrap._prh
              method_1234: () => void;

              // 789 obf: bootstrap._buh
              method_1086: () => void;

              // 789 obf: bootstrap._pqy
              method_1228: () => void;

              // 789 obf: bootstrap._pqp
              method_1222: () => unknown;
          }
        | undefined
) => {
    if (!field_5172) {
        return;
    }
    (arg0!.method_1219 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_5188.push(arg0);
};

// 789 obf: bootstrap.yb.aa
// 789 obf: bootstrap.yb
export class SoundSystem {
    private constructor() {}

    // 789 obf: bootstrap.yb._kex
    static method_1357(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_5182 = arg0;
        field_5178 = arg1;
        field_5179 = arg2;
        field_5180 = arg3;
        field_5181 = arg4;
    }

    // 789 obf: bootstrap.yb._kez
    static method_1358(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._kfa
            field_1374: unknown;

            // 789 obf: bootstrap._prb
            method_1231: (arg0: number, arg1: boolean) => void;

            // 789 obf: bootstrap._pqk
            method_1219: (arg0: {
                method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1358: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                method_1359: (arg0: unknown) => undefined;
                method_1360: (arg0: unknown) => undefined;
                method_1361: (arg0: unknown) => undefined;
                method_1362: () => void;
                method_1363: (arg0: boolean) => void;
                method_1364: () => void;
                method_1365: () => void;
                method_1366: () => void;
                method_1367: () => void;
                method_1368: () => void;
                method_1369: () => void;
                method_1370: () => void;
                method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_1371: (arg0: unknown, arg1: number) => void;
                method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1088: (arg0?: unknown) => void;
                method_138: (
                    arg0: {
                        ready: () => unknown;
                        method_564: (arg0: unknown) => unknown;
                        method_563: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: CoordFine
                ) => undefined;
                method_1373: (arg0: number, arg1?: boolean) => void;
                method_1374: (arg0?: SoundInstance) => undefined;
                method_1375: (arg0?: {
                    method_1216: () => unknown;
                    method_573: () => unknown;
                    field_1374: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1376: (arg0: number) => void;
                method_1377: (arg0: boolean) => void;
                method_1378: (arg0: boolean) => undefined;
                method_1379: (arg0?: number[]) => undefined;
                method_1380: (arg0: number) => undefined;
                method_1381: (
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
                method_1382: (arg0: number, arg1: number) => undefined;
                method_1383: (arg0: number, arg1?: number) => undefined;
                method_1384: (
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
                method_1385: (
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
                method_1386: (
                    arg0:
                        | {
                              method_1219: unknown;
                              method_1216: () => unknown;
                              method_1208: () => unknown;
                              field_1374: unknown;
                              method_1232: () => unknown;
                              start: () => unknown;
                              method_1206: () => unknown;
                              method_1225: () => unknown;
                              method_1227: () => unknown;
                              method_1233: () => unknown;
                              method_1234: () => unknown;
                              method_1086: () => unknown;
                              method_1228: () => unknown;
                              method_1222: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
            }) => void;

            // 789 obf: bootstrap._pqf
            method_1216: () => { type: number };

            // 789 obf: bootstrap._ppu
            method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };

            // 789 obf: bootstrap._prd
            method_1232: () => unknown;

            // 789 obf: bootstrap.start
            start: () => void;

            // 789 obf: bootstrap._bua
            method_1206: () => number;

            // 789 obf: bootstrap._pqs
            method_1225: () => void;

            // 789 obf: bootstrap._pqw
            method_1227: () => void;

            // 789 obf: bootstrap._prf
            method_1233: () => void;

            // 789 obf: bootstrap._prh
            method_1234: () => void;

            // 789 obf: bootstrap._buh
            method_1086: () => void;

            // 789 obf: bootstrap._pqy
            method_1228: () => void;

            // 789 obf: bootstrap._pqp
            method_1222: () => unknown;
        },
        arg2: number
    ): undefined {
        if (!field_5172) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1374 = arg0;
            if (arg2 !== 0) {
                arg1.method_1231(arg2, true);
            }
            (method_4498 as ((arg0: typeof arg1) => void) & typeof method_4498)(arg1);
        }
    }

    // 789 obf: bootstrap.yb._kfc
    static method_1359(arg0: unknown): undefined {
        if (!field_5172) {
            return;
        }
        for (let var1 = 0; var1 < field_5188.length; var1++) {
            const var2 = field_5188[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0) {
                if (!var2!.method_1232()) {
                    var2!.start();
                }
            }
        }
    }

    // 789 obf: bootstrap.yb._kfd
    static method_1360(arg0: unknown): undefined {
        if (!field_5172) {
            return;
        }
        for (let var1 = 0; var1 < field_5188.length; var1++) {
            const var2 = field_5188[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0 && var2!.method_1206() !== SoundInstanceState.field_1303 && var2!.method_1206() !== SoundInstanceState.STOPPED) {
                var2!.method_1225();
            }
        }
    }

    // 789 obf: bootstrap.yb._kff
    static method_1361(arg0: unknown): undefined {
        if (!field_5172) {
            return;
        }
        for (let var1 = 0; var1 < field_5188.length; var1++) {
            const var2 = field_5188[var1];
            if (var2!.field_1374 !== undefined && var2!.field_1374 == arg0) {
                var2!.method_1227();
            }
        }
    }

    // 789 obf: bootstrap.yb._kfg
    static method_1362(): void {
        field_5162 = !field_5162;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_5162 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_5162 ? 'green' : 'red';
    }

    // 789 obf: bootstrap.yb._kfi
    static method_1363(arg0: boolean): void {
        field_5163 = arg0;
    }

    // 789 obf: bootstrap.yb._kfk
    static method_1364(): void {
        field_5165 = !field_5165;
        field_5164 = !field_5164;
        field_5169 = !field_5169;
    }

    // 789 obf: bootstrap.yb._kfm
    static method_1365(): void {
        field_5166 = !field_5166;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_5166 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 789 obf: bootstrap.yb._kfo
    static method_1366(): void {
        field_5168 = !field_5168;
    }

    // 789 obf: bootstrap.yb._kfp
    static method_1367(): void {
        field_5167 = !field_5167;
    }

    // 789 obf: bootstrap.yb._kfq
    static method_1368(): void {
        field_5169 = !field_5169;
    }

    // 789 obf: bootstrap.yb._kfr
    static method_1369(): void {
        field_5170 = !field_5170;
    }

    // 789 obf: bootstrap.yb._kft
    static method_1370(): void {
        field_5171 = !field_5171;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_5171 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 789 obf: bootstrap.yb._bi
    static method_27(
        arg0: number,
        arg1: number,
        arg2: ClientOptions,
        arg3: (arg0: unknown) => unknown,
        arg4: (arg0: unknown) => unknown
    ): void {
        const var1 = BrowserRuntime.method_37(document, 'audioContext');
        field_5186 = arg0;
        field_5192 = arg2;
        field_5187 = field_5186;
        field_5193 = vec3.create();
        field_5195 = vec3.create();
        field_5196 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_1134();
        field_5172 = SoundManager.method_1300(var2);
        if (field_5172) {
            method_4503();
            field_5197 = new LRUCache({ cacheSize: arg1 });
        }
        method_4502 = arg3;
        method_4501 = arg4;
    }

    // 789 obf: bootstrap.yb._ehq
    static addBuss(arg0: unknown, arg1: number, arg2: number): undefined {
        if (SoundManager.method_1089(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 789 obf: bootstrap.yb._kfu
    static method_1371(arg0: unknown, arg1: number): void {
        const var1 = SoundManager.method_1089(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_1075: (arg0: number) => void }).method_1075(var2);
        }
    }

    // 789 obf: bootstrap.yb._kfw
    static method_1372(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_1089(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_1081: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }).method_1081(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 789 obf: bootstrap.yb._kfx
    static method_1088(arg0?: unknown): void {}

    // 789 obf: bootstrap.yb._ph
    static method_138(
        arg0: {
            // 789 obf: bootstrap._jv
            ready: () => unknown;

            // 789 obf: bootstrap._kkt
            method_564: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._kkr
            method_563: (arg0: Float32Array) => void;

            // 789 obf: bootstrap._klg
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: CoordFine
    ): undefined {
        if (!field_5172) {
            return;
        }
        field_5194 = arg1;
        SoundManager.method_1296();
        if (arg0.ready()) {
            arg0.method_564(field_5193);
            arg0.method_563(field_5195);
            arg0.getViewMatrix(field_5196);
            field_5191 = field_5193;
            SoundManager.method_1298(field_5193, field_5195);
        }
        for (let var1 = 0; var1 < field_5190.length; var1++) {
            field_5190[var1]!.field_1391!.method_1086();
        }
        if (field_5183 !== null && field_5184 === false) {
            if (field_5183!.method_1206() === SoundInstanceState.field_1301) {
                if (method_4502 !== undefined) {
                    method_4502(field_5183!.method_1208().method_1245());
                }
                field_5184 = true;
            }
        }
        for (let var2 = 0; var2 < field_5188.length; var2++) {
            const var3 = field_5188[var2];
            var3!.method_1233();
            var3!.method_1234();
            var3!.method_1086();
            if (var3!.method_1206() === SoundInstanceState.field_1303 || var3!.method_1206() === SoundInstanceState.STOPPED) {
                if (var3 === field_5175) {
                    field_5175 = undefined;
                    field_5174 = false;
                    var3!.method_1228();
                    field_5188.splice(var2, 1);
                    --var2;
                    if (field_5177 >= 0) {
                        SoundSystem.method_1373(field_5177);
                        field_5177 = -1;
                    }
                } else {
                    const var4: unknown = var3!.method_1222();
                    const var5 = method_4494(var4);
                    if (var4 === SubBussType.field_1330) {
                        if (var5) {
                            if (method_4501 !== undefined && (var3!.method_1208() as ({ method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean }) & { method_1245: () => number }).method_1245() === field_5176) {
                                const var6 = field_5188[var2]!.method_1216();
                                if (var6 !== undefined && var6.type === SoundType.field_1372) {
                                    method_4501(
                                        (
                                            field_5188[var2]!.method_1208() as (
                                                | { method_1245: () => unknown }
                                                | { method_1245: () => number }
                                                | { method_1207: () => boolean }
                                            ) & { method_1245: () => unknown }
                                        ).method_1245()
                                    );
                                }
                            }
                            var3!.method_1228();
                            field_5188.splice(var2, 1);
                            --var2;
                        }
                    } else {
                        var3!.method_1228();
                        field_5188.splice(var2, 1);
                        --var2;
                    }
                }
            } else {
                const var7: unknown = var3!.method_1222();
                if (var7 === SubBussType.field_1330) {
                    const var8 = method_4494(var7);
                    if (var8 === false) {
                        (var3!.method_1225 as (arg0: number) => void)(0.15);
                    }
                }
            }
        }
        let var9 = field_5186;
        for (let var10 = 0; var10 < field_5189.length; var10++) {
            const var11 = field_5189[var10].method_1206();
            if (var11 !== SoundInstanceState.field_1304) {
                --var9;
            }
        }
    }

    // 789 obf: bootstrap.yb._kgd
    static method_1374(arg0?: {
        // 789 obf: bootstrap._pqf
        method_1216: () => { type: number };

        // 789 obf: bootstrap._pqs
        method_1225: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1216();
        if (var1.type === SoundType.field_1364) {
            arg0.method_1225();
        } else {
            arg0.method_1225();
        }
    }

    // 789 obf: bootstrap.yb._kgf
    static method_1375(arg0?: {
        // 789 obf: bootstrap._pqf
        method_1216: () => { is3D: unknown; maxDistance: number };

        // 789 obf: bootstrap._bct
        method_573: () => unknown;
        // 789 obf: bootstrap._kfa
        field_1374: unknown;

        // 789 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_1216();
        if (var1.is3D) {
            if (method_4504(field_5194, arg0.method_573() as number[], var1.maxDistance)) {
                if (arg0.field_1374 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 789 obf: bootstrap.yb._kgh
    static method_1376(arg0: number): void {
        field_5198 = arg0;
    }

    // 789 obf: bootstrap.yb._kgi
    static method_1377(arg0: boolean): void {
        field_5199 = arg0;
        if (!field_5199) {
            SoundSystem.method_1378(true);
        }
    }

    // 789 obf: bootstrap.yb._kgj
    // 789 obf: bootstrap.yb.af
    static method_1379(arg0?: number[]): void {
        if (!field_5172) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            method_4508(arg0[var1]);
        }
    }

    // 789 obf: bootstrap.yb._kgk
    static readonly method_1380: (arg0: number) => void = method_4508;

    // 789 obf: bootstrap.yb._kgt
    static method_1373(arg0: number, arg1?: boolean): void {
        SoundSystem.method_1381(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
    }

    // 789 obf: bootstrap.yb._kgv
    static method_1381(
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
        if (!field_5172) {
            return;
        }
        if (!field_5163) {
            return;
        }
        if (field_5174) {
            field_5177 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.method_1378(false);
            return;
        }
        if (method_4511(arg0, true)) {
            return;
        }
        const var1 = method_4512(SoundType.field_1372);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_5183) {
                var1[var2]!.method_1225(2);
            }
        }
        if (field_5183 != null && field_5183.method_1208().method_1245() === arg0) {
            field_5183.start();
            field_5183 = null;
            field_5176 = arg0;
            return;
        }
        const var3 = method_4509(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1391: unknown }).field_1391;
        const var5 = (method_4505 as ((arg0: typeof var4) => { method_1206: () => number } | undefined) & typeof method_4505)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_1221: (arg0: number) => void }).method_1221(
            arg1 === undefined || arg1 === false ? SubBussType.field_1330 : BussType.field_1325
        );
        (var5 as typeof var5 & { method_1209: (arg0: number) => void }).method_1209(arg2 / 255);
        (var5 as typeof var5 & { method_1212: (arg0: boolean, arg1: number) => void }).method_1212(false, 0);
        const var6 = {
            field_1380: var5,
            field_1390: SoundSystem,
            type: SoundType.field_1372
        };
        (
            var5 as typeof var5 & {
                method_1215: (arg0: { field_1380: { method_1206: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1215(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_1210: (arg0: boolean) => void }).method_1210(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.field_101;
            const var9 = arg8 * MapConstants.field_101;
            (var5 as typeof var5 & { method_1217: (arg0: number, arg1: number) => void }).method_1217(var8, var9);
            const var10 = new method_4495(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_1214: (
                        arg0: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: {
                                // 789 obf: bootstrap._kgw
                                field_1380: { method_1216: () => { type: number } };
                                // 789 obf: bootstrap._ttc
                                field_1312: unknown;

                                // 789 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: unknown) => void;

                                // 789 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;

                                // 789 obf: bootstrap._jso
                                method_1272: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                // 789 obf: bootstrap._jq
                                field_1342: unknown;
                                // 789 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 789 obf: bootstrap._jrf
                                field_1320: number;
                                // 789 obf: bootstrap._khr
                                field_1381: Float32Array;
                                // 789 obf: bootstrap._kht
                                field_1382: Float32Array;
                                // 789 obf: bootstrap._khv
                                field_1383: Float32Array;
                                // 789 obf: bootstrap._khx
                                field_1384: Float32Array;
                                // 789 obf: bootstrap.level
                                level: unknown;
                                // 789 obf: bootstrap._tte
                                field_1313: boolean;
                                // 789 obf: bootstrap._ttf
                                field_1314: number;
                                // 789 obf: bootstrap._tth
                                field_1315: number;

                                // 789 obf: bootstrap._jse
                                method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 789 obf: bootstrap._tti
                                field_1316: unknown;
                                // 789 obf: bootstrap._khk
                                field_1385: boolean;

                                // 789 obf: bootstrap._jsc
                                method_1273: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 789 obf: bootstrap._khj
                                field_1379: number[];
                            }
                        ) => void,
                        arg1: {
                            // 789 obf: bootstrap.yb.Z._kgw
                            field_1380: unknown;
                            // 789 obf: bootstrap.yb.Z._khd
                            field_1375: number;
                            // 789 obf: bootstrap.yb.Z._khe
                            field_1377: number;
                            // 789 obf: bootstrap.yb.Z._khg
                            field_1376: number;
                            // 789 obf: bootstrap.yb.Z.level
                            level: number;
                            // 789 obf: bootstrap.yb.Z.width
                            width: number;
                            // 789 obf: bootstrap.yb.Z.length
                            length: number;
                            // 789 obf: bootstrap.yb.Z._jq
                            field_1342: number;
                            // 789 obf: bootstrap.yb.Z.maxDistance
                            maxDistance: number;
                            // 789 obf: bootstrap.yb.Z._khi
                            field_1317: boolean;
                            // 789 obf: bootstrap.yb.Z._khj
                            field_1379: unknown[];
                            // 789 obf: bootstrap.yb.Z._khk
                            field_1385: boolean;
                        }
                    ) => void;
                }
            ).method_1214(method_4497, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        field_5176 = arg0;
        (method_4498 as ((arg0: typeof var5) => void) & typeof method_4498)(var5);
        if (method_4502 !== undefined) {
            method_4502(field_5176);
        }
    }

    // 789 obf: bootstrap.yb._kgz
    static method_1382(arg0: number, arg1: number): undefined {
        if (!field_5172) {
            return;
        }
        if (!field_5163) {
            return;
        }
        const var1 = method_4509(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1391: unknown }).field_1391;
        const var3 = (method_4505 as ((arg0: typeof var2) => { method_1206: () => number } | undefined) & typeof method_4505)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_1221: (arg0: number) => void }).method_1221(SubBussType.field_1330);
        (var3 as typeof var3 & { method_1209: (arg0: number) => void }).method_1209(arg1 / 255);
        (var3 as typeof var3 & { method_1212: (arg0: boolean, arg1: number) => void }).method_1212(false, 0);
        const var4 = {
            field_1380: var3,
            field_1390: SoundSystem,
            type: SoundType.field_1372
        };
        (
            var3 as typeof var3 & {
                method_1215: (arg0: { field_1380: { method_1206: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_1215(var4);
        (var3 as typeof var3 & { method_1227: () => void }).method_1227();
        if (field_5183 !== null) {
            field_5183!.method_1225();
        }
        (field_5183 as
            | {
                  method_1206: () => number;
                  method_1208: () => { method_1245: () => unknown } | { method_1245: () => number };
                  start: () => void;
                  method_1225: () => void;
              }
            | { method_1206: () => number }
            | null
            | undefined) = var3;
        field_5184 = false;
        (method_4498 as ((arg0: typeof var3) => void) & typeof method_4498)(var3);
    }

    // 789 obf: bootstrap.yb._khb
    static method_1378(arg0: boolean): undefined {
        if (!field_5172) {
            return;
        }
        if (!field_5163) {
            return;
        }
        const var1 = method_4512(SoundType.field_1372);
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2]!.method_1208().method_1245();
            var1[var2]!.method_1225(2);
            if (method_4501 !== undefined && arg0) {
                method_4501(
                    (
                        field_5188[var2]!.method_1208() as (
                            { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean }
                        ) & {
                            method_1245: () => unknown;
                        }
                    ).method_1245()
                );
            }
        }
        field_5176 = -1;
        field_5177 = -1;
    }

    // 789 obf: bootstrap.yb._khc
    static method_1383(arg0: number, arg1?: number): undefined {
        if (!field_5172) {
            return;
        }
        if (field_5174) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_4512(SoundType.field_1372);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_1226(150);
                }
            }
            field_5177 = field_5176;
            field_5176 = -1;
            const var3 = method_4509(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1391: unknown }).field_1391;
            const var5 = (method_4505 as ((arg0: typeof var4) => { method_1206: () => number } | undefined) & typeof method_4505)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_1221: (arg0: number) => void }).method_1221(SubBussType.field_1330);
            (var5 as typeof var5 & { method_1209: (arg0: number) => void }).method_1209(1);
            (var5 as typeof var5 & { method_1212: (arg0: boolean, arg1: number) => void }).method_1212(false, 0);
            const var6 = {
                field_1380: var5,
                field_1390: SoundSystem,
                type: SoundType.field_1372
            };
            (
                var5 as typeof var5 & {
                    method_1215: (arg0: { field_1380: { method_1206: () => number }; field_1390: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_1215(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_5174 = true;
            field_5175 = var5;
            (method_4498 as ((arg0: typeof var5) => void) & typeof method_4498)(var5);
        }
    }

    // 789 obf: bootstrap.yb._khl
    static method_1384(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._kex
            method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

            // 789 obf: bootstrap._kez
            method_1358: (
                arg0: unknown,
                arg1: {
                    field_1374: unknown;
                    method_1231: (arg0: number, arg1: boolean) => void;
                    method_1219: (arg0: unknown) => void;
                    method_1216: () => { type: unknown };
                    method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                    method_1232: () => unknown;
                    start: () => void;
                    method_1206: () => number;
                    method_1225: () => void;
                    method_1227: () => void;
                    method_1233: () => void;
                    method_1234: () => void;
                    method_1086: () => void;
                    method_1228: () => void;
                    method_1222: () => unknown;
                },
                arg2: number
            ) => undefined;

            // 789 obf: bootstrap._kfc
            method_1359: (arg0: unknown) => undefined;

            // 789 obf: bootstrap._kfd
            method_1360: (arg0: unknown) => undefined;

            // 789 obf: bootstrap._kff
            method_1361: (arg0: unknown) => undefined;

            // 789 obf: bootstrap._kfg
            method_1362: () => void;

            // 789 obf: bootstrap._kfi
            method_1363: (arg0: boolean) => void;

            // 789 obf: bootstrap._kfk
            method_1364: () => void;

            // 789 obf: bootstrap._kfm
            method_1365: () => void;

            // 789 obf: bootstrap._kfo
            method_1366: () => void;

            // 789 obf: bootstrap._kfp
            method_1367: () => void;

            // 789 obf: bootstrap._kfq
            method_1368: () => void;

            // 789 obf: bootstrap._kfr
            method_1369: () => void;

            // 789 obf: bootstrap._kft
            method_1370: () => void;

            // 789 obf: bootstrap._bi
            method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

            // 789 obf: bootstrap._ehq
            addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

            // 789 obf: bootstrap._kfu
            method_1371: (arg0: unknown, arg1: number) => void;

            // 789 obf: bootstrap._kfw
            method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

            // 789 obf: bootstrap._kfx
            method_1088: (arg0?: unknown) => void;

            // 789 obf: bootstrap._ph
            method_138: (
                arg0: {
                    // 789 obf: bootstrap._jv
                    ready: () => unknown;

                    // 789 obf: bootstrap._kkt
                    method_564: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._kkr
                    method_563: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._klg
                    getViewMatrix: (arg0: Float32Array) => void;
                },
                arg1: CoordFine
            ) => undefined;

            // 789 obf: bootstrap._kgt
            method_1373: (arg0: number, arg1?: boolean) => void;

            // 789 obf: bootstrap._kgd
            method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;

            // 789 obf: bootstrap._kgf
            method_1375: (arg0?: {
                method_1216: () => { is3D: unknown; maxDistance: unknown };
                method_573: () => unknown;
                field_1374: unknown;
                start: () => void;
            }) => undefined;

            // 789 obf: bootstrap._kgh
            method_1376: (arg0: number) => void;

            // 789 obf: bootstrap._kgi
            method_1377: (arg0: boolean) => void;

            // 789 obf: bootstrap._khb
            method_1378: (arg0: boolean) => undefined;

            // 789 obf: bootstrap._kgj
            method_1379: (arg0?: number[]) => undefined;

            // 789 obf: bootstrap._kgk
            method_1380: (arg0: number) => undefined;

            // 789 obf: bootstrap._kgv
            method_1381: (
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

            // 789 obf: bootstrap._kgz
            method_1382: (arg0: number, arg1: number) => undefined;

            // 789 obf: bootstrap._khc
            method_1383: (arg0: number, arg1?: number) => undefined;

            // 789 obf: bootstrap._khl
            method_1384: (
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

            // 789 obf: bootstrap._kho
            method_1385: (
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

            // 789 obf: bootstrap._kia
            method_1386: (
                arg0:
                    | {
                          method_1219: (arg0: unknown) => void;
                          method_1216: () => { type: unknown };
                          method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                          field_1374: unknown;
                          method_1232: () => unknown;
                          start: () => void;
                          method_1206: () => number;
                          method_1225: () => void;
                          method_1227: () => void;
                          method_1233: () => void;
                          method_1234: () => void;
                          method_1086: () => void;
                          method_1228: () => void;
                          method_1222: () => unknown;
                      }
                    | undefined
            ) => undefined;

            // 789 obf: bootstrap._kib
            method_1387: (arg0: unknown, arg1?: boolean) => undefined;

            // 789 obf: bootstrap._it
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
        },
        arg6: number,
        arg7: SoundBounds,
        arg8: number[],
        arg9: number,
        arg10?: number
    ): { method_1206: () => number } | undefined {
        if (!field_5172) {
            return undefined;
        }
        if (arg9 < 0) {
            arg9 = 0;
        }
        arg3 = Math.max(0, Math.min(arg3, 255));
        arg10 = Math.max(0, arg10!);
        if (arg6 === undefined) {
            arg6 = SoundShape.field_1166;
        }
        if (arg6 !== SoundShape.field_1166) {
            if (!method_4504(field_5194, arg8, arg7 !== undefined ? arg7.maxDistance : 0)) {
                return undefined;
            }
        }
        if (arg10 === undefined || arg10 <= 0) {
            arg10 = 1;
        }
        if (arg4 === undefined) {
            arg4 = SubBussType.field_1329;
        }
        const var1 = method_4509(arg1, false);
        if (var1 === undefined) {
            return undefined;
        }
        const var2 = (var1 as typeof var1 & { field_1391: unknown }).field_1391;
        const var3 = (method_4505 as ((arg0: typeof var2) => { method_1206: () => number } | undefined) & typeof method_4505)(var2);
        if (var3 === undefined) {
            return undefined;
        }
        (var3 as typeof var3 & { method_1221: (arg0: unknown) => void }).method_1221(arg4);
        (
            var3 as typeof var3 & {
                method_1219: (arg0: {
                    // 789 obf: bootstrap._kex
                    method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

                    // 789 obf: bootstrap._kez
                    method_1358: (
                        arg0: unknown,
                        arg1: {
                            field_1374: unknown;
                            method_1231: (arg0: number, arg1: boolean) => void;
                            method_1219: (arg0: unknown) => void;
                            method_1216: () => { type: unknown };
                            method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                            method_1232: () => unknown;
                            start: () => void;
                            method_1206: () => number;
                            method_1225: () => void;
                            method_1227: () => void;
                            method_1233: () => void;
                            method_1234: () => void;
                            method_1086: () => void;
                            method_1228: () => void;
                            method_1222: () => unknown;
                        },
                        arg2: number
                    ) => undefined;

                    // 789 obf: bootstrap._kfc
                    method_1359: (arg0: unknown) => undefined;

                    // 789 obf: bootstrap._kfd
                    method_1360: (arg0: unknown) => undefined;

                    // 789 obf: bootstrap._kff
                    method_1361: (arg0: unknown) => undefined;

                    // 789 obf: bootstrap._kfg
                    method_1362: () => void;

                    // 789 obf: bootstrap._kfi
                    method_1363: (arg0: boolean) => void;

                    // 789 obf: bootstrap._kfk
                    method_1364: () => void;

                    // 789 obf: bootstrap._kfm
                    method_1365: () => void;

                    // 789 obf: bootstrap._kfo
                    method_1366: () => void;

                    // 789 obf: bootstrap._kfp
                    method_1367: () => void;

                    // 789 obf: bootstrap._kfq
                    method_1368: () => void;

                    // 789 obf: bootstrap._kfr
                    method_1369: () => void;

                    // 789 obf: bootstrap._kft
                    method_1370: () => void;

                    // 789 obf: bootstrap._bi
                    method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;

                    // 789 obf: bootstrap._ehq
                    addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;

                    // 789 obf: bootstrap._kfu
                    method_1371: (arg0: unknown, arg1: number) => void;

                    // 789 obf: bootstrap._kfw
                    method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                    // 789 obf: bootstrap._kfx
                    method_1088: (arg0?: unknown) => void;

                    // 789 obf: bootstrap._ph
                    method_138: (
                        arg0: {
                            // 789 obf: bootstrap._jv
                            ready: () => unknown;

                            // 789 obf: bootstrap._kkt
                            method_564: (arg0: Float32Array) => void;

                            // 789 obf: bootstrap._kkr
                            method_563: (arg0: Float32Array) => void;

                            // 789 obf: bootstrap._klg
                            getViewMatrix: (arg0: Float32Array) => void;
                        },
                        arg1: CoordFine
                    ) => undefined;

                    // 789 obf: bootstrap._kgt
                    method_1373: (arg0: number, arg1?: boolean) => void;

                    // 789 obf: bootstrap._kgd
                    method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;

                    // 789 obf: bootstrap._kgf
                    method_1375: (arg0?: {
                        method_1216: () => { is3D: unknown; maxDistance: unknown };
                        method_573: () => unknown;
                        field_1374: unknown;
                        start: () => void;
                    }) => undefined;

                    // 789 obf: bootstrap._kgh
                    method_1376: (arg0: number) => void;

                    // 789 obf: bootstrap._kgi
                    method_1377: (arg0: boolean) => void;

                    // 789 obf: bootstrap._khb
                    method_1378: (arg0: boolean) => undefined;

                    // 789 obf: bootstrap._kgj
                    method_1379: (arg0?: number[]) => undefined;

                    // 789 obf: bootstrap._kgk
                    method_1380: (arg0: number) => undefined;

                    // 789 obf: bootstrap._kgv
                    method_1381: (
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

                    // 789 obf: bootstrap._kgz
                    method_1382: (arg0: number, arg1: number) => undefined;

                    // 789 obf: bootstrap._khc
                    method_1383: (arg0: number, arg1?: number) => undefined;

                    // 789 obf: bootstrap._khl
                    method_1384: (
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

                    // 789 obf: bootstrap._kho
                    method_1385: (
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

                    // 789 obf: bootstrap._kia
                    method_1386: (
                        arg0:
                            | {
                                  method_1219: (arg0: unknown) => void;
                                  method_1216: () => { type: unknown };
                                  method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                  field_1374: unknown;
                                  method_1232: () => unknown;
                                  start: () => void;
                                  method_1206: () => number;
                                  method_1225: () => void;
                                  method_1227: () => void;
                                  method_1233: () => void;
                                  method_1234: () => void;
                                  method_1086: () => void;
                                  method_1228: () => void;
                                  method_1222: () => unknown;
                              }
                            | undefined
                    ) => undefined;

                    // 789 obf: bootstrap._kib
                    method_1387: (arg0: unknown, arg1?: boolean) => undefined;

                    // 789 obf: bootstrap._it
                    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                }) => void;
            }
        ).method_1219(arg5);
        if (arg6 !== SoundShape.field_1166) {
            (var3 as typeof var3 & { method_1210: (arg0: boolean) => void }).method_1210(true);
            (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
            const var4 = arg7 !== undefined ? arg7.field_1342 * MapConstants.field_101 : 0;
            const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.field_101 : 0;
            (var3 as typeof var3 & { method_1217: (arg0: number, arg1: number) => void }).method_1217(var4, var5);
            if (arg6 === SoundShape.field_1162) {
                const var6: {
                    // 789 obf: bootstrap.yb.Z._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.Z._khd
                    field_1375: number;
                    // 789 obf: bootstrap.yb.Z._khe
                    field_1377: number;
                    // 789 obf: bootstrap.yb.Z._khg
                    field_1376: number;
                    // 789 obf: bootstrap.yb.Z.level
                    level: number;
                    // 789 obf: bootstrap.yb.Z.width
                    width: number;
                    // 789 obf: bootstrap.yb.Z.length
                    length: number;
                    // 789 obf: bootstrap.yb.Z._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.Z.maxDistance
                    maxDistance: number;
                    // 789 obf: bootstrap.yb.Z._khi
                    field_1317: boolean;
                    // 789 obf: bootstrap.yb.Z._khj
                    field_1379: unknown[];
                    // 789 obf: bootstrap.yb.Z._khk
                    field_1385: boolean;
                } = new (
                    method_4495 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 789 obf: bootstrap.yb.Z._kgw
                        field_1380: unknown;
                        // 789 obf: bootstrap.yb.Z._khd
                        field_1375: number;
                        // 789 obf: bootstrap.yb.Z._khe
                        field_1377: number;
                        // 789 obf: bootstrap.yb.Z._khg
                        field_1376: number;
                        // 789 obf: bootstrap.yb.Z.level
                        level: number;
                        // 789 obf: bootstrap.yb.Z.width
                        width: number;
                        // 789 obf: bootstrap.yb.Z.length
                        length: number;
                        // 789 obf: bootstrap.yb.Z._jq
                        field_1342: number;
                        // 789 obf: bootstrap.yb.Z.maxDistance
                        maxDistance: number;
                        // 789 obf: bootstrap.yb.Z._khi
                        field_1317: boolean;
                        // 789 obf: bootstrap.yb.Z._khj
                        field_1379: unknown[];
                        // 789 obf: bootstrap.yb.Z._khk
                        field_1385: boolean;
                    }) &
                        typeof method_4495
                )(var3, arg8, arg9, arg7);
                (
                    var3 as typeof var3 & {
                        method_1214: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 789 obf: bootstrap._kgw
                                    field_1380: { method_1216: () => { type: number } };
                                    // 789 obf: bootstrap._ttc
                                    field_1312: unknown;

                                    // 789 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap._jso
                                    method_1272: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 789 obf: bootstrap._jq
                                    field_1342: unknown;
                                    // 789 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 789 obf: bootstrap._jrf
                                    field_1320: number;
                                    // 789 obf: bootstrap._khr
                                    field_1381: Float32Array;
                                    // 789 obf: bootstrap._kht
                                    field_1382: Float32Array;
                                    // 789 obf: bootstrap._khv
                                    field_1383: Float32Array;
                                    // 789 obf: bootstrap._khx
                                    field_1384: Float32Array;
                                    // 789 obf: bootstrap.level
                                    level: unknown;
                                    // 789 obf: bootstrap._tte
                                    field_1313: boolean;
                                    // 789 obf: bootstrap._ttf
                                    field_1314: number;
                                    // 789 obf: bootstrap._tth
                                    field_1315: number;

                                    // 789 obf: bootstrap._jse
                                    method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 789 obf: bootstrap._tti
                                    field_1316: unknown;
                                    // 789 obf: bootstrap._khk
                                    field_1385: boolean;

                                    // 789 obf: bootstrap._jsc
                                    method_1273: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 789 obf: bootstrap._khj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 789 obf: bootstrap.yb.Z._kgw
                                field_1380: unknown;
                                // 789 obf: bootstrap.yb.Z._khd
                                field_1375: number;
                                // 789 obf: bootstrap.yb.Z._khe
                                field_1377: number;
                                // 789 obf: bootstrap.yb.Z._khg
                                field_1376: number;
                                // 789 obf: bootstrap.yb.Z.level
                                level: number;
                                // 789 obf: bootstrap.yb.Z.width
                                width: number;
                                // 789 obf: bootstrap.yb.Z.length
                                length: number;
                                // 789 obf: bootstrap.yb.Z._jq
                                field_1342: number;
                                // 789 obf: bootstrap.yb.Z.maxDistance
                                maxDistance: number;
                                // 789 obf: bootstrap.yb.Z._khi
                                field_1317: boolean;
                                // 789 obf: bootstrap.yb.Z._khj
                                field_1379: unknown[];
                                // 789 obf: bootstrap.yb.Z._khk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1214(method_4497, var6);
            } else if (arg6 === SoundShape.field_1163) {
                const var7: {
                    // 789 obf: bootstrap.yb.Z._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.Z._khd
                    field_1375: number;
                    // 789 obf: bootstrap.yb.Z._khe
                    field_1377: number;
                    // 789 obf: bootstrap.yb.Z._khg
                    field_1376: number;
                    // 789 obf: bootstrap.yb.Z.level
                    level: number;
                    // 789 obf: bootstrap.yb.Z.width
                    width: number;
                    // 789 obf: bootstrap.yb.Z.length
                    length: number;
                    // 789 obf: bootstrap.yb.Z._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.Z.maxDistance
                    maxDistance: number;
                    // 789 obf: bootstrap.yb.Z._khi
                    field_1317: boolean;
                    // 789 obf: bootstrap.yb.Z._khj
                    field_1379: unknown[];
                    // 789 obf: bootstrap.yb.Z._khk
                    field_1385: boolean;
                } = new (
                    method_4495 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 789 obf: bootstrap.yb.Z._kgw
                        field_1380: unknown;
                        // 789 obf: bootstrap.yb.Z._khd
                        field_1375: number;
                        // 789 obf: bootstrap.yb.Z._khe
                        field_1377: number;
                        // 789 obf: bootstrap.yb.Z._khg
                        field_1376: number;
                        // 789 obf: bootstrap.yb.Z.level
                        level: number;
                        // 789 obf: bootstrap.yb.Z.width
                        width: number;
                        // 789 obf: bootstrap.yb.Z.length
                        length: number;
                        // 789 obf: bootstrap.yb.Z._jq
                        field_1342: number;
                        // 789 obf: bootstrap.yb.Z.maxDistance
                        maxDistance: number;
                        // 789 obf: bootstrap.yb.Z._khi
                        field_1317: boolean;
                        // 789 obf: bootstrap.yb.Z._khj
                        field_1379: unknown[];
                        // 789 obf: bootstrap.yb.Z._khk
                        field_1385: boolean;
                    }) &
                        typeof method_4495
                )(var3, arg8, arg9, arg7);
                var7.field_1385 = false;
                (
                    var3 as typeof var3 & {
                        method_1214: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 789 obf: bootstrap._ttc
                                    field_1312: unknown;

                                    // 789 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 789 obf: bootstrap._khd
                                    field_1375: number;
                                    // 789 obf: bootstrap._khg
                                    field_1376: number;
                                    // 789 obf: bootstrap._khe
                                    field_1377: unknown;
                                    // 789 obf: bootstrap._jq
                                    field_1342: number;
                                    // 789 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 789 obf: bootstrap.width
                                    width: number;
                                    // 789 obf: bootstrap.length
                                    length: number;

                                    // 789 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap._jso
                                    method_1272: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 789 obf: bootstrap._jrf
                                    field_1320: number;
                                    // 789 obf: bootstrap._khq
                                    field_1378: Float32Array;
                                    // 789 obf: bootstrap.level
                                    level: unknown;
                                    // 789 obf: bootstrap._tte
                                    field_1313: boolean;
                                    // 789 obf: bootstrap._ttf
                                    field_1314: number;
                                    // 789 obf: bootstrap._tth
                                    field_1315: number;

                                    // 789 obf: bootstrap._jse
                                    method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 789 obf: bootstrap._tti
                                    field_1316: unknown;
                                    // 789 obf: bootstrap._khj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 789 obf: bootstrap.yb.Z._kgw
                                field_1380: unknown;
                                // 789 obf: bootstrap.yb.Z._khd
                                field_1375: number;
                                // 789 obf: bootstrap.yb.Z._khe
                                field_1377: number;
                                // 789 obf: bootstrap.yb.Z._khg
                                field_1376: number;
                                // 789 obf: bootstrap.yb.Z.level
                                level: number;
                                // 789 obf: bootstrap.yb.Z.width
                                width: number;
                                // 789 obf: bootstrap.yb.Z.length
                                length: number;
                                // 789 obf: bootstrap.yb.Z._jq
                                field_1342: number;
                                // 789 obf: bootstrap.yb.Z.maxDistance
                                maxDistance: number;
                                // 789 obf: bootstrap.yb.Z._khi
                                field_1317: boolean;
                                // 789 obf: bootstrap.yb.Z._khj
                                field_1379: unknown[];
                                // 789 obf: bootstrap.yb.Z._khk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1214(method_4496, var7);
            } else if (arg6 === SoundShape.field_1164) {
                const var8: {
                    // 789 obf: bootstrap.yb.Z._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.Z._khd
                    field_1375: number;
                    // 789 obf: bootstrap.yb.Z._khe
                    field_1377: number;
                    // 789 obf: bootstrap.yb.Z._khg
                    field_1376: number;
                    // 789 obf: bootstrap.yb.Z.level
                    level: number;
                    // 789 obf: bootstrap.yb.Z.width
                    width: number;
                    // 789 obf: bootstrap.yb.Z.length
                    length: number;
                    // 789 obf: bootstrap.yb.Z._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.Z.maxDistance
                    maxDistance: number;
                    // 789 obf: bootstrap.yb.Z._khi
                    field_1317: boolean;
                    // 789 obf: bootstrap.yb.Z._khj
                    field_1379: unknown[];
                    // 789 obf: bootstrap.yb.Z._khk
                    field_1385: boolean;
                } = new (
                    method_4495 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 789 obf: bootstrap.yb.Z._kgw
                        field_1380: unknown;
                        // 789 obf: bootstrap.yb.Z._khd
                        field_1375: number;
                        // 789 obf: bootstrap.yb.Z._khe
                        field_1377: number;
                        // 789 obf: bootstrap.yb.Z._khg
                        field_1376: number;
                        // 789 obf: bootstrap.yb.Z.level
                        level: number;
                        // 789 obf: bootstrap.yb.Z.width
                        width: number;
                        // 789 obf: bootstrap.yb.Z.length
                        length: number;
                        // 789 obf: bootstrap.yb.Z._jq
                        field_1342: number;
                        // 789 obf: bootstrap.yb.Z.maxDistance
                        maxDistance: number;
                        // 789 obf: bootstrap.yb.Z._khi
                        field_1317: boolean;
                        // 789 obf: bootstrap.yb.Z._khj
                        field_1379: unknown[];
                        // 789 obf: bootstrap.yb.Z._khk
                        field_1385: boolean;
                    }) &
                        typeof method_4495
                )(var3, arg8, arg9, arg7);
                var8.field_1317 = false;
                (
                    var3 as typeof var3 & {
                        method_1214: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 789 obf: bootstrap._kgw
                                    field_1380: { method_1216: () => { type: number } };
                                    // 789 obf: bootstrap._ttc
                                    field_1312: unknown;

                                    // 789 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap._jso
                                    method_1272: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
                                    // 789 obf: bootstrap._jq
                                    field_1342: unknown;
                                    // 789 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 789 obf: bootstrap._jrf
                                    field_1320: number;
                                    // 789 obf: bootstrap._khr
                                    field_1381: Float32Array;
                                    // 789 obf: bootstrap._kht
                                    field_1382: Float32Array;
                                    // 789 obf: bootstrap._khv
                                    field_1383: Float32Array;
                                    // 789 obf: bootstrap._khx
                                    field_1384: Float32Array;
                                    // 789 obf: bootstrap.level
                                    level: unknown;
                                    // 789 obf: bootstrap._tte
                                    field_1313: boolean;
                                    // 789 obf: bootstrap._ttf
                                    field_1314: number;
                                    // 789 obf: bootstrap._tth
                                    field_1315: number;

                                    // 789 obf: bootstrap._jse
                                    method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 789 obf: bootstrap._tti
                                    field_1316: unknown;
                                    // 789 obf: bootstrap._khk
                                    field_1385: boolean;

                                    // 789 obf: bootstrap._jsc
                                    method_1273: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                    // 789 obf: bootstrap._khj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 789 obf: bootstrap.yb.Z._kgw
                                field_1380: unknown;
                                // 789 obf: bootstrap.yb.Z._khd
                                field_1375: number;
                                // 789 obf: bootstrap.yb.Z._khe
                                field_1377: number;
                                // 789 obf: bootstrap.yb.Z._khg
                                field_1376: number;
                                // 789 obf: bootstrap.yb.Z.level
                                level: number;
                                // 789 obf: bootstrap.yb.Z.width
                                width: number;
                                // 789 obf: bootstrap.yb.Z.length
                                length: number;
                                // 789 obf: bootstrap.yb.Z._jq
                                field_1342: number;
                                // 789 obf: bootstrap.yb.Z.maxDistance
                                maxDistance: number;
                                // 789 obf: bootstrap.yb.Z._khi
                                field_1317: boolean;
                                // 789 obf: bootstrap.yb.Z._khj
                                field_1379: unknown[];
                                // 789 obf: bootstrap.yb.Z._khk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1214(method_4497, var8);
            } else if (arg6 === SoundShape.field_1165) {
                const var9: {
                    // 789 obf: bootstrap.yb.Z._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.Z._khd
                    field_1375: number;
                    // 789 obf: bootstrap.yb.Z._khe
                    field_1377: number;
                    // 789 obf: bootstrap.yb.Z._khg
                    field_1376: number;
                    // 789 obf: bootstrap.yb.Z.level
                    level: number;
                    // 789 obf: bootstrap.yb.Z.width
                    width: number;
                    // 789 obf: bootstrap.yb.Z.length
                    length: number;
                    // 789 obf: bootstrap.yb.Z._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.Z.maxDistance
                    maxDistance: number;
                    // 789 obf: bootstrap.yb.Z._khi
                    field_1317: boolean;
                    // 789 obf: bootstrap.yb.Z._khj
                    field_1379: unknown[];
                    // 789 obf: bootstrap.yb.Z._khk
                    field_1385: boolean;
                } = new (
                    method_4495 as (new (
                        arg0: typeof var3,
                        arg1: typeof arg8,
                        arg2: number,
                        arg3: typeof arg7
                    ) => {
                        // 789 obf: bootstrap.yb.Z._kgw
                        field_1380: unknown;
                        // 789 obf: bootstrap.yb.Z._khd
                        field_1375: number;
                        // 789 obf: bootstrap.yb.Z._khe
                        field_1377: number;
                        // 789 obf: bootstrap.yb.Z._khg
                        field_1376: number;
                        // 789 obf: bootstrap.yb.Z.level
                        level: number;
                        // 789 obf: bootstrap.yb.Z.width
                        width: number;
                        // 789 obf: bootstrap.yb.Z.length
                        length: number;
                        // 789 obf: bootstrap.yb.Z._jq
                        field_1342: number;
                        // 789 obf: bootstrap.yb.Z.maxDistance
                        maxDistance: number;
                        // 789 obf: bootstrap.yb.Z._khi
                        field_1317: boolean;
                        // 789 obf: bootstrap.yb.Z._khj
                        field_1379: unknown[];
                        // 789 obf: bootstrap.yb.Z._khk
                        field_1385: boolean;
                    }) &
                        typeof method_4495
                )(var3, arg8, arg9, arg7);
                var9.field_1385 = false;
                var9.field_1317 = false;
                (
                    var3 as typeof var3 & {
                        method_1214: (
                            arg0: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: {
                                    // 789 obf: bootstrap._ttc
                                    field_1312: unknown;

                                    // 789 obf: bootstrap.setPosition
                                    setPosition: (arg0: unknown, arg1: unknown) => void;
                                    // 789 obf: bootstrap._khd
                                    field_1375: number;
                                    // 789 obf: bootstrap._khg
                                    field_1376: number;
                                    // 789 obf: bootstrap._khe
                                    field_1377: unknown;
                                    // 789 obf: bootstrap._jq
                                    field_1342: number;
                                    // 789 obf: bootstrap.maxDistance
                                    maxDistance: number;
                                    // 789 obf: bootstrap.width
                                    width: number;
                                    // 789 obf: bootstrap.length
                                    length: number;

                                    // 789 obf: bootstrap.setVelocity
                                    setVelocity: (arg0: unknown, arg1: unknown) => void;

                                    // 789 obf: bootstrap._jso
                                    method_1272: (arg0: unknown, arg1: number[], arg2: unknown) => void;
                                    // 789 obf: bootstrap._jrf
                                    field_1320: number;
                                    // 789 obf: bootstrap._khq
                                    field_1378: Float32Array;
                                    // 789 obf: bootstrap.level
                                    level: unknown;
                                    // 789 obf: bootstrap._tte
                                    field_1313: boolean;
                                    // 789 obf: bootstrap._ttf
                                    field_1314: number;
                                    // 789 obf: bootstrap._tth
                                    field_1315: number;

                                    // 789 obf: bootstrap._jse
                                    method_1274: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                    // 789 obf: bootstrap._tti
                                    field_1316: unknown;
                                    // 789 obf: bootstrap._khj
                                    field_1379: number[];
                                }
                            ) => void,
                            arg1: {
                                // 789 obf: bootstrap.yb.Z._kgw
                                field_1380: unknown;
                                // 789 obf: bootstrap.yb.Z._khd
                                field_1375: number;
                                // 789 obf: bootstrap.yb.Z._khe
                                field_1377: number;
                                // 789 obf: bootstrap.yb.Z._khg
                                field_1376: number;
                                // 789 obf: bootstrap.yb.Z.level
                                level: number;
                                // 789 obf: bootstrap.yb.Z.width
                                width: number;
                                // 789 obf: bootstrap.yb.Z.length
                                length: number;
                                // 789 obf: bootstrap.yb.Z._jq
                                field_1342: number;
                                // 789 obf: bootstrap.yb.Z.maxDistance
                                maxDistance: number;
                                // 789 obf: bootstrap.yb.Z._khi
                                field_1317: boolean;
                                // 789 obf: bootstrap.yb.Z._khj
                                field_1379: unknown[];
                                // 789 obf: bootstrap.yb.Z._khk
                                field_1385: boolean;
                            }
                        ) => void;
                    }
                ).method_1214(method_4496, var9);
            }
        }
        (var3 as typeof var3 & { method_1209: (arg0: number) => void }).method_1209(arg3 / 255);
        (var3 as typeof var3 & { method_1218: (arg0: number) => void }).method_1218(arg10 / 255);
        (var3 as typeof var3 & { method_1212: (arg0: boolean, arg1: number) => void }).method_1212(arg2 !== 0, arg2);
        (
            var3 as typeof var3 & {
                method_1215: (arg0: {
                    // 789 obf: bootstrap.yb.c._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.c._kgx
                    field_1390: {
                        method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1358: (
                            arg0: unknown,
                            arg1: {
                                field_1374: unknown;
                                method_1231: (arg0: number, arg1: boolean) => void;
                                method_1219: (arg0: {
                                    method_1357: unknown;
                                    method_1358: unknown;
                                    method_1359: unknown;
                                    method_1360: unknown;
                                    method_1361: unknown;
                                    method_1362: unknown;
                                    method_1363: unknown;
                                    method_1364: unknown;
                                    method_1365: unknown;
                                    method_1366: unknown;
                                    method_1367: unknown;
                                    method_1368: unknown;
                                    method_1369: unknown;
                                    method_1370: unknown;
                                    method_27: unknown;
                                    addBuss: unknown;
                                    method_1371: unknown;
                                    method_1372: unknown;
                                    method_1088: unknown;
                                    method_138: unknown;
                                    method_1373: unknown;
                                    method_1374: unknown;
                                    method_1375: unknown;
                                    method_1376: unknown;
                                    method_1377: unknown;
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
                                    mainDraw: unknown;
                                }) => void;
                                method_1216: () => { type: unknown };
                                method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                method_1232: () => unknown;
                                start: () => void;
                                method_1206: () => number;
                                method_1225: () => void;
                                method_1227: () => void;
                                method_1233: () => void;
                                method_1234: () => void;
                                method_1086: () => void;
                                method_1228: () => void;
                                method_1222: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1359: (arg0: unknown) => undefined;
                        method_1360: (arg0: unknown) => undefined;
                        method_1361: (arg0: unknown) => undefined;
                        method_1362: () => void;
                        method_1363: (arg0: boolean) => void;
                        method_1364: () => void;
                        method_1365: () => void;
                        method_1366: () => void;
                        method_1367: () => void;
                        method_1368: () => void;
                        method_1369: () => void;
                        method_1370: () => void;
                        method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1371: (arg0: unknown, arg1: number) => void;
                        method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1088: (arg0?: unknown) => void;
                        method_138: (
                            arg0: {
                                // 789 obf: bootstrap._jv
                                ready: () => unknown;

                                // 789 obf: bootstrap._kkt
                                method_564: (arg0: Float32Array) => void;

                                // 789 obf: bootstrap._kkr
                                method_563: (arg0: Float32Array) => void;

                                // 789 obf: bootstrap._klg
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1373: (arg0: number, arg1?: boolean) => void;
                        method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
                        method_1375: (arg0?: {
                            method_1216: () => { is3D: unknown; maxDistance: unknown };
                            method_573: () => unknown;
                            field_1374: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1376: (arg0: number) => void;
                        method_1377: (arg0: boolean) => void;
                        method_1378: (arg0: boolean) => undefined;
                        method_1379: (arg0?: number[]) => undefined;
                        method_1380: (arg0: number) => undefined;
                        method_1381: (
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
                        method_1382: (arg0: number, arg1: number) => undefined;
                        method_1383: (arg0: number, arg1?: number) => undefined;
                        method_1384: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1359: (arg0: unknown) => unknown;
                                method_1360: (arg0: unknown) => unknown;
                                method_1361: (arg0: unknown) => unknown;
                                method_1362: () => unknown;
                                method_1363: (arg0: unknown) => unknown;
                                method_1364: () => unknown;
                                method_1365: () => unknown;
                                method_1366: () => unknown;
                                method_1367: () => unknown;
                                method_1368: () => unknown;
                                method_1369: () => unknown;
                                method_1370: () => unknown;
                                method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1371: (arg0: unknown, arg1: unknown) => unknown;
                                method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1088: (arg0?: unknown) => unknown;
                                method_138: (arg0: unknown, arg1: unknown) => unknown;
                                method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1374: (arg0?: unknown) => unknown;
                                method_1375: (arg0?: unknown) => unknown;
                                method_1376: (arg0: unknown) => unknown;
                                method_1377: (arg0: unknown) => unknown;
                                method_1378: (arg0: unknown) => unknown;
                                method_1379: (arg0?: unknown) => unknown;
                                method_1380: (arg0: unknown) => unknown;
                                method_1381: (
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
                                method_1382: (arg0: unknown, arg1: unknown) => unknown;
                                method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1384: (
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
                                method_1385: (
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
                                method_1386: (arg0: unknown) => unknown;
                                method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1385: (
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
                        method_1386: (
                            arg0:
                                | {
                                      method_1219: (arg0: {
                                          method_1357: unknown;
                                          method_1358: unknown;
                                          method_1359: unknown;
                                          method_1360: unknown;
                                          method_1361: unknown;
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_27: unknown;
                                          addBuss: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1088: unknown;
                                          method_138: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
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
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1216: () => { type: unknown };
                                      method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                      field_1374: unknown;
                                      method_1232: () => unknown;
                                      start: () => void;
                                      method_1206: () => number;
                                      method_1225: () => void;
                                      method_1227: () => void;
                                      method_1233: () => void;
                                      method_1234: () => void;
                                      method_1086: () => void;
                                      method_1228: () => void;
                                      method_1222: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 789 obf: bootstrap.yb.c.type
                    type: unknown;
                    // 789 obf: bootstrap.yb.c._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.c.maxDistance
                    maxDistance: number;
                }) => void;
            }
        ).method_1215(
            new (
                method_4513 as (new (
                    arg0_2: typeof var3,
                    arg1: typeof arg0,
                    arg2: typeof arg7
                ) => {
                    // 789 obf: bootstrap.yb.c._kgw
                    field_1380: unknown;
                    // 789 obf: bootstrap.yb.c._kgx
                    field_1390: {
                        method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                        method_1358: (
                            arg0: unknown,
                            arg1: {
                                field_1374: unknown;
                                method_1231: (arg0: number, arg1: boolean) => void;
                                method_1219: (arg0: {
                                    method_1357: unknown;
                                    method_1358: unknown;
                                    method_1359: unknown;
                                    method_1360: unknown;
                                    method_1361: unknown;
                                    method_1362: unknown;
                                    method_1363: unknown;
                                    method_1364: unknown;
                                    method_1365: unknown;
                                    method_1366: unknown;
                                    method_1367: unknown;
                                    method_1368: unknown;
                                    method_1369: unknown;
                                    method_1370: unknown;
                                    method_27: unknown;
                                    addBuss: unknown;
                                    method_1371: unknown;
                                    method_1372: unknown;
                                    method_1088: unknown;
                                    method_138: unknown;
                                    method_1373: unknown;
                                    method_1374: unknown;
                                    method_1375: unknown;
                                    method_1376: unknown;
                                    method_1377: unknown;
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
                                    mainDraw: unknown;
                                }) => void;
                                method_1216: () => { type: unknown };
                                method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                method_1232: () => unknown;
                                start: () => void;
                                method_1206: () => number;
                                method_1225: () => void;
                                method_1227: () => void;
                                method_1233: () => void;
                                method_1234: () => void;
                                method_1086: () => void;
                                method_1228: () => void;
                                method_1222: () => unknown;
                            },
                            arg2: number
                        ) => undefined;
                        method_1359: (arg0: unknown) => undefined;
                        method_1360: (arg0: unknown) => undefined;
                        method_1361: (arg0: unknown) => undefined;
                        method_1362: () => void;
                        method_1363: (arg0: boolean) => void;
                        method_1364: () => void;
                        method_1365: () => void;
                        method_1366: () => void;
                        method_1367: () => void;
                        method_1368: () => void;
                        method_1369: () => void;
                        method_1370: () => void;
                        method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                        addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                        method_1371: (arg0: unknown, arg1: number) => void;
                        method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                        method_1088: (arg0?: unknown) => void;
                        method_138: (
                            arg0: {
                                // 789 obf: bootstrap._jv
                                ready: () => unknown;

                                // 789 obf: bootstrap._kkt
                                method_564: (arg0: Float32Array) => void;

                                // 789 obf: bootstrap._kkr
                                method_563: (arg0: Float32Array) => void;

                                // 789 obf: bootstrap._klg
                                getViewMatrix: (arg0: Float32Array) => void;
                            },
                            arg1: CoordFine
                        ) => undefined;
                        method_1373: (arg0: number, arg1?: boolean) => void;
                        method_1374: (arg0?: { method_1216: () => { type: unknown }; method_1225: () => void }) => undefined;
                        method_1375: (arg0?: {
                            method_1216: () => { is3D: unknown; maxDistance: unknown };
                            method_573: () => unknown;
                            field_1374: unknown;
                            start: () => void;
                        }) => undefined;
                        method_1376: (arg0: number) => void;
                        method_1377: (arg0: boolean) => void;
                        method_1378: (arg0: boolean) => undefined;
                        method_1379: (arg0?: number[]) => undefined;
                        method_1380: (arg0: number) => undefined;
                        method_1381: (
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
                        method_1382: (arg0: number, arg1: number) => undefined;
                        method_1383: (arg0: number, arg1?: number) => undefined;
                        method_1384: (
                            arg0: unknown,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: {
                                method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                method_1358: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1359: (arg0: unknown) => unknown;
                                method_1360: (arg0: unknown) => unknown;
                                method_1361: (arg0: unknown) => unknown;
                                method_1362: () => unknown;
                                method_1363: (arg0: unknown) => unknown;
                                method_1364: () => unknown;
                                method_1365: () => unknown;
                                method_1366: () => unknown;
                                method_1367: () => unknown;
                                method_1368: () => unknown;
                                method_1369: () => unknown;
                                method_1370: () => unknown;
                                method_27: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                                addBuss: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                method_1371: (arg0: unknown, arg1: unknown) => unknown;
                                method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                                method_1088: (arg0?: unknown) => unknown;
                                method_138: (arg0: unknown, arg1: unknown) => unknown;
                                method_1373: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1374: (arg0?: unknown) => unknown;
                                method_1375: (arg0?: unknown) => unknown;
                                method_1376: (arg0: unknown) => unknown;
                                method_1377: (arg0: unknown) => unknown;
                                method_1378: (arg0: unknown) => unknown;
                                method_1379: (arg0?: unknown) => unknown;
                                method_1380: (arg0: unknown) => unknown;
                                method_1381: (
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
                                method_1382: (arg0: unknown, arg1: unknown) => unknown;
                                method_1383: (arg0: unknown, arg1?: unknown) => unknown;
                                method_1384: (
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
                                method_1385: (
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
                                method_1386: (arg0: unknown) => unknown;
                                method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                                mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            },
                            arg6: number,
                            arg7: SoundBounds,
                            arg8: number[],
                            arg9: number,
                            arg10?: number
                        ) => undefined;
                        method_1385: (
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
                        method_1386: (
                            arg0:
                                | {
                                      method_1219: (arg0: {
                                          method_1357: unknown;
                                          method_1358: unknown;
                                          method_1359: unknown;
                                          method_1360: unknown;
                                          method_1361: unknown;
                                          method_1362: unknown;
                                          method_1363: unknown;
                                          method_1364: unknown;
                                          method_1365: unknown;
                                          method_1366: unknown;
                                          method_1367: unknown;
                                          method_1368: unknown;
                                          method_1369: unknown;
                                          method_1370: unknown;
                                          method_27: unknown;
                                          addBuss: unknown;
                                          method_1371: unknown;
                                          method_1372: unknown;
                                          method_1088: unknown;
                                          method_138: unknown;
                                          method_1373: unknown;
                                          method_1374: unknown;
                                          method_1375: unknown;
                                          method_1376: unknown;
                                          method_1377: unknown;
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
                                          mainDraw: unknown;
                                      }) => void;
                                      method_1216: () => { type: unknown };
                                      method_1208: () => { method_1245: unknown } | { method_1207: unknown };
                                      field_1374: unknown;
                                      method_1232: () => unknown;
                                      start: () => void;
                                      method_1206: () => number;
                                      method_1225: () => void;
                                      method_1227: () => void;
                                      method_1233: () => void;
                                      method_1234: () => void;
                                      method_1086: () => void;
                                      method_1228: () => void;
                                      method_1222: () => unknown;
                                  }
                                | undefined
                        ) => undefined;
                        method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                    };
                    // 789 obf: bootstrap.yb.c.type
                    type: unknown;
                    // 789 obf: bootstrap.yb.c._jq
                    field_1342: number;
                    // 789 obf: bootstrap.yb.c.maxDistance
                    maxDistance: number;
                }) &
                    typeof method_4513
            )(var3, arg0, arg7)
        );
        return var3;
    }

    // 789 obf: bootstrap.yb._kho
    static method_1385(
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
        if (!field_5172) {
            return undefined;
        }
        const var1 = (
            SoundSystem.method_1384 as ((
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
            ) => { method_1206: () => number } | undefined) &
                typeof SoundSystem.method_1384
        )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
        if (var1 !== null && var1 !== undefined) {
            if (arg10 === 0) {
                (var1 as typeof var1 & { start: () => void }).start();
            } else {
                (var1 as typeof var1 & { method_1231: (arg0: number | undefined, arg1: boolean) => void }).method_1231(arg10, false);
            }
            (method_4498 as ((arg0: typeof var1) => void) & typeof method_4498)(var1);
        }
    }

    // 789 obf: bootstrap.yb._kia
    static readonly method_1386: (
        arg0:
            | {
                  // 789 obf: bootstrap._pqk
                  method_1219: (arg0: {
                      method_1357: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1358: (
                          arg0: unknown,
                          arg1: {
                              field_1374: unknown;
                              method_1231: (arg0: unknown, arg1: unknown) => unknown;
                              method_1219: unknown;
                              method_1216: () => unknown;
                              method_1208: () => unknown;
                              method_1232: () => unknown;
                              start: () => unknown;
                              method_1206: () => unknown;
                              method_1225: () => unknown;
                              method_1227: () => unknown;
                              method_1233: () => unknown;
                              method_1234: () => unknown;
                              method_1086: () => unknown;
                              method_1228: () => unknown;
                              method_1222: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      method_1359: (arg0: unknown) => undefined;
                      method_1360: (arg0: unknown) => undefined;
                      method_1361: (arg0: unknown) => undefined;
                      method_1362: () => void;
                      method_1363: (arg0: boolean) => void;
                      method_1364: () => void;
                      method_1365: () => void;
                      method_1366: () => void;
                      method_1367: () => void;
                      method_1368: () => void;
                      method_1369: () => void;
                      method_1370: () => void;
                      method_27: (arg0: number, arg1: number, arg2: ClientOptions, arg3: unknown, arg4: unknown) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      method_1371: (arg0: unknown, arg1: number) => void;
                      method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_1088: (arg0?: unknown) => void;
                      method_138: (
                          arg0: {
                              ready: () => unknown;
                              method_564: (arg0: unknown) => unknown;
                              method_563: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: CoordFine
                      ) => undefined;
                      method_1373: (arg0: number, arg1?: boolean) => void;
                      method_1374: (arg0?: SoundInstance) => undefined;
                      method_1375: (arg0?: {
                          method_1216: () => unknown;
                          method_573: () => unknown;
                          field_1374: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1376: (arg0: number) => void;
                      method_1377: (arg0: boolean) => void;
                      method_1378: (arg0: boolean) => undefined;
                      method_1379: (arg0?: number[]) => undefined;
                      method_1380: (arg0: number) => undefined;
                      method_1381: (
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
                      method_1382: (arg0: number, arg1: number) => undefined;
                      method_1383: (arg0: number, arg1?: number) => undefined;
                      method_1384: (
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
                      method_1385: (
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
                      method_1386: (arg0: unknown) => undefined;
                      method_1387: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown) => undefined;
                  }) => void;

                  // 789 obf: bootstrap._pqf
                  method_1216: () => { type: number };

                  // 789 obf: bootstrap._ppu
                  method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };
                  // 789 obf: bootstrap._kfa
                  field_1374: unknown;

                  // 789 obf: bootstrap._prd
                  method_1232: () => unknown;

                  // 789 obf: bootstrap.start
                  start: () => void;

                  // 789 obf: bootstrap._bua
                  method_1206: () => number;

                  // 789 obf: bootstrap._pqs
                  method_1225: () => void;

                  // 789 obf: bootstrap._pqw
                  method_1227: () => void;

                  // 789 obf: bootstrap._prf
                  method_1233: () => void;

                  // 789 obf: bootstrap._prh
                  method_1234: () => void;

                  // 789 obf: bootstrap._buh
                  method_1086: () => void;

                  // 789 obf: bootstrap._pqy
                  method_1228: () => void;

                  // 789 obf: bootstrap._pqp
                  method_1222: () => unknown;
              }
            | undefined
    ) => void = method_4498;

    // 789 obf: bootstrap.yb._kib
    static method_1387(arg0: unknown, arg1?: boolean): undefined {
        if (!field_5172) {
            return;
        }
        let var1:
            | typeof field_5189
            | (
                  | {
                        method_1216: () => { type: number };
                        method_1208: () => { method_1245: () => unknown } | { method_1245: () => number } | { method_1207: () => boolean };
                        field_1374: unknown;
                        method_1232: () => unknown;
                        start: () => void;
                        method_1206: () => number;
                        method_1225: () => void;
                        method_1227: () => void;
                        method_1233: () => void;
                        method_1234: () => void;
                        method_1086: () => void;
                        method_1228: () => void;
                        method_1222: () => unknown;
                    }
                  | undefined
              )[];
        if (arg1 === undefined || arg1 === false) {
            var1 = field_5188;
        } else {
            var1 = field_5189;
        }
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            const var4 = var3!.method_1206();
            const var5 = (
                var3 as {
                    method_1206: () => number;
                    method_1224: (arg0: { method_1244: () => { method_1206: unknown } }) => void;
                    method_1216: () => {
                        type: number;
                        field_1342: unknown;
                        maxDistance: number;
                        field_1386: ModelRT7;
                        field_1387: Float32Array;
                        field_888: Float32Array;
                        field_1070: Float32Array;
                        boxWidth: number;
                        boxLength: number;
                        field_1388: ModelRT7;
                        field_1389: Float32Array;
                    };
                    method_1230: () => unknown;
                    method_1211: () => boolean;
                    method_573: () => unknown;
                } & { method_1222: () => unknown }
            ).method_1222();
            const var6 = SoundManager.method_1304(var5, arg0);
            if (var6 && var4 === SoundInstanceState.PLAYING) {
                (
                    var3 as {
                        method_1206: () => number;
                        method_1224: (arg0: { method_1244: () => { method_1206: unknown } }) => void;
                        method_1216: () => {
                            type: number;
                            field_1342: unknown;
                            maxDistance: number;
                            field_1386: ModelRT7;
                            field_1387: Float32Array;
                            field_888: Float32Array;
                            field_1070: Float32Array;
                            boxWidth: number;
                            boxLength: number;
                            field_1388: ModelRT7;
                            field_1389: Float32Array;
                        };
                        method_1230: () => unknown;
                        method_1211: () => boolean;
                        method_573: () => unknown;
                    } & { method_1225: (arg0: number) => void }
                ).method_1225(0.15);
            }
        }
    }

    // 789 obf: bootstrap.yb._it
    static mainDraw(arg0: unknown, arg1: Float32Array | number[], arg2: unknown): undefined {
        if (!field_5172) {
            return;
        }
        if (!field_5162) {
            return;
        }
        {
            return;
        }
        for (let var1 = 0; var1 < field_5189.length; var1++) {
            const var2 = field_5189[var1];
            if (var2.method_1206() !== SoundInstanceState.PLAYING || var2.method_1206() !== SoundInstanceState.field_1302) {
                continue;
            }
            const var3 = var2.method_1216();
            if (var3.type === SoundType.field_1364 && field_5166 === true) {
                if (var2.method_1230()) {
                    method_4500(var2, 38740538, arg1, var3, arg2, arg0);
                }
            }
            if (var3.type === SoundType.field_1365 && field_5167 === true) {
                method_4500(var2, 38740538, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1369 && var2.method_1211() === true && field_5170 === true) {
                method_4499(var2, 20967482, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1367 && var2.method_1211() === true && field_5168 === true) {
                method_4499(var2, 20909882, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1368 && var2.method_1211() === true && field_5169 === true) {
                method_4499(var2, 19988282, arg1, var3, arg2, arg0);
            } else if (var3.type === SoundType.field_1366 && var2.method_1211() === true && (globalThis as typeof globalThis & { debugDrawSoundAnimations: boolean }).debugDrawSoundAnimations === true) {
                method_4499(var2, 20971322, arg1, var3, arg2, arg0);
            } else if ((var3.type === SoundType.field_1363 || var3.type === SoundType.field_1371 || var3.type === SoundType.field_1370) && var2.method_1211() === true && field_5165 === true) {
                method_4499(var2, 0xff3f003a, arg1, var3, arg2, arg0);
            }
        }
    }
}

// 789 obf: bootstrap.yb.H
method_4499 = (arg0, arg1: number, arg2: unknown, arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.field_1342;
    const var3 = arg3.maxDistance;
    let var4 = arg3.field_1386;
    if (var4 === undefined) {
        arg3.field_1387 = vec3.create();
        vec3.set(arg0.method_573() as unknown[], arg3.field_1387);
        const var5 = new CreateCylinder({
            field_934: 50,
            materialRgba: arg1
        });
        const var6 = var5.method_411();
        var4 = new ModelRT7(undefined, var6, RT7Core);
        arg3.field_1386 = var4;
        arg3.field_888 = mat4.create();
        const var7 = mat4.create();
        const var8 = mat4.create();
        mat4.translate(var7, [arg3.field_1387[0], 0, arg3.field_1387[2]]);
        mat4.scale(var8, [arg3.maxDistance * MapConstants.field_101, 6e3, arg3.maxDistance * MapConstants.field_101]);
        mat4.method_371(var7, var8, arg3.field_888);
    }
    if (arg3.field_1070 === undefined) {
        arg3.field_1070 = mat3_.create();
    }
    mat4.method_417(arg3.field_888, arg3.field_1070);
    (
        var4.method_870 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2: Float32Array<ArrayBufferLike>,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_870
    )(arg4, arg5, arg3.field_888, arg3.field_1070, null);
};

// 789 obf: bootstrap.yb.P
method_4500 = (arg0, arg1: number, arg2: Float32Array | number[], arg3, arg4: unknown, arg5: unknown): void => {
    const var1 = 1e3;
    const var2 = arg3.boxWidth === undefined ? arg3.maxDistance : arg3.boxWidth;
    const var3 = arg3.boxLength === undefined ? arg3.maxDistance : arg3.boxLength;
    let var4 = arg3.field_1388;
    if (var4 === undefined) {
        arg3.field_1389 = vec3.create(arg0.method_573() as number[] | undefined);
        arg3.field_1389[1] += var1 * 0.5;
        const var5 = new CreateCube({
            position: arg3.field_1389,
            size: [var2 * MapConstants.field_101, var1, var3 * MapConstants.field_101],
            materialRgba: arg1
        });
        var4 = new ModelRT7(undefined, var5.method_411(), RT7Core);
        arg3.field_1388 = var4;
    }
    if (arg3.field_1070 === undefined) {
        arg3.field_1070 = mat3_.create();
    }
    mat4.method_417(arg2, arg3.field_1070);
    (
        var4.method_870 as ((
            arg0: typeof arg4,
            arg1: typeof arg5,
            arg2_2: typeof arg2,
            arg3: Float32Array<ArrayBufferLike>,
            arg4_2: null
        ) => boolean | undefined) &
            typeof var4.method_870
    )(arg4, arg5, arg2, arg3.field_1070, null);
};

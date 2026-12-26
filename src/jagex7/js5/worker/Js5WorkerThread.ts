import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 822 obf: bootstrap.bwq.H
let field_5267: number;
// 822 obf: bootstrap.bwq.u
let field_5268 = 0;
let field_5269 = 0;
// 822 obf: bootstrap.bwq.y
let field_5270 = 0;
// 822 obf: bootstrap.bwq.a
let field_5271 = 0;
// 822 obf: bootstrap.bwq.E
let field_5272 = 0;
// 822 obf: bootstrap.bwq.v
let field_5273 = 0;
// 822 obf: bootstrap.bwq.C
const field_5274 = true ? 5 : {};
// 822 obf: bootstrap.bwq.j
let field_5275: unknown;
// 822 obf: bootstrap.bwq.h
let field_5276: unknown;
// 822 obf: bootstrap.bwq.G
let field_5277: unknown;
// 822 obf: bootstrap.bwq.F
let field_5278: number;
// 822 obf: bootstrap.bwq.K
const field_5279 = 0;
// 822 obf: bootstrap.bwq.d
const field_5280 = 1;
// 822 obf: bootstrap.bwq.M
const field_5281 = 2;
// 822 obf: bootstrap.bwq.Y
const field_5282 = 3;
// 822 obf: bootstrap.bwq.Z
const field_5283 = 5e3;
// 822 obf: bootstrap.bwq.O
let field_5284 = 0;
// 822 obf: bootstrap.bwq.S
let field_5285 = 0;
// 822 obf: bootstrap.bwq.A
let field_5286 = false;
// 822 obf: bootstrap.bwq.r
let field_5287 = true;
// 822 obf: bootstrap.bwq.z
let field_5288: ClientSocket | undefined = undefined;
// 822 obf: bootstrap.bwq.t
let field_5289 = field_5279;
// 822 obf: bootstrap.bwq.T
const field_5290 = false;
// 822 obf: bootstrap.bwq.V
const field_5291 = new Packet(1e3);
// 822 obf: bootstrap.bwq.J
let field_5292: Js5NetQueue | undefined = undefined;
// 822 obf: bootstrap.bwq.x
let field_5293:
    | {
          // 822 obf: bootstrap._itx
          method_1425: (arg0: unknown) => void;

          // 822 obf: bootstrap._ou
          method_1409: (
              arg0: unknown,
              arg1: unknown,
              arg2: number,
              arg3: boolean,
              arg4:
                  | ((arg0: number, arg1: number, arg2: { getData: () => unknown } | null) => void)
                  | ((
                        arg0: unknown,
                        arg1: unknown,
                        arg2: Packet | null,
                        arg3: boolean,
                        arg4: {
                            // 822 obf: bootstrap._ghn
                            field_1375: boolean;
                            // 822 obf: bootstrap._ghk
                            field_1373: number;
                            // 822 obf: bootstrap._ghm
                            field_1374: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 822 obf: bootstrap._ghn
                  field_1375: boolean;
                  // 822 obf: bootstrap._ghk
                  field_1373: number;
                  // 822 obf: bootstrap._ghm
                  field_1374: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => boolean | undefined;
      }
    | undefined = undefined;
// 822 obf: bootstrap.bwq.D
const field_5294: { request: unknown; field_1384: unknown; field_1385: unknown; field_1071: unknown; field_1386: unknown }[] = [];
// 822 obf: bootstrap.bwq.P
const field_5295 = 2;
// 822 obf: bootstrap.bwq.o
const field_5296 = 0;
// 822 obf: bootstrap.bwq.i
let method_4581: (
    arg0:
        | { messageType: number; field_1378: unknown }
        | { messageType: number; field_1378: null }
        | { messageType: number; field_1068: unknown; field_1379: number; field_1380: unknown }
        | { messageType: number; field_1068: unknown; field_1380: null }
        | { messageType: number; field_1068: unknown; field_614: unknown; field_1379: number; field_1069: boolean; field_1381: unknown[] }
        | { messageType: number; field_1068: unknown; field_614: unknown; field_1069: boolean; field_1381: null }
        | { messageType: number; field_1382: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_1383: number },
    arg1?: unknown[]
) => void;

// 822 obf: bootstrap.bwq.W
const method_4582 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_5275 = arg0;
    field_5276 = arg1;
    field_5277 = arg3;
    field_5278 = arg4;
    field_5292 = new Js5NetQueue();
    if (field_5276 !== undefined) {
        field_5293 = (Js5HTTPQueue as ((arg0: { field_1363: {} | null; field_1364: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_1363: field_5276,
            field_1364: arg2
        });
    }
    field_5271 = Date.now();
    field_5267 = field_5270 = Math.floor(field_5271 / 1e3);
    (setInterval as ((arg0: typeof method_4594, arg1: typeof field_5274) => number) & typeof setInterval)(method_4594, field_5274);
};

// 822 obf: bootstrap.bwq.U
const method_4583 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 822 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4581(
            {
                messageType: Js5WorkerMessageType.field_1252,
                field_1378: var1
            },
            [var1]
        );
    } else {
        method_4581({
            messageType: Js5WorkerMessageType.field_1252,
            field_1378: null
        });
    }
};

// 822 obf: bootstrap.bwq.N
const method_4584 = (): void => {
    if (!method_4593()) {
        field_5287 = true;
        method_4583(255, 255, null);
    } else if (!(field_5292!.method_1409 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_4583) => boolean)(255, 255, field_5296, true, method_4583)) {
        method_4583(255, 255, null);
    }
};

// 822 obf: bootstrap.bwq.q
const method_4585 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 822 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4581(
            {
                messageType: Js5WorkerMessageType.field_1255,
                field_1378: var1
            },
            [var1]
        );
    } else {
        method_4581({
            messageType: Js5WorkerMessageType.field_1255,
            field_1378: null
        });
    }
};

// 822 obf: bootstrap.bwq.R
const method_4586 = (): void => {
    if (!field_5293!.method_1409(255, 255, field_5296, true, method_4585)) {
        method_4585(255, 255, null);
    }
};

// 822 obf: bootstrap.bwq.X
const method_4587 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_4581(
            {
                messageType: Js5WorkerMessageType.field_1253,
                field_1068: arg1,
                field_1379: var1,
                field_1380: var3
            },
            [var3]
        );
    } else {
        method_4581({
            messageType: Js5WorkerMessageType.field_1253,
            field_1068: arg1,
            field_1380: null
        });
    }
};

// 822 obf: bootstrap.bwq.m
const method_4588 = (arg0: unknown): void => {
    if (!method_4593()) {
        field_5287 = true;
        method_4587(255, arg0, null);
    } else if (!(field_5292!.method_1409 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_4587) => boolean)(255, arg0, field_5296, true, method_4587)) {
        method_4587(255, arg0, null);
    }
};

// 822 obf: bootstrap.bwq.B
const method_4589 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 822 obf: bootstrap._ghn
        field_1375: boolean;
        // 822 obf: bootstrap._ghk
        field_1373: number;
        // 822 obf: bootstrap._ghm
        field_1374: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('936 ');
        }
        const var1 = arg4.field_1375 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_1373 > 1) {
            var4 = (
                Js5GroupCodec.method_1417 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_1417>) &
                    typeof Js5GroupCodec.method_1417
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_1373);
            if (arg4.field_1374) {
                throw new Error('937 ');
            }
        } else if (arg4.field_1374) {
            const var5 = PNG({
                field_1367: (var3 as typeof var3 & { getData: () => ArrayBuffer }).getData(),
                field_1368: true
            });
            var4 = var5.method_1426()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_4581(
            {
                messageType: Js5WorkerMessageType.field_1254,
                field_1068: arg0,
                field_614: arg1,
                field_1379: var2,
                field_1069: arg3,
                field_1381: var6
            },
            var6
        );
    } else {
        method_4581({
            messageType: Js5WorkerMessageType.field_1254,
            field_1068: arg0,
            field_614: arg1,
            field_1069: arg3,
            field_1381: null
        });
    }
};

// 822 obf: bootstrap.bwq.b
const method_4590 = (
    arg0: unknown,
    arg1: unknown,
    arg2: number,
    arg3: unknown,
    arg4: boolean,
    arg5: boolean,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown
): void => {
    const var1 = {
        field_1373: arg2,
        field_1374: arg3,
        field_1375: arg4
    };
    if (!method_4593()) {
        field_5287 = true;
        method_4589(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_5293!.method_1409(arg0, arg1, field_5295, true, method_4589, var1, arg7, arg8)) {
            method_4589(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_5292!.method_1409(arg0, arg1, field_5295, arg5, method_4589, var1, arg6)) {
        method_4589(arg0, arg1, null, arg5, var1);
    }
};

// 822 obf: bootstrap.bwq.I
const method_4591 = (arg0: {
    // 822 obf: bootstrap.response
    response: ArrayBuffer;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_5294.length; var4++) {
        const var5 = field_5294[var4];
        if (var5.request === arg0) {
            var1 = var5.field_1384;
            const var6: unknown = var5.field_1385;
            var2 = var5.field_1071;
            var3 = var5.field_1386;
            field_5294.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_4589(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 822 obf: bootstrap._ghn
                    field_1375: boolean;
                    // 822 obf: bootstrap._ghk
                    field_1373: number;
                    // 822 obf: bootstrap._ghm
                    field_1374: unknown;
                }
            );
        }
    }
};

// 822 obf: bootstrap.bwq.c
const method_4592 = (): boolean => field_5288 !== undefined && field_5288.method_1420() === field_5288.field_1359;

// 822 obf: bootstrap.bwq.e
const method_4593 = (): boolean => field_5289 === field_5282;

// 822 obf: bootstrap.bwq.s
const method_4594 = (): void => {
    const var1 = Date.now();
    if (field_5267 !== Math.floor(var1 / 1e3)) {
        field_5268 = field_5269;
        field_5269 = 0;
        field_5267 = Math.floor(var1 / 1e3);
        if (field_5270 < field_5267 - 10) {
            field_5271 = var1;
            field_5272 = 0;
            field_5273 = 0;
            field_5270 = field_5267;
        }
    }
    if (field_5288 !== undefined && field_5269 % 10 === 0) {
        const var2 = field_5288.method_1423();
        const var3 = field_5273 + field_5272;
        const var4 = Math.floor((var3 / (Date.now() - field_5271)) * 100);
        method_4581({
            messageType: Js5WorkerMessageType.field_1247,
            field_1382: var2,
            ticksPerSecond: field_5268,
            getGroupTime: field_5272,
            serviceTime: field_5273,
            activity: var4
        });
    }
    if (field_5286 && field_5288 !== undefined && field_5288.method_1420() === field_5288.field_1360) {
        method_4597(field_5285 + 1);
    }
    if (method_4592()) {
        method_4596();
    } else if (field_5288 === undefined || field_5288.method_1420() === field_5288.field_1360) {
        method_4595();
    }

    field_5269++;
    field_5273 += Date.now() - var1;
};

// 822 obf: bootstrap.bwq.Q
// 822 obf: bootstrap.bwq
export class Js5WorkerThread {
    private constructor() {}

    // 822 obf: bootstrap.bwq._ggx
    static method_1427(
        arg0: (
            arg0:
                | { messageType: number; field_1378: unknown }
                | { messageType: number; field_1378: null }
                | { messageType: number; field_1068: unknown; field_1379: number; field_1380: unknown }
                | { messageType: number; field_1068: unknown; field_1380: null }
                | {
                      messageType: number;
                      field_1068: unknown;
                      field_614: unknown;
                      field_1379: number;
                      field_1069: boolean;
                      field_1381: unknown[];
                  }
                | { messageType: number; field_1068: unknown; field_614: unknown; field_1069: boolean; field_1381: null }
                | {
                      messageType: number;
                      field_1382: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_1383: number },
            arg1?: unknown[]
        ) => void
    ): void {
        method_4581 = arg0;
    }

    // 822 obf: bootstrap.bwq.onmessage
    static onmessage(arg0: {
        // 822 obf: bootstrap.data
        data: {
            messageType: number;
            field_1369: unknown;
            field_1363: unknown;
            field_1364: unknown;
            field_1370: unknown;
            field_1371: number;
            field_1068: unknown;
            field_1372: unknown;
            field_614: unknown;
            field_1373: number;
            field_1374: unknown;
            field_1375: boolean;
            field_1069: boolean;
            priority: unknown;
            field_1376: unknown;
            field_1377: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_1246) {
            method_4582(arg0.data.field_1369, arg0.data.field_1363, arg0.data.field_1364, arg0.data.field_1370, arg0.data.field_1371);
        } else if (var1 === Js5WorkerMessageType.field_1251) {
            if (arg0.data.field_1369 !== undefined) {
                field_5275 = arg0.data.field_1369;
                field_5288!.close();
            }
            if (arg0.data.field_1363 !== undefined) {
                field_5276 = arg0.data.field_1363;
                field_5293!.method_1425(field_5276);
            }
        } else if (var1 === Js5WorkerMessageType.field_1248) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_1249) {
            console.log(
                (
                    globalThis as typeof globalThis & {
                        // 822 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_1252) {
            method_4584();
        } else if (var1 === Js5WorkerMessageType.field_1253) {
            (method_4588 as ((arg0: unknown, arg1: unknown) => void) & typeof method_4588)(arg0.data.field_1068, arg0.data.field_1372);
        } else if (var1 === Js5WorkerMessageType.field_1254) {
            method_4590(
                arg0.data.field_1068,
                arg0.data.field_614,
                arg0.data.field_1373,
                arg0.data.field_1374,
                arg0.data.field_1375,
                arg0.data.field_1069,
                arg0.data.priority,
                arg0.data.field_1376,
                arg0.data.field_1377
            );
        } else if (var1 === Js5WorkerMessageType.field_1255) {
            method_4586();
        } else {
            throw new Error('935 ' + var1);
        }
    }

    // 822 obf: bootstrap.bwq._pj
    static readonly service: () => void = method_4594;
}

// 822 obf: bootstrap.bwq.g
const method_4595 = (): void => {
    if (field_5287 && field_5284 < Date.now() - field_5283) {
        field_5288 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_5275,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_5284 = Date.now();
        field_5287 = false;
        field_5289 = field_5279;
        field_5286 = true;
    } else if (field_5288 !== undefined) {
        field_5292!.method_1416();
        field_5288 = undefined;
        field_5289 = field_5279;
    }
};

// 822 obf: bootstrap.bwq.L
const method_4596 = (): void => {
    if (field_5289 === field_5279) {
        (field_5288!.write as (arg0: typeof field_5277) => void)(field_5277);
        field_5288!.method_1406();
        field_5289 = field_5280;
    } else if (field_5289 === field_5280) {
        field_5291.setPos(0);
        const var1 = field_5288!.read(field_5291, 1);
        if (var1 === 1) {
            field_5291.setPos(0);
            const var2 = field_5291.g1();
            if (var2 == 0) {
                field_5289 = field_5281;
            }
        }
    } else if (field_5289 === field_5281) {
        const var3 = field_5278 * 4;
        const var4 = (field_5288!.method_1407 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_5291.setPos(0);
                field_5288!.read(field_5291, var3);
                field_5291.setPos(0);
                for (let var5 = 0; var5 < field_5278; var5++) {
                    const var6 = field_5291.g4();
                }
            }
            (field_5292!.method_1408 as (arg0: typeof field_5288, arg1: boolean) => void)(field_5288, false);
            field_5289 = field_5282;
            field_5287 = false;
            field_5286 = false;
            method_4597(0);
        }
    } else {
        const var7 = field_5292!.service();
        if (!var7) {
            field_5287 = true;
        }
    }
};

// 822 obf: bootstrap.bwq.k
const method_4597 = (arg0: number): void => {
    field_5285 = arg0;
    method_4581({
        messageType: Js5WorkerMessageType.field_1250,
        field_1383: field_5285
    });
};

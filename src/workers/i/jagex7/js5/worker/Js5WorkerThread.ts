import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 822 obf: i.bwq.H
let field_10043: number;
// 822 obf: i.bwq.u
let field_10044 = 0;
let field_10045 = 0;
// 822 obf: i.bwq.y
let field_10046 = 0;
// 822 obf: i.bwq.a
let field_10047 = 0;
// 822 obf: i.bwq.E
let field_10048 = 0;
// 822 obf: i.bwq.v
let field_10049 = 0;
// 822 obf: i.bwq.C
const field_10050 = true ? 5 : {};
// 822 obf: i.bwq.j
let field_10051: unknown;
// 822 obf: i.bwq.h
let field_10052: unknown;
// 822 obf: i.bwq.G
let field_10053: unknown;
// 822 obf: i.bwq.F
let field_10054: number;
// 822 obf: i.bwq.K
const field_10055 = 0;
// 822 obf: i.bwq.d
const field_10056 = 1;
// 822 obf: i.bwq.M
const field_10057 = 2;
// 822 obf: i.bwq.Y
const field_10058 = 3;
// 822 obf: i.bwq.Z
const field_10059 = 5e3;
// 822 obf: i.bwq.O
let field_10060 = 0;
// 822 obf: i.bwq.S
let field_10061 = 0;
// 822 obf: i.bwq.A
let field_10062 = false;
// 822 obf: i.bwq.r
let field_10063 = true;
// 822 obf: i.bwq.z
let field_10064: ClientSocket | undefined = undefined;
// 822 obf: i.bwq.t
let field_10065 = field_10055;
// 822 obf: i.bwq.T
const field_10066 = false;
// 822 obf: i.bwq.V
const field_10067 = Packet(1e3);
// 822 obf: i.bwq.J
let field_10068: Js5NetQueue | undefined = undefined;
// 822 obf: i.bwq.x
let field_10069:
    | {
          // 822 obf: i._itx
          method_7456: (arg0: unknown) => void;

          // 822 obf: i._ou
          method_7440: (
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
                            // 822 obf: i._ghn
                            field_9890: boolean;
                            // 822 obf: i._ghk
                            field_9888: number;
                            // 822 obf: i._ghm
                            field_9889: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 822 obf: i._ghn
                  field_9890: boolean;
                  // 822 obf: i._ghk
                  field_9888: number;
                  // 822 obf: i._ghm
                  field_9889: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 822 obf: i.bwq.D
const field_10070: { request: unknown; field_9893: unknown; field_9894: unknown; field_9807: unknown; field_9895: unknown }[] = [];
// 822 obf: i.bwq.P
const field_10071 = 2;
// 822 obf: i.bwq.o
const field_10072 = 0;
// 822 obf: i.bwq.i
let method_7552: (
    arg0:
        | { messageType: number; field_9896: unknown }
        | { messageType: number; field_9896: null }
        | { messageType: number; field_9803: unknown; field_9897: number; field_9898: unknown }
        | { messageType: number; field_9803: unknown; field_9898: null }
        | { messageType: number; field_9803: unknown; field_9804: unknown; field_9897: number; field_9805: boolean; field_9899: unknown[] }
        | { messageType: number; field_9803: unknown; field_9804: unknown; field_9805: boolean; field_9899: null }
        | { messageType: number; field_9900: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9901: number },
    arg1?: unknown[]
) => void;

// 822 obf: i.bwq.W
const method_7553 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_10051 = arg0;
    field_10052 = arg1;
    field_10053 = arg3;
    field_10054 = arg4;
    field_10068 = new Js5NetQueue();
    if (field_10052 !== undefined) {
        field_10069 = (Js5HTTPQueue as ((arg0: { field_9878: {} | null; field_9879: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9878: field_10052,
            field_9879: arg2
        });
    }
    field_10047 = Date.now();
    field_10043 = field_10046 = Math.floor(field_10047 / 1e3);
    (setInterval as ((arg0: typeof method_7565, arg1: typeof field_10050) => number) & typeof setInterval)(method_7565, field_10050);
};

// 822 obf: i.bwq.U
const method_7554 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 822 obf: i.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7552(
            {
                messageType: Js5WorkerMessageType.field_9864,
                field_9896: var1
            },
            [var1]
        );
    } else {
        method_7552({
            messageType: Js5WorkerMessageType.field_9864,
            field_9896: null
        });
    }
};

// 822 obf: i.bwq.N
const method_7555 = (): void => {
    if (!method_7564()) {
        field_10063 = true;
        method_7554(255, 255, null);
    } else if (!(field_10068!.method_7440 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7554) => boolean)(255, 255, field_10072, true, method_7554)) {
        method_7554(255, 255, null);
    }
};

// 822 obf: i.bwq.q
const method_7556 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 822 obf: i.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7552(
            {
                messageType: Js5WorkerMessageType.field_9867,
                field_9896: var1
            },
            [var1]
        );
    } else {
        method_7552({
            messageType: Js5WorkerMessageType.field_9867,
            field_9896: null
        });
    }
};

// 822 obf: i.bwq.R
const method_7557 = (): void => {
    if (!field_10069!.method_7440(255, 255, field_10072, true, method_7556)) {
        method_7556(255, 255, null);
    }
};

// 822 obf: i.bwq.X
const method_7558 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7552(
            {
                messageType: Js5WorkerMessageType.field_9865,
                field_9803: arg1,
                field_9897: var1,
                field_9898: var3
            },
            [var3]
        );
    } else {
        method_7552({
            messageType: Js5WorkerMessageType.field_9865,
            field_9803: arg1,
            field_9898: null
        });
    }
};

// 822 obf: i.bwq.m
const method_7559 = (arg0: unknown): void => {
    if (!method_7564()) {
        field_10063 = true;
        method_7558(255, arg0, null);
    } else if (!(field_10068!.method_7440 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7558) => boolean)(255, arg0, field_10072, true, method_7558)) {
        method_7558(255, arg0, null);
    }
};

// 822 obf: i.bwq.B
const method_7560 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 822 obf: i._ghn
        field_9890: boolean;
        // 822 obf: i._ghk
        field_9888: number;
        // 822 obf: i._ghm
        field_9889: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('936 ');
        }
        const var1 = arg4.field_9890 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_9888 > 1) {
            var4 = (
                Js5GroupCodec.method_7448 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7448>) &
                    typeof Js5GroupCodec.method_7448
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9888);
            if (arg4.field_9889) {
                throw new Error('937 ');
            }
        } else if (arg4.field_9889) {
            const var5 = new PNG({
                field_9882: (var3 as typeof var3 & { getData: () => unknown }).getData(),
                field_9883: true
            });
            var4 = var5.method_7457()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_7552(
            {
                messageType: Js5WorkerMessageType.field_9866,
                field_9803: arg0,
                field_9804: arg1,
                field_9897: var2,
                field_9805: arg3,
                field_9899: var6
            },
            var6
        );
    } else {
        method_7552({
            messageType: Js5WorkerMessageType.field_9866,
            field_9803: arg0,
            field_9804: arg1,
            field_9805: arg3,
            field_9899: null
        });
    }
};

// 822 obf: i.bwq.b
const method_7561 = (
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
        field_9888: arg2,
        field_9889: arg3,
        field_9890: arg4
    };
    if (!method_7564()) {
        field_10063 = true;
        method_7560(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_10069!.method_7440(arg0, arg1, field_10071, true, method_7560, var1, arg7, arg8)) {
            method_7560(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_10068!.method_7440(arg0, arg1, field_10071, arg5, method_7560, var1, arg6)) {
        method_7560(arg0, arg1, null, arg5, var1);
    }
};

// 822 obf: i.bwq.I
const method_7562 = (arg0: {
    // 822 obf: i.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_10070.length; var4++) {
        const var5 = field_10070[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9893;
            const var6: unknown = var5.field_9894;
            var2 = var5.field_9807;
            var3 = var5.field_9895;
            field_10070.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_7560(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 822 obf: i._ghn
                    field_9890: boolean;
                    // 822 obf: i._ghk
                    field_9888: number;
                    // 822 obf: i._ghm
                    field_9889: unknown;
                }
            );
        }
    }
};

// 822 obf: i.bwq.c
const method_7563 = (): boolean => field_10064 !== undefined && field_10064.method_7451() === field_10064.field_9874;

// 822 obf: i.bwq.e
const method_7564 = (): boolean => field_10065 === field_10058;

// 822 obf: i.bwq.s
const method_7565 = (): void => {
    const var1 = Date.now();
    if (field_10043 !== Math.floor(var1 / 1e3)) {
        field_10044 = field_10045;
        field_10045 = 0;
        field_10043 = Math.floor(var1 / 1e3);
        if (field_10046 < field_10043 - 10) {
            field_10047 = var1;
            field_10048 = 0;
            field_10049 = 0;
            field_10046 = field_10043;
        }
    }
    if (field_10064 !== undefined && field_10045 % 10 === 0) {
        const var2 = field_10064.method_7454();
        const var3 = field_10049 + field_10048;
        const var4 = Math.floor((var3 / (Date.now() - field_10047)) * 100);
        method_7552({
            messageType: Js5WorkerMessageType.field_9859,
            field_9900: var2,
            ticksPerSecond: field_10044,
            getGroupTime: field_10048,
            serviceTime: field_10049,
            activity: var4
        });
    }
    if (field_10062 && field_10064 !== undefined && field_10064.method_7451() === field_10064.field_9875) {
        method_7568(field_10061 + 1);
    }
    if (method_7563()) {
        method_7567();
    } else if (field_10064 === undefined || field_10064.method_7451() === field_10064.field_9875) {
        method_7566();
    }

    field_10045++;
    field_10049 += Date.now() - var1;
};

// 822 obf: i.bwq.Q
// 822 obf: i.bwq
export class Js5WorkerThread {
    private constructor() {}

    // 822 obf: i.bwq._ggx
    static method_7460(arg0: unknown): void {
        method_7552 = arg0 as (
            arg0:
                | { messageType: number; field_9896: unknown }
                | { messageType: number; field_9896: null }
                | { messageType: number; field_9803: unknown; field_9897: number; field_9898: unknown }
                | { messageType: number; field_9803: unknown; field_9898: null }
                | {
                      messageType: number;
                      field_9803: unknown;
                      field_9804: unknown;
                      field_9897: number;
                      field_9805: boolean;
                      field_9899: unknown[];
                  }
                | { messageType: number; field_9803: unknown; field_9804: unknown; field_9805: boolean; field_9899: null }
                | {
                      messageType: number;
                      field_9900: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9901: number },
            arg1?: unknown[]
        ) => unknown;
    }

    // 822 obf: i.bwq.onmessage
    static onmessage(arg0: {
        // 822 obf: i.data
        data: {
            messageType: number;
            field_9884: unknown;
            field_9878: unknown;
            field_9879: unknown;
            field_9885: unknown;
            field_9886: number;
            field_9803: unknown;
            field_9887: unknown;
            field_9804: unknown;
            field_9888: number;
            field_9889: unknown;
            field_9890: boolean;
            field_9805: boolean;
            priority: unknown;
            field_9891: unknown;
            field_9892: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9858) {
            method_7553(arg0.data.field_9884, arg0.data.field_9878, arg0.data.field_9879, arg0.data.field_9885, arg0.data.field_9886);
        } else if (var1 === Js5WorkerMessageType.field_9863) {
            if (arg0.data.field_9884 !== undefined) {
                field_10051 = arg0.data.field_9884;
                field_10064!.close();
            }
            if (arg0.data.field_9878 !== undefined) {
                field_10052 = arg0.data.field_9878;
                field_10069!.method_7456(field_10052);
            }
        } else if (var1 === Js5WorkerMessageType.field_9860) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9861) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9864) {
            method_7555();
        } else if (var1 === Js5WorkerMessageType.field_9865) {
            (method_7559 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7559)(arg0.data.field_9803, arg0.data.field_9887);
        } else if (var1 === Js5WorkerMessageType.field_9866) {
            method_7561(
                arg0.data.field_9803,
                arg0.data.field_9804,
                arg0.data.field_9888,
                arg0.data.field_9889,
                arg0.data.field_9890,
                arg0.data.field_9805,
                arg0.data.priority,
                arg0.data.field_9891,
                arg0.data.field_9892
            );
        } else if (var1 === Js5WorkerMessageType.field_9867) {
            method_7557();
        } else {
            throw new Error('935 ' + var1);
        }
    }

    // 822 obf: i.bwq._pj
    static readonly service: () => void = method_7565;
}

// 822 obf: i.bwq.g
const method_7566 = (): void => {
    if (field_10063 && field_10060 < Date.now() - field_10059) {
        field_10064 = new ClientSocket({
            url: field_10051,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_10060 = Date.now();
        field_10063 = false;
        field_10065 = field_10055;
        field_10062 = true;
    } else if (field_10064 !== undefined) {
        field_10068!.method_7447();
        field_10064 = undefined;
        field_10065 = field_10055;
    }
};

// 822 obf: i.bwq.L
const method_7567 = (): void => {
    if (field_10065 === field_10055) {
        (field_10064!.write as (arg0: typeof field_10053) => void)(field_10053);
        field_10064!.method_7437();
        field_10065 = field_10056;
    } else if (field_10065 === field_10056) {
        field_10067.setPos(0);
        const var1 = field_10064!.read(field_10067, 1);
        if (var1 === 1) {
            field_10067.setPos(0);
            const var2 = field_10067.g1();
            if (var2 == 0) {
                field_10065 = field_10057;
            }
        }
    } else if (field_10065 === field_10057) {
        const var3 = field_10054 * 4;
        const var4 = (field_10064!.method_7438 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_10067.setPos(0);
                field_10064!.read(field_10067, var3);
                field_10067.setPos(0);
                for (let var5 = 0; var5 < field_10054; var5++) {
                    const var6 = field_10067.method_7331();
                }
            }
            (field_10068!.method_7439 as (arg0: typeof field_10064, arg1: boolean) => void)(field_10064, false);
            field_10065 = field_10058;
            field_10063 = false;
            field_10062 = false;
            method_7568(0);
        }
    } else {
        const var7 = field_10068!.service();
        if (!var7) {
            field_10063 = true;
        }
    }
};

// 822 obf: i.bwq.k
const method_7568 = (arg0: number): void => {
    field_10061 = arg0;
    method_7552({
        messageType: Js5WorkerMessageType.field_9862,
        field_9901: field_10061
    });
};

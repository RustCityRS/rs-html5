import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 789 obf: g.bwq.H
let field_9822: number;
// 789 obf: g.bwq.u
let field_9823 = 0;
let field_9824 = 0;
// 789 obf: g.bwq.y
let field_9825 = 0;
// 789 obf: g.bwq.a
let field_9826 = 0;
// 789 obf: g.bwq.E
let field_9827 = 0;
// 789 obf: g.bwq.v
let field_9828 = 0;
// 789 obf: g.bwq.C
const field_9829 = true ? 5 : {};
// 789 obf: g.bwq.j
let field_9830: unknown;
// 789 obf: g.bwq.h
let field_9831: unknown;
// 789 obf: g.bwq.G
let field_9832: unknown;
// 789 obf: g.bwq.F
let field_9833: number;
// 789 obf: g.bwq.K
const field_9834 = 0;
// 789 obf: g.bwq.d
const field_9835 = 1;
// 789 obf: g.bwq.M
const field_9836 = 2;
// 789 obf: g.bwq.Y
const field_9837 = 3;
// 789 obf: g.bwq.Z
const field_9838 = 5e3;
// 789 obf: g.bwq.O
let field_9839 = 0;
// 789 obf: g.bwq.S
let field_9840 = 0;
// 789 obf: g.bwq.A
let field_9841 = false;
// 789 obf: g.bwq.r
let field_9842 = true;
// 789 obf: g.bwq.z
let field_9843: ClientSocket | undefined = undefined;
// 789 obf: g.bwq.t
let field_9844 = field_9834;
// 789 obf: g.bwq.T
const field_9845 = false;
// 789 obf: g.bwq.V
const field_9846 = Packet(1e3);
// 789 obf: g.bwq.J
let field_9847: Js5NetQueue | undefined = undefined;
// 789 obf: g.bwq.x
let field_9848:
    | {
          // 789 obf: g._itx
          method_7301: (arg0: unknown) => void;

          // 789 obf: g._ou
          method_7285: (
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
                            // 789 obf: g._ghn
                            field_9669: boolean;
                            // 789 obf: g._ghk
                            field_9670: number;
                            // 789 obf: g._ghm
                            field_9671: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 789 obf: g._ghn
                  field_9669: boolean;
                  // 789 obf: g._ghk
                  field_9670: number;
                  // 789 obf: g._ghm
                  field_9671: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 789 obf: g.bwq.D
const field_9849: { request: unknown; field_9672: unknown; field_9673: unknown; field_9578: unknown; field_9674: unknown }[] = [];
// 789 obf: g.bwq.P
const field_9850 = 2;
// 789 obf: g.bwq.o
const field_9851 = 0;
// 789 obf: g.bwq.i
let method_7397: (
    arg0:
        | { messageType: number; field_9675: unknown }
        | { messageType: number; field_9675: null }
        | { messageType: number; field_9660: unknown; field_9676: number; field_9677: unknown }
        | { messageType: number; field_9660: unknown; field_9677: null }
        | { messageType: number; field_9660: unknown; field_9662: unknown; field_9676: number; field_9666: boolean; field_9678: unknown[] }
        | { messageType: number; field_9660: unknown; field_9662: unknown; field_9666: boolean; field_9678: null }
        | { messageType: number; field_9679: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9680: number },
    arg1?: unknown[]
) => void;

// 789 obf: g.bwq.W
const method_7398 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_9830 = arg0;
    field_9831 = arg1;
    field_9832 = arg3;
    field_9833 = arg4;
    field_9847 = new Js5NetQueue();
    if (field_9831 !== undefined) {
        field_9848 = (Js5HTTPQueue as ((arg0: { field_9649: {} | null; field_9650: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9649: field_9831,
            field_9650: arg2
        });
    }
    field_9826 = Date.now();
    field_9822 = field_9825 = Math.floor(field_9826 / 1e3);
    (setInterval as ((arg0: typeof method_7410, arg1: typeof field_9829) => number) & typeof setInterval)(method_7410, field_9829);
};

// 789 obf: g.bwq.U
const method_7399 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 789 obf: g.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7397(
            {
                messageType: Js5WorkerMessageType.field_9635,
                field_9675: var1
            },
            [var1]
        );
    } else {
        method_7397({
            messageType: Js5WorkerMessageType.field_9635,
            field_9675: null
        });
    }
};

// 789 obf: g.bwq.N
const method_7400 = (): void => {
    if (!method_7409()) {
        field_9842 = true;
        method_7399(255, 255, null);
    } else if (!(field_9847!.method_7285 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7399) => boolean)(255, 255, field_9851, true, method_7399)) {
        method_7399(255, 255, null);
    }
};

// 789 obf: g.bwq.q
const method_7401 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 789 obf: g.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7397(
            {
                messageType: Js5WorkerMessageType.field_9638,
                field_9675: var1
            },
            [var1]
        );
    } else {
        method_7397({
            messageType: Js5WorkerMessageType.field_9638,
            field_9675: null
        });
    }
};

// 789 obf: g.bwq.R
const method_7402 = (): void => {
    if (!field_9848!.method_7285(255, 255, field_9851, true, method_7401)) {
        method_7401(255, 255, null);
    }
};

// 789 obf: g.bwq.X
const method_7403 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7397(
            {
                messageType: Js5WorkerMessageType.field_9636,
                field_9660: arg1,
                field_9676: var1,
                field_9677: var3
            },
            [var3]
        );
    } else {
        method_7397({
            messageType: Js5WorkerMessageType.field_9636,
            field_9660: arg1,
            field_9677: null
        });
    }
};

// 789 obf: g.bwq.m
const method_7404 = (arg0: unknown): void => {
    if (!method_7409()) {
        field_9842 = true;
        method_7403(255, arg0, null);
    } else if (!(field_9847!.method_7285 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7403) => boolean)(255, arg0, field_9851, true, method_7403)) {
        method_7403(255, arg0, null);
    }
};

// 789 obf: g.bwq.B
const method_7405 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 789 obf: g._ghn
        field_9669: boolean;
        // 789 obf: g._ghk
        field_9670: number;
        // 789 obf: g._ghm
        field_9671: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('936 ');
        }
        const var1 = arg4.field_9669 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_9670 > 1) {
            var4 = (
                Js5GroupCodec.method_7293 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7293>) &
                    typeof Js5GroupCodec.method_7293
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9670);
            if (arg4.field_9671) {
                throw new Error('937 ');
            }
        } else if (arg4.field_9671) {
            const var5 = new PNG({
                field_9653: (var3 as typeof var3 & { getData: () => unknown }).getData(),
                field_9654: true
            });
            var4 = var5.method_7302()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_7397(
            {
                messageType: Js5WorkerMessageType.field_9637,
                field_9660: arg0,
                field_9662: arg1,
                field_9676: var2,
                field_9666: arg3,
                field_9678: var6
            },
            var6
        );
    } else {
        method_7397({
            messageType: Js5WorkerMessageType.field_9637,
            field_9660: arg0,
            field_9662: arg1,
            field_9666: arg3,
            field_9678: null
        });
    }
};

// 789 obf: g.bwq.b
const method_7406 = (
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
        field_9670: arg2,
        field_9671: arg3,
        field_9669: arg4
    };
    if (!method_7409()) {
        field_9842 = true;
        method_7405(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_9848!.method_7285(arg0, arg1, field_9850, true, method_7405, var1, arg7, arg8)) {
            method_7405(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_9847!.method_7285(arg0, arg1, field_9850, arg5, method_7405, var1, arg6)) {
        method_7405(arg0, arg1, null, arg5, var1);
    }
};

// 789 obf: g.bwq.I
const method_7407 = (arg0: {
    // 789 obf: g.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_9849.length; var4++) {
        const var5 = field_9849[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9672;
            const var6: unknown = var5.field_9673;
            var2 = var5.field_9578;
            var3 = var5.field_9674;
            field_9849.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_7405(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 789 obf: g._ghn
                    field_9669: boolean;
                    // 789 obf: g._ghk
                    field_9670: number;
                    // 789 obf: g._ghm
                    field_9671: unknown;
                }
            );
        }
    }
};

// 789 obf: g.bwq.c
const method_7408 = (): boolean => field_9843 !== undefined && field_9843.method_7296() === field_9843.field_9645;

// 789 obf: g.bwq.e
const method_7409 = (): boolean => field_9844 === field_9837;

// 789 obf: g.bwq.s
const method_7410 = (): void => {
    const var1 = Date.now();
    if (field_9822 !== Math.floor(var1 / 1e3)) {
        field_9823 = field_9824;
        field_9824 = 0;
        field_9822 = Math.floor(var1 / 1e3);
        if (field_9825 < field_9822 - 10) {
            field_9826 = var1;
            field_9827 = 0;
            field_9828 = 0;
            field_9825 = field_9822;
        }
    }
    if (field_9843 !== undefined && field_9824 % 10 === 0) {
        const var2 = field_9843.method_7299();
        const var3 = field_9828 + field_9827;
        const var4 = Math.floor((var3 / (Date.now() - field_9826)) * 100);
        method_7397({
            messageType: Js5WorkerMessageType.field_9630,
            field_9679: var2,
            ticksPerSecond: field_9823,
            getGroupTime: field_9827,
            serviceTime: field_9828,
            activity: var4
        });
    }
    if (field_9841 && field_9843 !== undefined && field_9843.method_7296() === field_9843.field_9646) {
        method_7413(field_9840 + 1);
    }
    if (method_7408()) {
        method_7412();
    } else if (field_9843 === undefined || field_9843.method_7296() === field_9843.field_9646) {
        method_7411();
    }

    field_9824++;
    field_9828 += Date.now() - var1;
};

// 789 obf: g.bwq.Q
// 789 obf: g.bwq
export class Js5WorkerThread {
    private constructor() {}

    // 789 obf: g.bwq._ggx
    static method_7305(arg0: unknown): void {
        method_7397 = arg0 as (
            arg0:
                | { messageType: number; field_9675: unknown }
                | { messageType: number; field_9675: null }
                | { messageType: number; field_9660: unknown; field_9676: number; field_9677: unknown }
                | { messageType: number; field_9660: unknown; field_9677: null }
                | {
                      messageType: number;
                      field_9660: unknown;
                      field_9662: unknown;
                      field_9676: number;
                      field_9666: boolean;
                      field_9678: unknown[];
                  }
                | { messageType: number; field_9660: unknown; field_9662: unknown; field_9666: boolean; field_9678: null }
                | {
                      messageType: number;
                      field_9679: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9680: number },
            arg1?: unknown[]
        ) => unknown;
    }

    // 789 obf: g.bwq.onmessage
    static onmessage(arg0: {
        // 789 obf: g.data
        data: {
            messageType: number;
            field_9655: unknown;
            field_9656: unknown;
            field_9657: unknown;
            field_9658: unknown;
            field_9659: number;
            field_9660: unknown;
            field_9661: unknown;
            field_9662: unknown;
            field_9663: number;
            field_9664: unknown;
            field_9665: boolean;
            field_9666: boolean;
            priority: unknown;
            field_9667: unknown;
            field_9668: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9629) {
            method_7398(arg0.data.field_9655, arg0.data.field_9656, arg0.data.field_9657, arg0.data.field_9658, arg0.data.field_9659);
        } else if (var1 === Js5WorkerMessageType.field_9634) {
            if (arg0.data.field_9655 !== undefined) {
                field_9830 = arg0.data.field_9655;
                field_9843!.close();
            }
            if (arg0.data.field_9656 !== undefined) {
                field_9831 = arg0.data.field_9656;
                field_9848!.method_7301(field_9831);
            }
        } else if (var1 === Js5WorkerMessageType.field_9631) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9632) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9635) {
            method_7400();
        } else if (var1 === Js5WorkerMessageType.field_9636) {
            (method_7404 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7404)(arg0.data.field_9660, arg0.data.field_9661);
        } else if (var1 === Js5WorkerMessageType.field_9637) {
            method_7406(
                arg0.data.field_9660,
                arg0.data.field_9662,
                arg0.data.field_9663,
                arg0.data.field_9664,
                arg0.data.field_9665,
                arg0.data.field_9666,
                arg0.data.priority,
                arg0.data.field_9667,
                arg0.data.field_9668
            );
        } else if (var1 === Js5WorkerMessageType.field_9638) {
            method_7402();
        } else {
            throw new Error('935 ' + var1);
        }
    }

    // 789 obf: g.bwq._pj
    static readonly service: () => void = method_7410;
}

// 789 obf: g.bwq.g
const method_7411 = (): void => {
    if (field_9842 && field_9839 < Date.now() - field_9838) {
        field_9843 = new ClientSocket({
            url: field_9830,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_9839 = Date.now();
        field_9842 = false;
        field_9844 = field_9834;
        field_9841 = true;
    } else if (field_9843 !== undefined) {
        field_9847!.method_7292();
        field_9843 = undefined;
        field_9844 = field_9834;
    }
};

// 789 obf: g.bwq.L
const method_7412 = (): void => {
    if (field_9844 === field_9834) {
        (field_9843!.write as (arg0: typeof field_9832) => void)(field_9832);
        field_9843!.method_7282();
        field_9844 = field_9835;
    } else if (field_9844 === field_9835) {
        field_9846.setPos(0);
        const var1 = field_9843!.read(field_9846, 1);
        if (var1 === 1) {
            field_9846.setPos(0);
            const var2 = field_9846.g1();
            if (var2 == 0) {
                field_9844 = field_9836;
            }
        }
    } else if (field_9844 === field_9836) {
        const var3 = field_9833 * 4;
        const var4 = (field_9843!.method_7283 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_9846.setPos(0);
                field_9843!.read(field_9846, var3);
                field_9846.setPos(0);
                for (let var5 = 0; var5 < field_9833; var5++) {
                    const var6 = field_9846.method_7176();
                }
            }
            (field_9847!.method_7284 as (arg0: typeof field_9843, arg1: boolean) => void)(field_9843, false);
            field_9844 = field_9837;
            field_9842 = false;
            field_9841 = false;
            method_7413(0);
        }
    } else {
        const var7 = field_9847!.service();
        if (!var7) {
            field_9842 = true;
        }
    }
};

// 789 obf: g.bwq.k
const method_7413 = (arg0: number): void => {
    field_9840 = arg0;
    method_7397({
        messageType: Js5WorkerMessageType.field_9633,
        field_9680: field_9840
    });
};

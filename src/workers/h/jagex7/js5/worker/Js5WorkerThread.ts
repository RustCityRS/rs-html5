import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 783 obf: h.bwq.H
let field_9709: number;
// 783 obf: h.bwq.u
let field_9710 = 0;
let field_9711 = 0;
// 783 obf: h.bwq.y
let field_9712 = 0;
// 783 obf: h.bwq.a
let field_9713 = 0;
// 783 obf: h.bwq.E
let field_9714 = 0;
// 783 obf: h.bwq.v
let field_9715 = 0;
// 783 obf: h.bwq.C
const field_9716 = true ? 5 : {};
// 783 obf: h.bwq.j
let field_9717: unknown;
// 783 obf: h.bwq.h
let field_9718: unknown;
// 783 obf: h.bwq.G
let field_9719: unknown;
// 783 obf: h.bwq.F
let field_9720: number;
// 783 obf: h.bwq.K
const field_9721 = 0;
// 783 obf: h.bwq.d
const field_9722 = 1;
// 783 obf: h.bwq.M
const field_9723 = 2;
// 783 obf: h.bwq.Y
const field_9724 = 3;
// 783 obf: h.bwq.Z
const field_9725 = 5e3;
// 783 obf: h.bwq.O
let field_9726 = 0;
// 783 obf: h.bwq.S
let field_9727 = 0;
// 783 obf: h.bwq.A
let field_9728 = false;
// 783 obf: h.bwq.r
let field_9729 = true;
// 783 obf: h.bwq.z
let field_9730: ClientSocket | undefined = undefined;
// 783 obf: h.bwq.t
let field_9731 = field_9721;
// 783 obf: h.bwq.T
const field_9732 = false;
// 783 obf: h.bwq.V
const field_9733 = Packet(1e3);
// 783 obf: h.bwq.J
let field_9734: Js5NetQueue | undefined = undefined;
// 783 obf: h.bwq.x
let field_9735:
    | {
          // 783 obf: h._itx
          method_7217: (arg0: unknown) => void;

          // 783 obf: h._ou
          method_7201: (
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
                            // 783 obf: h._ghn
                            field_9556: boolean;
                            // 783 obf: h._ghk
                            field_9557: number;
                            // 783 obf: h._ghm
                            field_9558: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 783 obf: h._ghn
                  field_9556: boolean;
                  // 783 obf: h._ghk
                  field_9557: number;
                  // 783 obf: h._ghm
                  field_9558: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 783 obf: h.bwq.D
const field_9736: { request: unknown; field_9559: unknown; field_9560: unknown; field_9467: unknown; field_9561: unknown }[] = [];
// 783 obf: h.bwq.P
const field_9737 = 2;
// 783 obf: h.bwq.o
const field_9738 = 0;
// 783 obf: h.bwq.i
let method_7313: (
    arg0:
        | { messageType: number; field_9562: unknown }
        | { messageType: number; field_9562: null }
        | { messageType: number; method_7200: unknown; field_9563: number; field_9564: unknown }
        | { messageType: number; method_7200: unknown; field_9564: null }
        | { messageType: number; method_7200: unknown; field_9550: unknown; field_9563: number; field_9466: boolean; field_9565: unknown[] }
        | { messageType: number; method_7200: unknown; field_9550: unknown; field_9466: boolean; field_9565: null }
        | { messageType: number; field_9566: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9567: number },
    arg1?: unknown[]
) => void;

// 783 obf: h.bwq.W
const method_7314 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_9717 = arg0;
    field_9718 = arg1;
    field_9719 = arg3;
    field_9720 = arg4;
    field_9734 = new Js5NetQueue();
    if (field_9718 !== undefined) {
        field_9735 = (Js5HTTPQueue as ((arg0: { field_9538: {} | null; field_9539: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9538: field_9718,
            field_9539: arg2
        });
    }
    field_9713 = Date.now();
    field_9709 = field_9712 = Math.floor(field_9713 / 1e3);
    (setInterval as ((arg0: typeof method_7326, arg1: typeof field_9716) => number) & typeof setInterval)(method_7326, field_9716);
};

// 783 obf: h.bwq.U
const method_7315 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 783 obf: h.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7313(
            {
                messageType: Js5WorkerMessageType.field_9524,
                field_9562: var1
            },
            [var1]
        );
    } else {
        method_7313({
            messageType: Js5WorkerMessageType.field_9524,
            field_9562: null
        });
    }
};

// 783 obf: h.bwq.N
const method_7316 = (): void => {
    if (!method_7325()) {
        field_9729 = true;
        method_7315(255, 255, null);
    } else if (!(field_9734!.method_7201 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7315) => boolean)(255, 255, field_9738, true, method_7315)) {
        method_7315(255, 255, null);
    }
};

// 783 obf: h.bwq.q
const method_7317 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 783 obf: h.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7313(
            {
                messageType: Js5WorkerMessageType.field_9527,
                field_9562: var1
            },
            [var1]
        );
    } else {
        method_7313({
            messageType: Js5WorkerMessageType.field_9527,
            field_9562: null
        });
    }
};

// 783 obf: h.bwq.R
const method_7318 = (): void => {
    if (!field_9735!.method_7201(255, 255, field_9738, true, method_7317)) {
        method_7317(255, 255, null);
    }
};

// 783 obf: h.bwq.X
const method_7319 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7313(
            {
                messageType: Js5WorkerMessageType.field_9525,
                method_7200: arg1,
                field_9563: var1,
                field_9564: var3
            },
            [var3]
        );
    } else {
        method_7313({
            messageType: Js5WorkerMessageType.field_9525,
            method_7200: arg1,
            field_9564: null
        });
    }
};

// 783 obf: h.bwq.m
const method_7320 = (arg0: unknown): void => {
    if (!method_7325()) {
        field_9729 = true;
        method_7319(255, arg0, null);
    } else if (!(field_9734!.method_7201 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7319) => boolean)(255, arg0, field_9738, true, method_7319)) {
        method_7319(255, arg0, null);
    }
};

// 783 obf: h.bwq.B
const method_7321 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 783 obf: h._ghn
        field_9556: boolean;
        // 783 obf: h._ghk
        field_9557: number;
        // 783 obf: h._ghm
        field_9558: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('936 ');
        }
        const var1 = arg4.field_9556 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_9557 > 1) {
            var4 = (
                Js5GroupCodec.method_7209 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7209>) &
                    typeof Js5GroupCodec.method_7209
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9557);
            if (arg4.field_9558) {
                throw new Error('937 ');
            }
        } else if (arg4.field_9558) {
            const var5 = new PNG({
                field_9542: (var3 as typeof var3 & { getData: () => unknown }).getData(),
                field_9543: true
            });
            var4 = var5.method_7218()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_7313(
            {
                messageType: Js5WorkerMessageType.field_9526,
                method_7200: arg0,
                field_9550: arg1,
                field_9563: var2,
                field_9466: arg3,
                field_9565: var6
            },
            var6
        );
    } else {
        method_7313({
            messageType: Js5WorkerMessageType.field_9526,
            method_7200: arg0,
            field_9550: arg1,
            field_9466: arg3,
            field_9565: null
        });
    }
};

// 783 obf: h.bwq.b
const method_7322 = (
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
        field_9557: arg2,
        field_9558: arg3,
        field_9556: arg4
    };
    if (!method_7325()) {
        field_9729 = true;
        method_7321(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_9735!.method_7201(arg0, arg1, field_9737, true, method_7321, var1, arg7, arg8)) {
            method_7321(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_9734!.method_7201(arg0, arg1, field_9737, arg5, method_7321, var1, arg6)) {
        method_7321(arg0, arg1, null, arg5, var1);
    }
};

// 783 obf: h.bwq.I
const method_7323 = (arg0: {
    // 783 obf: h.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_9736.length; var4++) {
        const var5 = field_9736[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9559;
            const var6: unknown = var5.field_9560;
            var2 = var5.field_9467;
            var3 = var5.field_9561;
            field_9736.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_7321(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 783 obf: h._ghn
                    field_9556: boolean;
                    // 783 obf: h._ghk
                    field_9557: number;
                    // 783 obf: h._ghm
                    field_9558: unknown;
                }
            );
        }
    }
};

// 783 obf: h.bwq.c
const method_7324 = (): boolean => field_9730 !== undefined && field_9730.method_7212() === field_9730.field_9534;

// 783 obf: h.bwq.e
const method_7325 = (): boolean => field_9731 === field_9724;

// 783 obf: h.bwq.s
const method_7326 = (): void => {
    const var1 = Date.now();
    if (field_9709 !== Math.floor(var1 / 1e3)) {
        field_9710 = field_9711;
        field_9711 = 0;
        field_9709 = Math.floor(var1 / 1e3);
        if (field_9712 < field_9709 - 10) {
            field_9713 = var1;
            field_9714 = 0;
            field_9715 = 0;
            field_9712 = field_9709;
        }
    }
    if (field_9730 !== undefined && field_9711 % 10 === 0) {
        const var2 = field_9730.method_7215();
        const var3 = field_9715 + field_9714;
        const var4 = Math.floor((var3 / (Date.now() - field_9713)) * 100);
        method_7313({
            messageType: Js5WorkerMessageType.field_9519,
            field_9566: var2,
            ticksPerSecond: field_9710,
            getGroupTime: field_9714,
            serviceTime: field_9715,
            activity: var4
        });
    }
    if (field_9728 && field_9730 !== undefined && field_9730.method_7212() === field_9730.field_9535) {
        method_7329(field_9727 + 1);
    }
    if (method_7324()) {
        method_7328();
    } else if (field_9730 === undefined || field_9730.method_7212() === field_9730.field_9535) {
        method_7327();
    }

    field_9711++;
    field_9715 += Date.now() - var1;
};

// 783 obf: h.bwq.Q
// 783 obf: h.bwq
export class Js5WorkerThread {
    private constructor() {}

    // 783 obf: h.bwq._ggx
    static method_7221(arg0: unknown): void {
        method_7313 = arg0 as (
            arg0:
                | { messageType: number; field_9562: unknown }
                | { messageType: number; field_9562: null }
                | { messageType: number; method_7200: unknown; field_9563: number; field_9564: unknown }
                | { messageType: number; method_7200: unknown; field_9564: null }
                | {
                      messageType: number;
                      method_7200: unknown;
                      field_9550: unknown;
                      field_9563: number;
                      field_9466: boolean;
                      field_9565: unknown[];
                  }
                | { messageType: number; method_7200: unknown; field_9550: unknown; field_9466: boolean; field_9565: null }
                | {
                      messageType: number;
                      field_9566: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9567: number },
            arg1?: unknown[]
        ) => unknown;
    }

    // 783 obf: h.bwq.onmessage
    static onmessage(arg0: {
        // 783 obf: h.data
        data: {
            messageType: number;
            field_9544: unknown;
            field_9545: unknown;
            field_9546: unknown;
            field_9547: unknown;
            field_9548: number;
            method_7200: unknown;
            field_9549: unknown;
            field_9550: unknown;
            field_9551: number;
            field_9552: unknown;
            field_9553: boolean;
            field_9466: boolean;
            priority: unknown;
            field_9554: unknown;
            field_9555: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9518) {
            method_7314(arg0.data.field_9544, arg0.data.field_9545, arg0.data.field_9546, arg0.data.field_9547, arg0.data.field_9548);
        } else if (var1 === Js5WorkerMessageType.field_9523) {
            if (arg0.data.field_9544 !== undefined) {
                field_9717 = arg0.data.field_9544;
                field_9730!.close();
            }
            if (arg0.data.field_9545 !== undefined) {
                field_9718 = arg0.data.field_9545;
                field_9735!.method_7217(field_9718);
            }
        } else if (var1 === Js5WorkerMessageType.field_9520) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9521) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9524) {
            method_7316();
        } else if (var1 === Js5WorkerMessageType.field_9525) {
            (method_7320 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7320)(arg0.data.method_7200, arg0.data.field_9549);
        } else if (var1 === Js5WorkerMessageType.field_9526) {
            method_7322(
                arg0.data.method_7200,
                arg0.data.field_9550,
                arg0.data.field_9551,
                arg0.data.field_9552,
                arg0.data.field_9553,
                arg0.data.field_9466,
                arg0.data.priority,
                arg0.data.field_9554,
                arg0.data.field_9555
            );
        } else if (var1 === Js5WorkerMessageType.field_9527) {
            method_7318();
        } else {
            throw new Error('935 ' + var1);
        }
    }

    // 783 obf: h.bwq._pj
    static readonly service: () => void = method_7326;
}

// 783 obf: h.bwq.g
const method_7327 = (): void => {
    if (field_9729 && field_9726 < Date.now() - field_9725) {
        field_9730 = new ClientSocket({
            url: field_9717,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_9726 = Date.now();
        field_9729 = false;
        field_9731 = field_9721;
        field_9728 = true;
    } else if (field_9730 !== undefined) {
        field_9734!.method_7208();
        field_9730 = undefined;
        field_9731 = field_9721;
    }
};

// 783 obf: h.bwq.L
const method_7328 = (): void => {
    if (field_9731 === field_9721) {
        (field_9730!.write as (arg0: typeof field_9719) => void)(field_9719);
        field_9730!.method_7198();
        field_9731 = field_9722;
    } else if (field_9731 === field_9722) {
        field_9733.setPos(0);
        const var1 = field_9730!.read(field_9733, 1);
        if (var1 === 1) {
            field_9733.setPos(0);
            const var2 = field_9733.g1();
            if (var2 == 0) {
                field_9731 = field_9723;
            }
        }
    } else if (field_9731 === field_9723) {
        const var3 = field_9720 * 4;
        const var4 = (field_9730!.method_7199 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_9733.setPos(0);
                field_9730!.read(field_9733, var3);
                field_9733.setPos(0);
                for (let var5 = 0; var5 < field_9720; var5++) {
                    const var6 = field_9733.method_7092();
                }
            }
            (field_9734!.method_7200 as (arg0: typeof field_9730, arg1: boolean) => void)(field_9730, false);
            field_9731 = field_9724;
            field_9729 = false;
            field_9728 = false;
            method_7329(0);
        }
    } else {
        const var7 = field_9734!.service();
        if (!var7) {
            field_9729 = true;
        }
    }
};

// 783 obf: h.bwq.k
const method_7329 = (arg0: number): void => {
    field_9727 = arg0;
    method_7313({
        messageType: Js5WorkerMessageType.field_9522,
        field_9567: field_9727
    });
};

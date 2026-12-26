import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 831 obf: h.jb.E
let field_10085: number;
// 831 obf: h.jb.i
let field_10086 = 0;
let field_10087 = 0;
// 831 obf: h.jb.u
let field_10088 = 0;
// 831 obf: h.jb.A
let field_10089 = 0;
// 831 obf: h.jb.D
let field_10090 = 0;
// 831 obf: h.jb.s
let field_10091 = 0;
// 831 obf: h.jb.z
const field_10092 = true ? 5 : {};
// 831 obf: h.jb.S
let field_10093: unknown;
// 831 obf: h.jb.R
let field_10094: unknown;
// 831 obf: h.jb.I
let field_10095: unknown;
// 831 obf: h.jb.G
let field_10096: number;
// 831 obf: h.jb.J
const field_10097 = 0;
// 831 obf: h.jb.c
const field_10098 = 1;
// 831 obf: h.jb.L
const field_10099 = 2;
// 831 obf: h.jb.Y
const field_10100 = 3;
// 831 obf: h.jb.Z
const field_10101 = 5e3;
// 831 obf: h.jb.N
let field_10102 = 0;
// 831 obf: h.jb.C
let field_10103 = 0;
// 831 obf: h.jb.x
let field_10104 = false;
// 831 obf: h.jb.q
let field_10105 = true;
// 831 obf: h.jb.v
let field_10106: ClientSocket | undefined = undefined;
// 831 obf: h.jb.r
let field_10107 = field_10097;
// 831 obf: h.jb.T
const field_10108 = false;
// 831 obf: h.jb.V
const field_10109 = Packet(1e3);
// 831 obf: h.jb.H
let field_10110: Js5NetQueue | undefined = undefined;
// 831 obf: h.jb.t
let field_10111:
    | {
          // 831 obf: h._izp
          method_7388: (arg0: unknown) => void;

          // 831 obf: h._ph
          method_7389: (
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
                            // 831 obf: h._gip
                            field_9932: boolean;
                            // 831 obf: h._gim
                            field_9930: number;
                            // 831 obf: h._gio
                            field_9931: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 831 obf: h._gip
                  field_9932: boolean;
                  // 831 obf: h._gim
                  field_9930: number;
                  // 831 obf: h._gio
                  field_9931: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 831 obf: h.jb.B
const field_10112: { request: unknown; field_9935: unknown; field_9936: unknown; field_9853: unknown; field_9937: unknown }[] = [];
// 831 obf: h.jb.O
const field_10113 = 2;
// 831 obf: h.jb.n
const field_10114 = 0;
// 831 obf: h.jb.h
let method_7527: (
    arg0:
        | { messageType: number; field_9938: unknown }
        | { messageType: number; field_9938: null }
        | { messageType: number; field_9850: unknown; field_9939: number; field_9940: unknown }
        | { messageType: number; field_9850: unknown; field_9940: null }
        | { messageType: number; field_9850: unknown; field_9851: unknown; field_9939: number; field_9852: boolean; field_9941: unknown[] }
        | { messageType: number; field_9850: unknown; field_9851: unknown; field_9852: boolean; field_9941: null }
        | { messageType: number; field_9942: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9943: number },
    arg1?: unknown[]
) => void;

// 831 obf: h.jb.W
const method_7528 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_10093 = arg0;
    field_10094 = arg1;
    field_10095 = arg3;
    field_10096 = arg4;
    field_10110 = new Js5NetQueue();
    if (field_10094 !== undefined) {
        field_10111 = (Js5HTTPQueue as ((arg0: { field_9847: {} | null; field_9848: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9847: field_10094,
            field_9848: arg2
        });
    }
    field_10089 = Date.now();
    field_10085 = field_10088 = Math.floor(field_10089 / 1e3);
    (setInterval as ((arg0: typeof method_7540, arg1: typeof field_10092) => number) & typeof setInterval)(method_7540, field_10092);
};

// 831 obf: h.jb.U
const method_7529 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 831 obf: h.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7527(
            {
                messageType: Js5WorkerMessageType.field_9920,
                field_9938: var1
            },
            [var1]
        );
    } else {
        method_7527({
            messageType: Js5WorkerMessageType.field_9920,
            field_9938: null
        });
    }
};

// 831 obf: h.jb.M
const method_7530 = (): void => {
    if (!method_7539()) {
        field_10105 = true;
        method_7529(255, 255, null);
    } else if (!(field_10110!.method_7389 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7529) => boolean)(255, 255, field_10114, true, method_7529)) {
        method_7529(255, 255, null);
    }
};

// 831 obf: h.jb.o
const method_7531 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 831 obf: h.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7527(
            {
                messageType: Js5WorkerMessageType.field_9923,
                field_9938: var1
            },
            [var1]
        );
    } else {
        method_7527({
            messageType: Js5WorkerMessageType.field_9923,
            field_9938: null
        });
    }
};

// 831 obf: h.jb.Q
const method_7532 = (): void => {
    if (!field_10111!.method_7389(255, 255, field_10114, true, method_7531)) {
        method_7531(255, 255, null);
    }
};

// 831 obf: h.jb.X
const method_7533 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7527(
            {
                messageType: Js5WorkerMessageType.field_9921,
                field_9850: arg1,
                field_9939: var1,
                field_9940: var3
            },
            [var3]
        );
    } else {
        method_7527({
            messageType: Js5WorkerMessageType.field_9921,
            field_9850: arg1,
            field_9940: null
        });
    }
};

// 831 obf: h.jb.k
const method_7534 = (arg0: unknown): void => {
    if (!method_7539()) {
        field_10105 = true;
        method_7533(255, arg0, null);
    } else if (!(field_10110!.method_7389 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7533) => boolean)(255, arg0, field_10114, true, method_7533)) {
        method_7533(255, arg0, null);
    }
};

// 831 obf: h.jb.y
const method_7535 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 831 obf: h._gip
        field_9932: boolean;
        // 831 obf: h._gim
        field_9930: number;
        // 831 obf: h._gio
        field_9931: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('199 ');
        }
        const var1 = arg4.field_9932 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_9930 > 1) {
            var4 = (
                Js5GroupCodec.method_7390 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7390>) &
                    typeof Js5GroupCodec.method_7390
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9930);
            if (arg4.field_9931) {
                throw new Error('200 ');
            }
        } else if (arg4.field_9931) {
            const var5 = new PNG({
                field_9924: (var3 as typeof var3 & { getData: () => unknown }).getData(),
                field_9925: true
            });
            var4 = var5.method_7431()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_7527(
            {
                messageType: Js5WorkerMessageType.field_9922,
                field_9850: arg0,
                field_9851: arg1,
                field_9939: var2,
                field_9852: arg3,
                field_9941: var6
            },
            var6
        );
    } else {
        method_7527({
            messageType: Js5WorkerMessageType.field_9922,
            field_9850: arg0,
            field_9851: arg1,
            field_9852: arg3,
            field_9941: null
        });
    }
};

// 831 obf: h.jb.a
const method_7536 = (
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
        field_9930: arg2,
        field_9931: arg3,
        field_9932: arg4
    };
    if (!method_7539()) {
        field_10105 = true;
        method_7535(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_10111!.method_7389(arg0, arg1, field_10113, true, method_7535, var1, arg7, arg8)) {
            method_7535(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_10110!.method_7389(arg0, arg1, field_10113, arg5, method_7535, var1, arg6)) {
        method_7535(arg0, arg1, null, arg5, var1);
    }
};

// 831 obf: h.jb.F
const method_7537 = (arg0: {
    // 831 obf: h.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_10112.length; var4++) {
        const var5 = field_10112[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9935;
            const var6: unknown = var5.field_9936;
            var2 = var5.field_9853;
            var3 = var5.field_9937;
            field_10112.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_7535(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 831 obf: h._gip
                    field_9932: boolean;
                    // 831 obf: h._gim
                    field_9930: number;
                    // 831 obf: h._gio
                    field_9931: unknown;
                }
            );
        }
    }
};

// 831 obf: h.jb.b
const method_7538 = (): boolean => field_10106 !== undefined && field_10106.method_7398() === field_10106.field_9866;

// 831 obf: h.jb.d
const method_7539 = (): boolean => field_10107 === field_10100;

// 831 obf: h.jb.g
const method_7540 = (): void => {
    const var1 = Date.now();
    if (field_10085 !== Math.floor(var1 / 1e3)) {
        field_10086 = field_10087;
        field_10087 = 0;
        field_10085 = Math.floor(var1 / 1e3);
        if (field_10088 < field_10085 - 10) {
            field_10089 = var1;
            field_10090 = 0;
            field_10091 = 0;
            field_10088 = field_10085;
        }
    }
    if (field_10106 !== undefined && field_10087 % 10 === 0) {
        const var2 = field_10106.method_7402();
        const var3 = field_10091 + field_10090;
        const var4 = Math.floor((var3 / (Date.now() - field_10089)) * 100);
        method_7527({
            messageType: Js5WorkerMessageType.field_9915,
            field_9942: var2,
            ticksPerSecond: field_10086,
            getGroupTime: field_10090,
            serviceTime: field_10091,
            activity: var4
        });
    }
    if (field_10104 && field_10106 !== undefined && field_10106.method_7398() === field_10106.field_9867) {
        method_7543(field_10103 + 1);
    }
    if (method_7538()) {
        method_7542();
    } else if (field_10106 === undefined || field_10106.method_7398() === field_10106.field_9867) {
        method_7541();
    }

    field_10087++;
    field_10091 += Date.now() - var1;
};

// 831 obf: h.jb.P
// 831 obf: h.jb
export class Js5WorkerThread {
    private constructor() {}

    // 831 obf: h.jb._ghx
    static method_7434(arg0: unknown): void {
        method_7527 = arg0 as (
            arg0:
                | { messageType: number; field_9938: unknown }
                | { messageType: number; field_9938: null }
                | { messageType: number; field_9850: unknown; field_9939: number; field_9940: unknown }
                | { messageType: number; field_9850: unknown; field_9940: null }
                | {
                      messageType: number;
                      field_9850: unknown;
                      field_9851: unknown;
                      field_9939: number;
                      field_9852: boolean;
                      field_9941: unknown[];
                  }
                | { messageType: number; field_9850: unknown; field_9851: unknown; field_9852: boolean; field_9941: null }
                | {
                      messageType: number;
                      field_9942: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9943: number },
            arg1?: unknown[]
        ) => unknown;
    }

    // 831 obf: h.jb.onmessage
    static onmessage(arg0: {
        // 831 obf: h.data
        data: {
            messageType: number;
            field_9926: unknown;
            field_9847: unknown;
            field_9848: unknown;
            field_9927: unknown;
            field_9928: number;
            field_9850: unknown;
            field_9929: unknown;
            field_9851: unknown;
            field_9930: number;
            field_9931: unknown;
            field_9932: boolean;
            field_9852: boolean;
            priority: unknown;
            field_9933: unknown;
            field_9934: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9914) {
            method_7528(arg0.data.field_9926, arg0.data.field_9847, arg0.data.field_9848, arg0.data.field_9927, arg0.data.field_9928);
        } else if (var1 === Js5WorkerMessageType.field_9919) {
            if (arg0.data.field_9926 !== undefined) {
                field_10093 = arg0.data.field_9926;
                field_10106!.close();
            }
            if (arg0.data.field_9847 !== undefined) {
                field_10094 = arg0.data.field_9847;
                field_10111!.method_7388(field_10094);
            }
        } else if (var1 === Js5WorkerMessageType.field_9916) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9917) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9920) {
            method_7530();
        } else if (var1 === Js5WorkerMessageType.field_9921) {
            (method_7534 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7534)(arg0.data.field_9850, arg0.data.field_9929);
        } else if (var1 === Js5WorkerMessageType.field_9922) {
            method_7536(
                arg0.data.field_9850,
                arg0.data.field_9851,
                arg0.data.field_9930,
                arg0.data.field_9931,
                arg0.data.field_9932,
                arg0.data.field_9852,
                arg0.data.priority,
                arg0.data.field_9933,
                arg0.data.field_9934
            );
        } else if (var1 === Js5WorkerMessageType.field_9923) {
            method_7532();
        } else {
            throw new Error('198 ' + var1);
        }
    }

    // 831 obf: h.jb._pz
    static readonly service: () => void = method_7540;
}

// 831 obf: h.jb.e
const method_7541 = (): void => {
    if (field_10105 && field_10102 < Date.now() - field_10101) {
        field_10106 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_10093,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_10102 = Date.now();
        field_10105 = false;
        field_10107 = field_10097;
        field_10104 = true;
    } else if (field_10106 !== undefined) {
        field_10110!.method_7420();
        field_10106 = undefined;
        field_10107 = field_10097;
    }
};

// 831 obf: h.jb.K
const method_7542 = (): void => {
    if (field_10107 === field_10097) {
        (field_10106!.write as (arg0: typeof field_10095) => void)(field_10095);
        field_10106!.method_7401();
        field_10107 = field_10098;
    } else if (field_10107 === field_10098) {
        field_10109.setPos(0);
        const var1 = field_10106!.read(field_10109, 1);
        if (var1 === 1) {
            field_10109.setPos(0);
            const var2 = field_10109.g1();
            if (var2 == 0) {
                field_10107 = field_10099;
            }
        }
    } else if (field_10107 === field_10099) {
        const var3 = field_10096 * 4;
        const var4 = (field_10106!.method_7392 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_10109.setPos(0);
                field_10106!.read(field_10109, var3);
                field_10109.setPos(0);
                for (let var5 = 0; var5 < field_10096; var5++) {
                    const var6 = field_10109.method_7307();
                }
            }
            (field_10110!.method_7413 as (arg0: typeof field_10106, arg1: boolean) => void)(field_10106, false);
            field_10107 = field_10100;
            field_10105 = false;
            field_10104 = false;
            method_7543(0);
        }
    } else {
        const var7 = field_10110!.service();
        if (!var7) {
            field_10105 = true;
        }
    }
};

// 831 obf: h.jb.j
const method_7543 = (arg0: number): void => {
    field_10103 = arg0;
    method_7527({
        messageType: Js5WorkerMessageType.field_9918,
        field_9943: field_10103
    });
};

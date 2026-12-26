import { Packet } from '../../bytepacking/Packet';
import { EncodeType } from '../../constants/EncodeType';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 854 obf: h.biu.G
let field_10024: number;
// 854 obf: h.biu.c
let field_10025 = 0;
let field_10026 = 0;
// 854 obf: h.biu.x
let field_10027 = 0;
// 854 obf: h.biu.Y
let field_10028 = 0;
// 854 obf: h.biu.F
let field_10029 = 0;
// 854 obf: h.biu.u
let field_10030 = 0;
// 854 obf: h.biu.D
const field_10031 = true ? 5 : {};
// 854 obf: h.biu.C
let field_10032: unknown;
// 854 obf: h.biu.y
let field_10033: unknown;
// 854 obf: h.biu.a
let field_10034: unknown;
// 854 obf: h.biu.Z
let field_10035: number;
// 854 obf: h.biu.J
const field_10036 = 0;
// 854 obf: h.biu.e
const field_10037 = 1;
// 854 obf: h.biu.L
const field_10038 = 2;
// 854 obf: h.biu.W
const field_10039 = 3;
// 854 obf: h.biu.X
const field_10040 = 5e3;
// 854 obf: h.biu.N
let field_10041 = 0;
// 854 obf: h.biu.i
let field_10042 = 0;
// 854 obf: h.biu.A
let field_10043 = false;
// 854 obf: h.biu.s
let field_10044 = true;
// 854 obf: h.biu.z
let field_10045: ClientSocket | undefined = undefined;
// 854 obf: h.biu.t
let field_10046 = field_10036;
// 854 obf: h.biu.R
const field_10047 = false;
// 854 obf: h.biu.T
const field_10048 = new Packet(1e3);
// 854 obf: h.biu.I
let field_10049: Js5NetQueue | undefined = undefined;
// 854 obf: h.biu.v
let field_10050:
    | {
          // 854 obf: h._ixk
          method_7441: (arg0: unknown) => void;

          // 854 obf: h._pd
          method_7419: (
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
                            // 854 obf: h._ggp
                            field_9871: boolean;
                            // 854 obf: h._ggm
                            field_9869: number;
                            // 854 obf: h._ggn
                            field_9870: number;
                        }
                    ) => void),
              arg5?: {
                  // 854 obf: h._ggp
                  field_9871: boolean;
                  // 854 obf: h._ggm
                  field_9869: number;
                  // 854 obf: h._ggn
                  field_9870: number;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 854 obf: h.biu.E
const field_10051: { request: unknown; field_9874: unknown; field_9875: unknown; field_9836: unknown; field_9876: unknown }[] = [];
// 854 obf: h.biu.O
const field_10052 = 2;
// 854 obf: h.biu.q
const field_10053 = 0;
// 854 obf: h.biu.j
let method_7537: (
    arg0:
        | { messageType: number; field_9877: unknown }
        | { messageType: number; field_9877: null }
        | { messageType: number; field_9832: unknown; field_9878: number; field_9879: unknown }
        | { messageType: number; field_9832: unknown; field_9879: null }
        | {
              messageType: number;
              field_9832: unknown;
              field_9833: unknown;
              field_9878: number;
              field_9834: boolean;
              field_9880: ArrayBuffer[];
          }
        | { messageType: number; field_9832: unknown; field_9833: unknown; field_9834: boolean; field_9880: null }
        | { messageType: number; field_9881: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9882: number },
    arg1?: unknown[] | ArrayBuffer[]
) => void;

// 854 obf: h.biu.U
const method_7538 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_10032 = arg0;
    field_10033 = arg1;
    field_10034 = arg3;
    field_10035 = arg4;
    field_10049 = new Js5NetQueue();
    if (field_10033 !== undefined) {
        field_10050 = (Js5HTTPQueue as ((arg0: { field_9861: {} | null; field_9862: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9861: field_10033,
            field_9862: arg2
        });
    }
    field_10028 = Date.now();
    field_10024 = field_10027 = Math.floor(field_10028 / 1e3);
    (setInterval as ((arg0: typeof method_7550, arg1: typeof field_10031) => number) & typeof setInterval)(method_7550, field_10031);
};

// 854 obf: h.biu.S
const method_7539 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 854 obf: h.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7537(
            {
                messageType: Js5WorkerMessageType.field_9857,
                field_9877: var1
            },
            [var1]
        );
    } else {
        method_7537({
            messageType: Js5WorkerMessageType.field_9857,
            field_9877: null
        });
    }
};

// 854 obf: h.biu.M
const method_7540 = (): void => {
    if (!method_7549()) {
        field_10044 = true;
        method_7539(255, 255, null);
    } else if (!(field_10049!.method_7419 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7539) => boolean)(255, 255, field_10053, true, method_7539)) {
        method_7539(255, 255, null);
    }
};

// 854 obf: h.biu.r
const method_7541 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 854 obf: h.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7537(
            {
                messageType: Js5WorkerMessageType.field_9860,
                field_9877: var1
            },
            [var1]
        );
    } else {
        method_7537({
            messageType: Js5WorkerMessageType.field_9860,
            field_9877: null
        });
    }
};

// 854 obf: h.biu.Q
const method_7542 = (): void => {
    if (!field_10050!.method_7419(255, 255, field_10053, true, method_7541)) {
        method_7541(255, 255, null);
    }
};

// 854 obf: h.biu.V
const method_7543 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7537(
            {
                messageType: Js5WorkerMessageType.field_9858,
                field_9832: arg1,
                field_9878: var1,
                field_9879: var3
            },
            [var3]
        );
    } else {
        method_7537({
            messageType: Js5WorkerMessageType.field_9858,
            field_9832: arg1,
            field_9879: null
        });
    }
};

// 854 obf: h.biu.n
const method_7544 = (arg0: unknown): void => {
    if (!method_7549()) {
        field_10044 = true;
        method_7543(255, arg0, null);
    } else if (!(field_10049!.method_7419 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7543) => boolean)(255, arg0, field_10053, true, method_7543)) {
        method_7543(255, arg0, null);
    }
};

// 854 obf: h.biu.B
const method_7545 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 854 obf: h._ggp
        field_9871: boolean;
        // 854 obf: h._ggm
        field_9869: number;
        // 854 obf: h._ggn
        field_9870: number;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('1199 ');
        }
        const var1 = arg4.field_9871 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.field_9869 > 1) {
            var4 = (
                Js5GroupCodec.method_7442 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7442>) &
                    typeof Js5GroupCodec.method_7442
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9869) as ArrayBuffer;
            if (arg4.field_9870 === EncodeType.field_9822) {
                throw new Error('1200 ');
            }
        } else if (arg4.field_9870 === EncodeType.field_9822) {
            const var5 = new Packet(undefined, (var3 as typeof var3 & { getData: () => ArrayBuffer | undefined }).getData());
            const var6 = var5.g1();
            let var7 = 0;
            let var8: Uint8Array | undefined;
            for (let var9 = 0; var9 < var6; var9++) {
                const var10 = var5.method_7315();
                const var11 = new ArrayBuffer(var10);
                var5.method_7333(var11, 0, var10);
                const var12 = new PNG({
                    field_9849: var11,
                    field_9850: true
                });
                const var13 = var12.method_7437();
                if (var4 === undefined) {
                    var4 = new ArrayBuffer(var13!.length * var6);
                    var8 = new Uint8Array(var4);
                }
                (var8!.set as (arg0: typeof var13, arg1: number) => void)(var13, var7);
                var7 += var13!.length;
            }
        } else {
            var4 = (var3 as typeof var3 & { getData: () => ArrayBuffer }).getData();
        }

        const var14 = [var4];
        (
            method_7537 as ((
                arg0: {
                    messageType: 30;
                    field_9832: unknown;
                    field_9833: unknown;
                    field_9878: number;
                    field_9834: boolean;
                    field_9880: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_7537>) &
                typeof method_7537
        )(
            {
                messageType: Js5WorkerMessageType.field_9859,
                field_9832: arg0,
                field_9833: arg1,
                field_9878: var2,
                field_9834: arg3,
                field_9880: var14
            },
            var14
        );
    } else {
        method_7537({
            messageType: Js5WorkerMessageType.field_9859,
            field_9832: arg0,
            field_9833: arg1,
            field_9834: arg3,
            field_9880: null
        });
    }
};

// 854 obf: h.biu.b
const method_7546 = (
    arg0: unknown,
    arg1: unknown,
    arg2: number,
    arg3: number,
    arg4: boolean,
    arg5: boolean,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown
): void => {
    const var1 = {
        field_9869: arg2,
        field_9870: arg3,
        field_9871: arg4
    };
    if (!method_7549()) {
        field_10044 = true;
        method_7545(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_10050!.method_7419(arg0, arg1, field_10052, true, method_7545, var1, arg7, arg8)) {
            method_7545(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_10049!.method_7419(arg0, arg1, field_10052, arg5, method_7545, var1, arg6)) {
        method_7545(arg0, arg1, null, arg5, var1);
    }
};

// 854 obf: h.biu.H
const method_7547 = (arg0: {
    // 854 obf: h.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_10051.length; var4++) {
        const var5 = field_10051[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9874;
            const var6: unknown = var5.field_9875;
            var2 = var5.field_9836;
            var3 = var5.field_9876;
            field_10051.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_7545(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 854 obf: h._ggp
                    field_9871: boolean;
                    // 854 obf: h._ggm
                    field_9869: number;
                    // 854 obf: h._ggn
                    field_9870: number;
                }
            );
        }
    }
};

// 854 obf: h.biu.d
const method_7548 = (): boolean => field_10045 !== undefined && field_10045.method_7402() === field_10045.field_9828;

// 854 obf: h.biu.g
const method_7549 = (): boolean => field_10046 === field_10039;

// 854 obf: h.biu.k
const method_7550 = (): void => {
    const var1 = Date.now();
    if (field_10024 !== Math.floor(var1 / 1e3)) {
        field_10025 = field_10026;
        field_10026 = 0;
        field_10024 = Math.floor(var1 / 1e3);
        if (field_10027 < field_10024 - 10) {
            field_10028 = var1;
            field_10029 = 0;
            field_10030 = 0;
            field_10027 = field_10024;
        }
    }
    if (field_10045 !== undefined && field_10026 % 10 === 0) {
        const var2 = field_10045.method_7406();
        const var3 = field_10030 + field_10029;
        const var4 = Math.floor((var3 / (Date.now() - field_10028)) * 100);
        method_7537({
            messageType: Js5WorkerMessageType.field_9852,
            field_9881: var2,
            ticksPerSecond: field_10025,
            getGroupTime: field_10029,
            serviceTime: field_10030,
            activity: var4
        });
    }
    if (field_10043 && field_10045 !== undefined && field_10045.method_7402() === field_10045.field_9829) {
        method_7553(field_10042 + 1);
    }
    if (method_7548()) {
        method_7552();
    } else if (field_10045 === undefined || field_10045.method_7402() === field_10045.field_9829) {
        method_7551();
    }

    field_10026++;
    field_10030 += Date.now() - var1;
};

// 854 obf: h.biu.P
// 854 obf: h.biu
export class Js5WorkerThread {
    private constructor() {}

    // 854 obf: h.biu._gfy
    static method_7444(arg0: unknown): void {
        method_7537 = arg0 as (
            arg0:
                | { messageType: number; field_9877: unknown }
                | { messageType: number; field_9877: null }
                | { messageType: number; field_9832: unknown; field_9878: number; field_9879: unknown }
                | { messageType: number; field_9832: unknown; field_9879: null }
                | {
                      messageType: number;
                      field_9832: unknown;
                      field_9833: unknown;
                      field_9878: number;
                      field_9834: boolean;
                      field_9880: ArrayBuffer[];
                  }
                | { messageType: number; field_9832: unknown; field_9833: unknown; field_9834: boolean; field_9880: null }
                | {
                      messageType: number;
                      field_9881: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9882: number },
            arg1?: unknown[] | ArrayBuffer[]
        ) => unknown;
    }

    // 854 obf: h.biu.onmessage
    static onmessage(arg0: {
        // 854 obf: h.data
        data: {
            messageType: number;
            field_9865: unknown;
            field_9861: unknown;
            field_9862: unknown;
            field_9866: unknown;
            field_9867: number;
            field_9832: unknown;
            field_9868: unknown;
            field_9833: unknown;
            field_9869: number;
            field_9870: number;
            field_9871: boolean;
            field_9834: boolean;
            priority: unknown;
            field_9872: unknown;
            field_9873: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9851) {
            method_7538(arg0.data.field_9865, arg0.data.field_9861, arg0.data.field_9862, arg0.data.field_9866, arg0.data.field_9867);
        } else if (var1 === Js5WorkerMessageType.field_9856) {
            if (arg0.data.field_9865 !== undefined) {
                field_10032 = arg0.data.field_9865;
                field_10045!.close();
            }
            if (arg0.data.field_9861 !== undefined) {
                field_10033 = arg0.data.field_9861;
                field_10050!.method_7441(field_10033);
            }
        } else if (var1 === Js5WorkerMessageType.field_9853) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9854) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9857) {
            method_7540();
        } else if (var1 === Js5WorkerMessageType.field_9858) {
            (method_7544 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7544)(arg0.data.field_9832, arg0.data.field_9868);
        } else if (var1 === Js5WorkerMessageType.field_9859) {
            method_7546(
                arg0.data.field_9832,
                arg0.data.field_9833,
                arg0.data.field_9869,
                arg0.data.field_9870,
                arg0.data.field_9871,
                arg0.data.field_9834,
                arg0.data.priority,
                arg0.data.field_9872,
                arg0.data.field_9873
            );
        } else if (var1 === Js5WorkerMessageType.field_9860) {
            method_7542();
        } else {
            throw new Error('1198 ' + var1);
        }
    }

    // 854 obf: h.biu._pu
    static readonly service: () => void = method_7550;
}

// 854 obf: h.biu.h
const method_7551 = (): void => {
    if (field_10044 && field_10041 < Date.now() - field_10040) {
        field_10045 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_10032,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_10041 = Date.now();
        field_10044 = false;
        field_10046 = field_10036;
        field_10043 = true;
    } else if (field_10045 !== undefined) {
        field_10049!.method_7426();
        field_10045 = undefined;
        field_10046 = field_10036;
    }
};

// 854 obf: h.biu.K
const method_7552 = (): void => {
    if (field_10046 === field_10036) {
        (field_10045!.write as (arg0: typeof field_10034) => void)(field_10034);
        field_10045!.method_7405();
        field_10046 = field_10037;
    } else if (field_10046 === field_10037) {
        field_10048.setPos(0);
        const var1 = field_10045!.read(field_10048, 1);
        if (var1 === 1) {
            field_10048.setPos(0);
            const var2 = field_10048.g1();
            if (var2 == 0) {
                field_10046 = field_10038;
            }
        }
    } else if (field_10046 === field_10038) {
        const var3 = field_10035 * 4;
        const var4 = (field_10045!.method_7400 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_10048.setPos(0);
                field_10045!.read(field_10048, var3);
                field_10048.setPos(0);
                for (let var5 = 0; var5 < field_10035; var5++) {
                    const var6 = field_10048.method_7315();
                }
            }
            (field_10049!.method_7418 as (arg0: typeof field_10045, arg1: boolean) => void)(field_10045, false);
            field_10046 = field_10039;
            field_10044 = false;
            field_10043 = false;
            method_7553(0);
        }
    } else {
        const var7 = field_10049!.service();
        if (!var7) {
            field_10044 = true;
        }
    }
};

// 854 obf: h.biu.m
const method_7553 = (arg0: number): void => {
    field_10042 = arg0;
    method_7537({
        messageType: Js5WorkerMessageType.field_9855,
        field_9882: field_10042
    });
};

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

// 855 obf: i.fi.F
let field_10017: number;
// 855 obf: i.fi.y
let field_10018 = 0;
let field_10019 = 0;
// 855 obf: i.fi.u
let field_10020 = 0;
// 855 obf: i.fi.P
let field_10021 = 0;
// 855 obf: i.fi.D
let field_10022 = 0;
// 855 obf: i.fi.s
let field_10023 = 0;
// 855 obf: i.fi.A
const field_10024 = true ? 5 : {};
// 855 obf: i.fi.E
let field_10025: unknown;
// 855 obf: i.fi.C
let field_10026: unknown;
// 855 obf: i.fi.Z
let field_10027: unknown;
// 855 obf: i.fi.Y
let field_10028: number;
// 855 obf: i.fi.I
const field_10029 = 0;
// 855 obf: i.fi.c
const field_10030 = 1;
// 855 obf: i.fi.K
const field_10031 = 2;
// 855 obf: i.fi.W
const field_10032 = 3;
// 855 obf: i.fi.X
const field_10033 = 5e3;
// 855 obf: i.fi.M
let field_10034 = 0;
// 855 obf: i.fi.j
let field_10035 = 0;
// 855 obf: i.fi.x
let field_10036 = false;
// 855 obf: i.fi.q
let field_10037 = true;
// 855 obf: i.fi.v
let field_10038: ClientSocket | undefined = undefined;
// 855 obf: i.fi.r
let field_10039 = field_10029;
// 855 obf: i.fi.R
const field_10040 = false;
// 855 obf: i.fi.T
const field_10041 = new Packet(1e3);
// 855 obf: i.fi.H
let field_10042: Js5NetQueue | undefined = undefined;
// 855 obf: i.fi.t
let field_10043:
    | {
          // 855 obf: i._ixn
          method_7410: (arg0: unknown) => void;

          // 855 obf: i._ox
          method_7411: (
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
                            // 855 obf: i._ggj
                            field_9864: boolean;
                            // 855 obf: i._ggg
                            field_9862: number;
                            // 855 obf: i._ggi
                            field_9863: number;
                        }
                    ) => void),
              arg5?: {
                  // 855 obf: i._ggj
                  field_9864: boolean;
                  // 855 obf: i._ggg
                  field_9862: number;
                  // 855 obf: i._ggi
                  field_9863: number;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 855 obf: i.fi.B
const field_10044: { request: unknown; field_9867: unknown; field_9868: unknown; field_9791: unknown; field_9869: unknown }[] = [];
// 855 obf: i.fi.N
const field_10045 = 2;
// 855 obf: i.fi.n
const field_10046 = 0;
// 855 obf: i.fi.g
let method_7538: (
    arg0:
        | { messageType: number; field_9870: unknown }
        | { messageType: number; field_9870: null }
        | { messageType: number; field_9788: unknown; field_9871: number; field_9872: unknown }
        | { messageType: number; field_9788: unknown; field_9872: null }
        | {
              messageType: number;
              field_9788: unknown;
              field_9789: unknown;
              field_9871: number;
              field_9790: boolean;
              field_9873: ArrayBuffer[];
          }
        | { messageType: number; field_9788: unknown; field_9789: unknown; field_9790: boolean; field_9873: null }
        | { messageType: number; field_9874: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9875: number },
    arg1?: unknown[] | ArrayBuffer[]
) => void;

// 855 obf: i.fi.U
const method_7539 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_10025 = arg0;
    field_10026 = arg1;
    field_10027 = arg3;
    field_10028 = arg4;
    field_10042 = new Js5NetQueue();
    if (field_10026 !== undefined) {
        field_10043 = (Js5HTTPQueue as ((arg0: { field_9785: {} | null; field_9786: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9785: field_10026,
            field_9786: arg2
        });
    }
    field_10021 = Date.now();
    field_10017 = field_10020 = Math.floor(field_10021 / 1e3);
    (setInterval as ((arg0: typeof method_7551, arg1: typeof field_10024) => number) & typeof setInterval)(method_7551, field_10024);
};

// 855 obf: i.fi.S
const method_7540 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 855 obf: i.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7538(
            {
                messageType: Js5WorkerMessageType.field_9854,
                field_9870: var1
            },
            [var1]
        );
    } else {
        method_7538({
            messageType: Js5WorkerMessageType.field_9854,
            field_9870: null
        });
    }
};

// 855 obf: i.fi.L
const method_7541 = (): void => {
    if (!method_7550()) {
        field_10037 = true;
        method_7540(255, 255, null);
    } else if (!(field_10042!.method_7411 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7540) => boolean)(255, 255, field_10046, true, method_7540)) {
        method_7540(255, 255, null);
    }
};

// 855 obf: i.fi.o
const method_7542 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 855 obf: i.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7538(
            {
                messageType: Js5WorkerMessageType.field_9857,
                field_9870: var1
            },
            [var1]
        );
    } else {
        method_7538({
            messageType: Js5WorkerMessageType.field_9857,
            field_9870: null
        });
    }
};

// 855 obf: i.fi.Q
const method_7543 = (): void => {
    if (!field_10043!.method_7411(255, 255, field_10046, true, method_7542)) {
        method_7542(255, 255, null);
    }
};

// 855 obf: i.fi.V
const method_7544 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7538(
            {
                messageType: Js5WorkerMessageType.field_9855,
                field_9788: arg1,
                field_9871: var1,
                field_9872: var3
            },
            [var3]
        );
    } else {
        method_7538({
            messageType: Js5WorkerMessageType.field_9855,
            field_9788: arg1,
            field_9872: null
        });
    }
};

// 855 obf: i.fi.i
const method_7545 = (arg0: unknown): void => {
    if (!method_7550()) {
        field_10037 = true;
        method_7544(255, arg0, null);
    } else if (!(field_10042!.method_7411 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7544) => boolean)(255, arg0, field_10046, true, method_7544)) {
        method_7544(255, arg0, null);
    }
};

// 855 obf: i.fi.z
const method_7546 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 855 obf: i._ggj
        field_9864: boolean;
        // 855 obf: i._ggg
        field_9862: number;
        // 855 obf: i._ggi
        field_9863: number;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('990 ');
        }
        const var1 = arg4.field_9864 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.field_9862 > 1) {
            var4 = (
                Js5GroupCodec.method_7425 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7425>) &
                    typeof Js5GroupCodec.method_7425
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9862) as ArrayBuffer;
            if (arg4.field_9863 === EncodeType.field_9773) {
                throw new Error('991 ');
            }
        } else if (arg4.field_9863 === EncodeType.field_9773) {
            const var5 = new Packet(undefined, (var3 as typeof var3 & { getData: () => ArrayBuffer | undefined }).getData());
            const var6 = var5.g1();
            let var7 = 0;
            let var8: Uint8Array | undefined;
            for (let var9 = 0; var9 < var6; var9++) {
                const var10 = var5.method_7318();
                const var11 = new ArrayBuffer(var10);
                var5.method_7336(var11, 0, var10);
                const var12 = new PNG({
                    field_9797: var11,
                    field_9798: true
                });
                const var13 = var12.method_7422();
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
            method_7538 as ((
                arg0: {
                    messageType: 30;
                    field_9788: unknown;
                    field_9789: unknown;
                    field_9871: number;
                    field_9790: boolean;
                    field_9873: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_7538>) &
                typeof method_7538
        )(
            {
                messageType: Js5WorkerMessageType.field_9856,
                field_9788: arg0,
                field_9789: arg1,
                field_9871: var2,
                field_9790: arg3,
                field_9873: var14
            },
            var14
        );
    } else {
        method_7538({
            messageType: Js5WorkerMessageType.field_9856,
            field_9788: arg0,
            field_9789: arg1,
            field_9790: arg3,
            field_9873: null
        });
    }
};

// 855 obf: i.fi.a
const method_7547 = (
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
        field_9862: arg2,
        field_9863: arg3,
        field_9864: arg4
    };
    if (!method_7550()) {
        field_10037 = true;
        method_7546(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_10043!.method_7411(arg0, arg1, field_10045, true, method_7546, var1, arg7, arg8)) {
            method_7546(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_10042!.method_7411(arg0, arg1, field_10045, arg5, method_7546, var1, arg6)) {
        method_7546(arg0, arg1, null, arg5, var1);
    }
};

// 855 obf: i.fi.G
const method_7548 = (arg0: {
    // 855 obf: i.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_10044.length; var4++) {
        const var5 = field_10044[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9867;
            const var6: unknown = var5.field_9868;
            var2 = var5.field_9791;
            var3 = var5.field_9869;
            field_10044.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_7546(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 855 obf: i._ggj
                    field_9864: boolean;
                    // 855 obf: i._ggg
                    field_9862: number;
                    // 855 obf: i._ggi
                    field_9863: number;
                }
            );
        }
    }
};

// 855 obf: i.fi.b
const method_7549 = (): boolean => field_10038 !== undefined && field_10038.method_7403() === field_10038.field_9781;

// 855 obf: i.fi.d
const method_7550 = (): boolean => field_10039 === field_10032;

// 855 obf: i.fi.k
const method_7551 = (): void => {
    const var1 = Date.now();
    if (field_10017 !== Math.floor(var1 / 1e3)) {
        field_10018 = field_10019;
        field_10019 = 0;
        field_10017 = Math.floor(var1 / 1e3);
        if (field_10020 < field_10017 - 10) {
            field_10021 = var1;
            field_10022 = 0;
            field_10023 = 0;
            field_10020 = field_10017;
        }
    }
    if (field_10038 !== undefined && field_10019 % 10 === 0) {
        const var2 = field_10038.method_7407();
        const var3 = field_10023 + field_10022;
        const var4 = Math.floor((var3 / (Date.now() - field_10021)) * 100);
        method_7538({
            messageType: Js5WorkerMessageType.field_9849,
            field_9874: var2,
            ticksPerSecond: field_10018,
            getGroupTime: field_10022,
            serviceTime: field_10023,
            activity: var4
        });
    }
    if (field_10036 && field_10038 !== undefined && field_10038.method_7403() === field_10038.field_9782) {
        method_7554(field_10035 + 1);
    }
    if (method_7549()) {
        method_7553();
    } else if (field_10038 === undefined || field_10038.method_7403() === field_10038.field_9782) {
        method_7552();
    }

    field_10019++;
    field_10023 += Date.now() - var1;
};

// 855 obf: i.fi.O
// 855 obf: i.fi
export class Js5WorkerThread {
    private constructor() {}

    // 855 obf: i.fi._gfr
    static method_7445(arg0: unknown): void {
        method_7538 = arg0 as (
            arg0:
                | { messageType: number; field_9870: unknown }
                | { messageType: number; field_9870: null }
                | { messageType: number; field_9788: unknown; field_9871: number; field_9872: unknown }
                | { messageType: number; field_9788: unknown; field_9872: null }
                | {
                      messageType: number;
                      field_9788: unknown;
                      field_9789: unknown;
                      field_9871: number;
                      field_9790: boolean;
                      field_9873: ArrayBuffer[];
                  }
                | { messageType: number; field_9788: unknown; field_9789: unknown; field_9790: boolean; field_9873: null }
                | {
                      messageType: number;
                      field_9874: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9875: number },
            arg1?: unknown[] | ArrayBuffer[]
        ) => unknown;
    }

    // 855 obf: i.fi.onmessage
    static onmessage(arg0: {
        // 855 obf: i.data
        data: {
            messageType: number;
            field_9858: unknown;
            field_9785: unknown;
            field_9786: unknown;
            field_9859: unknown;
            field_9860: number;
            field_9788: unknown;
            field_9861: unknown;
            field_9789: unknown;
            field_9862: number;
            field_9863: number;
            field_9864: boolean;
            field_9790: boolean;
            priority: unknown;
            field_9865: unknown;
            field_9866: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9848) {
            method_7539(arg0.data.field_9858, arg0.data.field_9785, arg0.data.field_9786, arg0.data.field_9859, arg0.data.field_9860);
        } else if (var1 === Js5WorkerMessageType.field_9853) {
            if (arg0.data.field_9858 !== undefined) {
                field_10025 = arg0.data.field_9858;
                field_10038!.close();
            }
            if (arg0.data.field_9785 !== undefined) {
                field_10026 = arg0.data.field_9785;
                field_10043!.method_7410(field_10026);
            }
        } else if (var1 === Js5WorkerMessageType.field_9850) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9851) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9854) {
            method_7541();
        } else if (var1 === Js5WorkerMessageType.field_9855) {
            (method_7545 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7545)(arg0.data.field_9788, arg0.data.field_9861);
        } else if (var1 === Js5WorkerMessageType.field_9856) {
            method_7547(
                arg0.data.field_9788,
                arg0.data.field_9789,
                arg0.data.field_9862,
                arg0.data.field_9863,
                arg0.data.field_9864,
                arg0.data.field_9790,
                arg0.data.priority,
                arg0.data.field_9865,
                arg0.data.field_9866
            );
        } else if (var1 === Js5WorkerMessageType.field_9857) {
            method_7543();
        } else {
            throw new Error('989 ' + var1);
        }
    }

    // 855 obf: i.fi._pn
    static readonly service: () => void = method_7551;
}

// 855 obf: i.fi.e
const method_7552 = (): void => {
    if (field_10037 && field_10034 < Date.now() - field_10033) {
        field_10038 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_10025,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_10034 = Date.now();
        field_10037 = false;
        field_10039 = field_10029;
        field_10036 = true;
    } else if (field_10038 !== undefined) {
        field_10042!.method_7444();
        field_10038 = undefined;
        field_10039 = field_10029;
    }
};

// 855 obf: i.fi.J
const method_7553 = (): void => {
    if (field_10039 === field_10029) {
        (field_10038!.write as (arg0: typeof field_10027) => void)(field_10027);
        field_10038!.method_7406();
        field_10039 = field_10030;
    } else if (field_10039 === field_10030) {
        field_10041.setPos(0);
        const var1 = field_10038!.read(field_10041, 1);
        if (var1 === 1) {
            field_10041.setPos(0);
            const var2 = field_10041.g1();
            if (var2 == 0) {
                field_10039 = field_10031;
            }
        }
    } else if (field_10039 === field_10031) {
        const var3 = field_10028 * 4;
        const var4 = (field_10038!.method_7401 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_10041.setPos(0);
                field_10038!.read(field_10041, var3);
                field_10041.setPos(0);
                for (let var5 = 0; var5 < field_10028; var5++) {
                    const var6 = field_10041.method_7318();
                }
            }
            (field_10042!.method_7437 as (arg0: typeof field_10038, arg1: boolean) => void)(field_10038, false);
            field_10039 = field_10032;
            field_10037 = false;
            field_10036 = false;
            method_7554(0);
        }
    } else {
        const var7 = field_10042!.service();
        if (!var7) {
            field_10037 = true;
        }
    }
};

// 855 obf: i.fi.h
const method_7554 = (arg0: number): void => {
    field_10035 = arg0;
    method_7538({
        messageType: Js5WorkerMessageType.field_9852,
        field_9875: field_10035
    });
};

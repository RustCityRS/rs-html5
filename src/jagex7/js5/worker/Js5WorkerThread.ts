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

// 854 obf: bootstrap.biu.G
let field_4920: number;
// 854 obf: bootstrap.biu.c
let field_4921 = 0;
let field_4922 = 0;
// 854 obf: bootstrap.biu.x
let field_4923 = 0;
// 854 obf: bootstrap.biu.Y
let field_4924 = 0;
// 854 obf: bootstrap.biu.F
let field_4925 = 0;
// 854 obf: bootstrap.biu.u
let field_4926 = 0;
// 854 obf: bootstrap.biu.D
const field_4927 = true ? 5 : {};
// 854 obf: bootstrap.biu.C
let field_4928: unknown;
// 854 obf: bootstrap.biu.y
let field_4929: unknown;
// 854 obf: bootstrap.biu.a
let field_4930: unknown;
// 854 obf: bootstrap.biu.Z
let field_4931: number;
// 854 obf: bootstrap.biu.J
const field_4932 = 0;
// 854 obf: bootstrap.biu.e
const field_4933 = 1;
// 854 obf: bootstrap.biu.L
const field_4934 = 2;
// 854 obf: bootstrap.biu.W
const field_4935 = 3;
// 854 obf: bootstrap.biu.X
const field_4936 = 5e3;
// 854 obf: bootstrap.biu.N
let field_4937 = 0;
// 854 obf: bootstrap.biu.i
let field_4938 = 0;
// 854 obf: bootstrap.biu.A
let field_4939 = false;
// 854 obf: bootstrap.biu.s
let field_4940 = true;
// 854 obf: bootstrap.biu.z
let field_4941: ClientSocket | undefined = undefined;
// 854 obf: bootstrap.biu.t
let field_4942 = field_4932;
// 854 obf: bootstrap.biu.R
const field_4943 = false;
// 854 obf: bootstrap.biu.T
const field_4944 = Packet(1e3);
// 854 obf: bootstrap.biu.I
let field_4945: Js5NetQueue | undefined = undefined;
// 854 obf: bootstrap.biu.v
let field_4946:
    | {
          // 854 obf: bootstrap._ixk
          method_1154: (arg0: unknown) => void;

          // 854 obf: bootstrap._pd
          method_1127: (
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
                            // 854 obf: bootstrap._ggp
                            field_1185: boolean;
                            // 854 obf: bootstrap._ggm
                            field_1183: number;
                            // 854 obf: bootstrap._ggn
                            field_1184: number;
                        }
                    ) => void),
              arg5?: {
                  // 854 obf: bootstrap._ggp
                  field_1185: boolean;
                  // 854 obf: bootstrap._ggm
                  field_1183: number;
                  // 854 obf: bootstrap._ggn
                  field_1184: number;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => boolean | undefined;
      }
    | undefined = undefined;
// 854 obf: bootstrap.biu.E
const field_4947: { request: unknown; field_1194: unknown; field_1195: unknown; field_1150: unknown; field_1196: unknown }[] = [];
// 854 obf: bootstrap.biu.O
const field_4948 = 2;
// 854 obf: bootstrap.biu.q
const field_4949 = 0;
// 854 obf: bootstrap.biu.j
let method_4397: (
    arg0:
        | { messageType: number; field_1188: unknown }
        | { messageType: number; field_1188: null }
        | { messageType: number; field_1147: unknown; field_1189: number; field_1190: unknown }
        | { messageType: number; field_1147: unknown; field_1190: null }
        | {
              messageType: number;
              field_1147: unknown;
              field_587: unknown;
              field_1189: number;
              field_1148: boolean;
              field_1191: ArrayBuffer[];
          }
        | { messageType: number; field_1147: unknown; field_587: unknown; field_1148: boolean; field_1191: null }
        | { messageType: number; field_1192: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_1193: number },
    arg1?: unknown[] | ArrayBuffer[]
) => void;

// 854 obf: bootstrap.biu.U
const method_4398 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_4928 = arg0;
    field_4929 = arg1;
    field_4930 = arg3;
    field_4931 = arg4;
    field_4945 = new Js5NetQueue();
    if (field_4929 !== undefined) {
        field_4946 = (Js5HTTPQueue as ((arg0: { field_1176: {} | null; field_1177: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_1176: field_4929,
            field_1177: arg2
        });
    }
    field_4924 = Date.now();
    field_4920 = field_4923 = Math.floor(field_4924 / 1e3);
    (setInterval as ((arg0: typeof method_4410, arg1: typeof field_4927) => number) & typeof setInterval)(method_4410, field_4927);
};

// 854 obf: bootstrap.biu.S
const method_4399 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 854 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4397(
            {
                messageType: Js5WorkerMessageType.field_1172,
                field_1188: var1
            },
            [var1]
        );
    } else {
        method_4397({
            messageType: Js5WorkerMessageType.field_1172,
            field_1188: null
        });
    }
};

// 854 obf: bootstrap.biu.M
const method_4400 = (): void => {
    if (!method_4409()) {
        field_4940 = true;
        method_4399(255, 255, null);
    } else if (!(field_4945!.method_1127 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_4399) => boolean)(255, 255, field_4949, true, method_4399)) {
        method_4399(255, 255, null);
    }
};

// 854 obf: bootstrap.biu.r
const method_4401 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 854 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4397(
            {
                messageType: Js5WorkerMessageType.field_1175,
                field_1188: var1
            },
            [var1]
        );
    } else {
        method_4397({
            messageType: Js5WorkerMessageType.field_1175,
            field_1188: null
        });
    }
};

// 854 obf: bootstrap.biu.Q
const method_4402 = (): void => {
    if (!field_4946!.method_1127(255, 255, field_4949, true, method_4401)) {
        method_4401(255, 255, null);
    }
};

// 854 obf: bootstrap.biu.V
const method_4403 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_4397(
            {
                messageType: Js5WorkerMessageType.field_1173,
                field_1147: arg1,
                field_1189: var1,
                field_1190: var3
            },
            [var3]
        );
    } else {
        method_4397({
            messageType: Js5WorkerMessageType.field_1173,
            field_1147: arg1,
            field_1190: null
        });
    }
};

// 854 obf: bootstrap.biu.n
const method_4404 = (arg0: unknown): void => {
    if (!method_4409()) {
        field_4940 = true;
        method_4403(255, arg0, null);
    } else if (!(field_4945!.method_1127 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_4403) => boolean)(255, arg0, field_4949, true, method_4403)) {
        method_4403(255, arg0, null);
    }
};

// 854 obf: bootstrap.biu.B
const method_4405 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 854 obf: bootstrap._ggp
        field_1185: boolean;
        // 854 obf: bootstrap._ggm
        field_1183: number;
        // 854 obf: bootstrap._ggn
        field_1184: number;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('1199 ');
        }
        const var1 = arg4.field_1185 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.field_1183 > 1) {
            var4 = (
                Js5GroupCodec.method_1155 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_1155>) &
                    typeof Js5GroupCodec.method_1155
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_1183) as ArrayBuffer;
            if (arg4.field_1184 === EncodeType.field_649) {
                throw new Error('1200 ');
            }
        } else if (arg4.field_1184 === EncodeType.field_649) {
            const var5 = Packet(undefined, (var3 as typeof var3 & { getData: () => ArrayBuffer | undefined }).getData());
            const var6 = var5.g1();
            let var7 = 0;
            let var8: Uint8Array | undefined;
            for (let var9 = 0; var9 < var6; var9++) {
                const var10 = var5.g4();
                const var11 = new ArrayBuffer(var10);
                var5.method_177(var11, 0, var10);
                const var12 = new PNG({
                    field_1164: var11,
                    field_1165: true
                });
                const var13 = var12.method_1145();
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
            method_4397 as ((
                arg0: {
                    messageType: 30;
                    field_1147: unknown;
                    field_587: unknown;
                    field_1189: number;
                    field_1148: boolean;
                    field_1191: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_4397>) &
                typeof method_4397
        )(
            {
                messageType: Js5WorkerMessageType.field_1174,
                field_1147: arg0,
                field_587: arg1,
                field_1189: var2,
                field_1148: arg3,
                field_1191: var14
            },
            var14
        );
    } else {
        method_4397({
            messageType: Js5WorkerMessageType.field_1174,
            field_1147: arg0,
            field_587: arg1,
            field_1148: arg3,
            field_1191: null
        });
    }
};

// 854 obf: bootstrap.biu.b
const method_4406 = (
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
        field_1183: arg2,
        field_1184: arg3,
        field_1185: arg4
    };
    if (!method_4409()) {
        field_4940 = true;
        method_4405(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_4946!.method_1127(arg0, arg1, field_4948, true, method_4405, var1, arg7, arg8)) {
            method_4405(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_4945!.method_1127(arg0, arg1, field_4948, arg5, method_4405, var1, arg6)) {
        method_4405(arg0, arg1, null, arg5, var1);
    }
};

// 854 obf: bootstrap.biu.H
const method_4407 = (arg0: {
    // 854 obf: bootstrap.response
    response: ArrayBuffer;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_4947.length; var4++) {
        const var5 = field_4947[var4];
        if (var5.request === arg0) {
            var1 = var5.field_1194;
            const var6: unknown = var5.field_1195;
            var2 = var5.field_1150;
            var3 = var5.field_1196;
            field_4947.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_4405(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 854 obf: bootstrap._ggp
                    field_1185: boolean;
                    // 854 obf: bootstrap._ggm
                    field_1183: number;
                    // 854 obf: bootstrap._ggn
                    field_1184: number;
                }
            );
        }
    }
};

// 854 obf: bootstrap.biu.d
const method_4408 = (): boolean => field_4941 !== undefined && field_4941.method_974() === field_4941.field_1117;

// 854 obf: bootstrap.biu.g
const method_4409 = (): boolean => field_4942 === field_4935;

// 854 obf: bootstrap.biu.k
const method_4410 = (): void => {
    const var1 = Date.now();
    if (field_4920 !== Math.floor(var1 / 1e3)) {
        field_4921 = field_4922;
        field_4922 = 0;
        field_4920 = Math.floor(var1 / 1e3);
        if (field_4923 < field_4920 - 10) {
            field_4924 = var1;
            field_4925 = 0;
            field_4926 = 0;
            field_4923 = field_4920;
        }
    }
    if (field_4941 !== undefined && field_4922 % 10 === 0) {
        const var2 = field_4941.method_1077();
        const var3 = field_4926 + field_4925;
        const var4 = Math.floor((var3 / (Date.now() - field_4924)) * 100);
        method_4397({
            messageType: Js5WorkerMessageType.field_1009,
            field_1192: var2,
            ticksPerSecond: field_4921,
            getGroupTime: field_4925,
            serviceTime: field_4926,
            activity: var4
        });
    }
    if (field_4939 && field_4941 !== undefined && field_4941.method_974() === field_4941.field_1118) {
        method_4413(field_4938 + 1);
    }
    if (method_4408()) {
        method_4412();
    } else if (field_4941 === undefined || field_4941.method_974() === field_4941.field_1118) {
        method_4411();
    }

    field_4922++;
    field_4926 += Date.now() - var1;
};

// 854 obf: bootstrap.biu.P
// 854 obf: bootstrap.biu
export class Js5WorkerThread {
    private constructor() {}

    // 854 obf: bootstrap.biu._gfy
    static method_1157(
        arg0: (
            arg0:
                | { messageType: number; field_1188: unknown }
                | { messageType: number; field_1188: null }
                | { messageType: number; field_1147: unknown; field_1189: number; field_1190: unknown }
                | { messageType: number; field_1147: unknown; field_1190: null }
                | {
                      messageType: number;
                      field_1147: unknown;
                      field_587: unknown;
                      field_1189: number;
                      field_1148: boolean;
                      field_1191: ArrayBuffer[];
                  }
                | { messageType: number; field_1147: unknown; field_587: unknown; field_1148: boolean; field_1191: null }
                | {
                      messageType: number;
                      field_1192: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_1193: number },
            arg1?: unknown[] | ArrayBuffer[]
        ) => void
    ): void {
        method_4397 = arg0;
    }

    // 854 obf: bootstrap.biu.onmessage
    static onmessage(arg0: {
        // 854 obf: bootstrap.data
        data: {
            messageType: number;
            field_1180: unknown;
            field_1176: unknown;
            field_1177: unknown;
            field_1181: unknown;
            field_1182: number;
            field_1147: unknown;
            field_1081: unknown;
            field_587: unknown;
            field_1183: number;
            field_1184: number;
            field_1185: boolean;
            field_1148: boolean;
            priority: unknown;
            field_1186: unknown;
            field_1187: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_1008) {
            method_4398(arg0.data.field_1180, arg0.data.field_1176, arg0.data.field_1177, arg0.data.field_1181, arg0.data.field_1182);
        } else if (var1 === Js5WorkerMessageType.field_1171) {
            if (arg0.data.field_1180 !== undefined) {
                field_4928 = arg0.data.field_1180;
                field_4941!.close();
            }
            if (arg0.data.field_1176 !== undefined) {
                field_4929 = arg0.data.field_1176;
                field_4946!.method_1154(field_4929);
            }
        } else if (var1 === Js5WorkerMessageType.field_1013) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_1015) {
            console.log(
                (
                    globalThis as typeof globalThis & {
                        // 854 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_1172) {
            method_4400();
        } else if (var1 === Js5WorkerMessageType.field_1173) {
            (method_4404 as ((arg0: unknown, arg1: unknown) => void) & typeof method_4404)(arg0.data.field_1147, arg0.data.field_1081);
        } else if (var1 === Js5WorkerMessageType.field_1174) {
            method_4406(
                arg0.data.field_1147,
                arg0.data.field_587,
                arg0.data.field_1183,
                arg0.data.field_1184,
                arg0.data.field_1185,
                arg0.data.field_1148,
                arg0.data.priority,
                arg0.data.field_1186,
                arg0.data.field_1187
            );
        } else if (var1 === Js5WorkerMessageType.field_1175) {
            method_4402();
        } else {
            throw new Error('1198 ' + var1);
        }
    }

    // 854 obf: bootstrap.biu._pu
    static service: () => void = method_4410;
}

// 854 obf: bootstrap.biu.h
const method_4411 = (): void => {
    if (field_4940 && field_4937 < Date.now() - field_4936) {
        field_4941 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_4928,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_4937 = Date.now();
        field_4940 = false;
        field_4942 = field_4932;
        field_4939 = true;
    } else if (field_4941 !== undefined) {
        field_4945!.method_1134();
        field_4941 = undefined;
        field_4942 = field_4932;
    }
};

// 854 obf: bootstrap.biu.K
const method_4412 = (): void => {
    if (field_4942 === field_4932) {
        (field_4941!.write as (arg0: typeof field_4930) => void)(field_4930);
        field_4941!.method_1076();
        field_4942 = field_4933;
    } else if (field_4942 === field_4933) {
        field_4944.setPos(0);
        const var1 = field_4941!.read(field_4944, 1);
        if (var1 === 1) {
            field_4944.setPos(0);
            const var2 = field_4944.g1();
            if (var2 == 0) {
                field_4942 = field_4934;
            }
        }
    } else if (field_4942 === field_4934) {
        const var3 = field_4931 * 4;
        const var4 = (field_4941!.method_1072 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_4944.setPos(0);
                field_4941!.read(field_4944, var3);
                field_4944.setPos(0);
                for (let var5 = 0; var5 < field_4931; var5++) {
                    const var6 = field_4944.g4();
                }
            }
            (field_4945!.method_1126 as (arg0: typeof field_4941, arg1: boolean) => void)(field_4941, false);
            field_4942 = field_4935;
            field_4940 = false;
            field_4939 = false;
            method_4413(0);
        }
    } else {
        const var7 = field_4945!.service();
        if (!var7) {
            field_4940 = true;
        }
    }
};

// 854 obf: bootstrap.biu.m
const method_4413 = (arg0: number): void => {
    field_4938 = arg0;
    method_4397({
        messageType: Js5WorkerMessageType.field_1170,
        field_1193: field_4938
    });
};

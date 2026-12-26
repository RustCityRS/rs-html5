import { Packet } from '../../bytepacking/Packet';
import { EncodeType } from '../../constants/EncodeType';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { verifyJs5Digest } from '../index/Whirlpool';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 858 obf: bootstrap.bue.E
let field_3495: number;
// 858 obf: bootstrap.bue.j
let field_3496 = 0;
let field_3497 = 0;
// 858 obf: bootstrap.bue.u
let field_3498 = 0;
// 858 obf: bootstrap.bue.N
let field_3499 = 0;
// 858 obf: bootstrap.bue.D
let field_3500 = 0;
// 858 obf: bootstrap.bue.s
let field_3501 = 0;
// 858 obf: bootstrap.bue.B
const field_3502 = true ? 5 : {};
// 858 obf: bootstrap.bue.S
let field_3503: unknown;
// 858 obf: bootstrap.bue.R
let field_3504: unknown;
// 858 obf: bootstrap.bue.x
let field_3505: unknown;
// 858 obf: bootstrap.bue.v
let field_3506: number;
// 858 obf: bootstrap.bue.I
const field_3507 = 0;
// 858 obf: bootstrap.bue.c
const field_3508 = 1;
// 858 obf: bootstrap.bue.K
const field_3509 = 2;
// 858 obf: bootstrap.bue.Y
const field_3510 = 3;
// 858 obf: bootstrap.bue.Z
const field_3511 = 5e3;
// 858 obf: bootstrap.bue.M
let field_3512 = 0;
// 858 obf: bootstrap.bue.G
let field_3513 = 0;
// 858 obf: bootstrap.bue.z
let field_3514 = false;
// 858 obf: bootstrap.bue.q
let field_3515 = true;
// 858 obf: bootstrap.bue.y
let field_3516: ClientSocket | undefined = undefined;
// 858 obf: bootstrap.bue.r
let field_3517 = field_3507;
// 858 obf: bootstrap.bue.T
const field_3518 = false;
// 858 obf: bootstrap.bue.V
const field_3519 = new Packet(1e3);
// 858 obf: bootstrap.bue.H
let field_3520: Js5NetQueue | undefined = undefined;
// 858 obf: bootstrap.bue.t
let field_3521:
    | {
          // 858 obf: bootstrap._ixj
          method_966: (arg0: unknown) => void;

          // 858 obf: bootstrap._ot
          requestGroup: (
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
                            // 858 obf: bootstrap._gfi
                            useHttp: boolean;
                            // 858 mapped synthetic member
                            expectedDigest: unknown;
                            // 858 obf: bootstrap._gfg
                            fileCount: number;
                            // 858 obf: bootstrap._gfh
                            encodeType: number;
                        }
                    ) => unknown),
              arg5?: { fileCount: number; encodeType: number; useHttp: boolean },
              arg6?: unknown,
              arg7?: unknown
          ) => boolean | undefined;
      }
    | undefined = undefined;
// 858 obf: bootstrap.bue.C
const field_3522: { request: unknown; field_1043: unknown; field_1044: unknown; _or: unknown; field_1045: unknown }[] = [];
// 858 obf: bootstrap.bue.O
const field_3523 = 2;
// 858 obf: bootstrap.bue.m
const field_3524 = 0;
// 858 obf: bootstrap.bue.g
let method_3364: (
    arg0:
        | { messageType: number; masterIndexBuffer: unknown }
        | { messageType: number; masterIndexBuffer: null }
        | { messageType: number; archiveId: unknown; checksum: number; archiveIndexBuffer: unknown }
        | { messageType: number; archiveId: unknown; archiveIndexBuffer: null }
        | {
              messageType: number;
              archiveId: unknown;
              groupId: unknown;
              checksum: number;
              isUrgent: boolean;
              groupBuffers: ArrayBuffer[];
          }
        | { messageType: number; archiveId: unknown; groupId: unknown; isUrgent: boolean; groupBuffers: null }
        | {
              messageType: number;
              socketStats: unknown;
              ticksPerSecond: number;
              getGroupTime: number;
              serviceTime: number;
              activity: number;
          }
        | { messageType: number; connectionFailures: number },
    arg1?: unknown[] | ArrayBuffer[]
) => unknown;

// 858 obf: bootstrap.bue.W
const method_3365 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_3503 = arg0;
    field_3504 = arg1;
    field_3505 = arg3;
    field_3506 = arg4;
    field_3520 = new Js5NetQueue();
    if (field_3504 !== undefined) {
        field_3521 = (Js5HTTPQueue as ((arg0: { httpBaseUrl: {} | null; modeGame: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            httpBaseUrl: field_3504,
            modeGame: arg2
        });
    }
    field_3499 = Date.now();
    field_3495 = field_3498 = Math.floor(field_3499 / 1e3);
    (setInterval as ((arg0: typeof method_3377, arg1: typeof field_3502) => number) & typeof setInterval)(method_3377, field_3502);
};

// 858 obf: bootstrap.bue.U
const method_3366 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 858 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_3364(
            {
                messageType: Js5WorkerMessageType.field_848,
                masterIndexBuffer: var1
            },
            [var1]
        );
    } else {
        method_3364({
            messageType: Js5WorkerMessageType.field_848,
            masterIndexBuffer: null
        });
    }
};

// 858 obf: bootstrap.bue.L
const method_3367 = (): void => {
    if (!method_3376()) {
        field_3515 = true;
        method_3366(255, 255, null);
    } else if (!(field_3520!.requestGroup as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_3366) => boolean)(255, 255, field_3524, true, method_3366)) {
        method_3366(255, 255, null);
    }
};

// 858 obf: bootstrap.bue.o
const method_3368 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 858 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_3364(
            {
                messageType: Js5WorkerMessageType.field_850,
                masterIndexBuffer: var1
            },
            [var1]
        );
    } else {
        method_3364({
            messageType: Js5WorkerMessageType.field_850,
            masterIndexBuffer: null
        });
    }
};

// 858 obf: bootstrap.bue.Q
const method_3369 = (): void => {
    if (!field_3521!.requestGroup(255, 255, field_3524, true, method_3368)) {
        method_3368(255, 255, null);
    }
};

// 858 obf: bootstrap.bue.X
const method_3370 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_3364(
            {
                messageType: Js5WorkerMessageType.field_849,
                archiveId: arg1,
                checksum: var1,
                archiveIndexBuffer: var3
            },
            [var3]
        );
    } else {
        method_3364({
            messageType: Js5WorkerMessageType.field_849,
            archiveId: arg1,
            archiveIndexBuffer: null
        });
    }
};

// 858 obf: bootstrap.bue.i
const method_3371 = (archiveId: unknown, expectedDigest: unknown) => {
    if (!method_3376()) {
        field_3515 = true;
    } else if (
        (
            field_3520!.requestGroup as (
                arg0: number,
                arg1: typeof archiveId,
                arg2: number,
                arg3: boolean,
                arg4: (archive: number, group: unknown, packet: Packet) => void
            ) => boolean
        )(255, archiveId, field_3524, true, (archive: number, group: unknown, packet: Packet) => {
            const valid =
                packet !== null &&
                (verifyJs5Digest as ((arg0: Uint8Array<ArrayBufferLike>, arg1: typeof expectedDigest) => boolean) & typeof verifyJs5Digest)(
                    packet.getArray(),
                    expectedDigest
                );
            method_3370(archive, group, valid ? packet : null);
        })
    ) {
        return;
    }
    method_3370(255, archiveId, null);
};

// 858 obf: bootstrap.bue.A
const method_3372 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 858 obf: bootstrap._gfi
        useHttp: boolean;
        // 858 mapped synthetic member
        expectedDigest: unknown;
        // 858 obf: bootstrap._gfg
        fileCount: number;
        // 858 obf: bootstrap._gfh
        encodeType: number;
    }
) => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('1063 ');
        }
        const var1 = arg4.useHttp === true ? arg2.getSize() : arg2.getSize() - 2;
        if (!verifyJs5Digest(arg2.getArray().subarray(0, var1), arg4.expectedDigest as Uint8Array<ArrayBufferLike> | undefined)) {
            return method_3372(arg0, arg1, null, arg3, arg4);
        }
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.fileCount > 1) {
            var4 = (
                Js5GroupCodec.method_700 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_700>) &
                    typeof Js5GroupCodec.method_700
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.fileCount) as ArrayBuffer;
            if (arg4.encodeType === EncodeType.PNG_MIPPED) {
                throw new Error('1064 ');
            }
        } else if (arg4.encodeType === EncodeType.PNG_MIPPED) {
            const var5 = new Packet(undefined, (var3 as typeof var3 & { getData: () => ArrayBuffer | undefined }).getData());
            const var6 = var5.g1();
            let var7 = 0;
            let var8: Uint8Array | undefined;
            for (let var9 = 0; var9 < var6; var9++) {
                const var10 = var5.g4();
                const var11 = new ArrayBuffer(var10);
                var5.gArrayBuffer(var11, 0, var10);
                const var12 = PNG({
                    field_1041: var11,
                    field_1042: true
                });
                const var13 = var12.getPixels();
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
            method_3364 as ((
                arg0: {
                    messageType: 30;
                    archiveId: unknown;
                    groupId: unknown;
                    checksum: number;
                    isUrgent: boolean;
                    groupBuffers: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_3364>) &
                typeof method_3364
        )(
            {
                messageType: Js5WorkerMessageType.GROUP_FETCH,
                archiveId: arg0,
                groupId: arg1,
                checksum: var2,
                isUrgent: arg3,
                groupBuffers: var14
            },
            var14
        );
    } else {
        method_3364({
            messageType: Js5WorkerMessageType.GROUP_FETCH,
            archiveId: arg0,
            groupId: arg1,
            isUrgent: arg3,
            groupBuffers: null
        });
    }
};

// 858 obf: bootstrap.bue.a
const method_3373 = (
    arg0: unknown,
    arg1: unknown,
    arg2: number,
    arg3: number,
    arg4: boolean,
    arg5: boolean,
    arg6: unknown,
    arg7: unknown,
    arg8: unknown,
    expectedDigest?: unknown
): void => {
    const var1 = {
        fileCount: arg2,
        encodeType: arg3,
        useHttp: arg4,
        expectedDigest
    };
    if (!method_3376()) {
        field_3515 = true;
        method_3372(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_3521!.requestGroup(arg0, arg1, field_3523, true, method_3372, var1, arg7, arg8)) {
            method_3372(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_3520!.requestGroup(arg0, arg1, field_3523, arg5, method_3372, var1, arg6)) {
        method_3372(arg0, arg1, null, arg5, var1);
    }
};

// 858 obf: bootstrap.bue.F
const method_3374 = (arg0: {
    // 858 obf: bootstrap.response
    response: ArrayBuffer;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_3522.length; var4++) {
        const var5 = field_3522[var4];
        if (var5.request === arg0) {
            var1 = var5.field_1043;
            const var6: unknown = var5.field_1044;
            var2 = var5._or;
            var3 = var5.field_1045;
            field_3522.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_3372(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 858 obf: bootstrap._gfi
                    useHttp: boolean;
                    // 858 mapped synthetic member
                    expectedDigest: unknown;
                    // 858 obf: bootstrap._gfg
                    fileCount: number;
                    // 858 obf: bootstrap._gfh
                    encodeType: number;
                }
            );
        }
    }
};

// 858 obf: bootstrap.bue.b
const method_3375 = (): boolean => field_3516 !== undefined && field_3516.getStatus() === field_3516.field_1031;

// 858 obf: bootstrap.bue.d
const method_3376 = (): boolean => field_3517 === field_3510;

// 858 obf: bootstrap.bue.n
const method_3377 = (): void => {
    const var1 = Date.now();
    if (field_3495 !== Math.floor(var1 / 1e3)) {
        field_3496 = field_3497;
        field_3497 = 0;
        field_3495 = Math.floor(var1 / 1e3);
        if (field_3498 < field_3495 - 10) {
            field_3499 = var1;
            field_3500 = 0;
            field_3501 = 0;
            field_3498 = field_3495;
        }
    }
    if (field_3516 !== undefined && field_3497 % 10 === 0) {
        const var2 = field_3516.method_1025();
        const var3 = field_3501 + field_3500;
        const var4 = Math.floor((var3 / (Date.now() - field_3499)) * 100);
        method_3364({
            messageType: Js5WorkerMessageType.field_604,
            socketStats: var2,
            ticksPerSecond: field_3496,
            getGroupTime: field_3500,
            serviceTime: field_3501,
            activity: var4
        });
    }
    if (field_3514 && field_3516 !== undefined && field_3516.getStatus() === field_3516.field_1032) {
        method_3380(field_3513 + 1);
    }
    if (method_3375()) {
        method_3379();
    } else if (field_3516 === undefined || field_3516.getStatus() === field_3516.field_1032) {
        method_3378();
    }

    field_3497++;
    field_3501 += Date.now() - var1;
};

// 858 obf: bootstrap.bue.P
// 858 obf: bootstrap.bue
export class Js5WorkerThread {
    private constructor() {}

    // 858 obf: bootstrap.bue._ger
    static method_1026(
        arg0: (
            arg0:
                | { messageType: number; masterIndexBuffer: unknown }
                | { messageType: number; masterIndexBuffer: null }
                | { messageType: number; archiveId: unknown; checksum: number; archiveIndexBuffer: unknown }
                | { messageType: number; archiveId: unknown; archiveIndexBuffer: null }
                | {
                      messageType: number;
                      archiveId: unknown;
                      groupId: unknown;
                      checksum: number;
                      isUrgent: boolean;
                      groupBuffers: ArrayBuffer[];
                  }
                | { messageType: number; archiveId: unknown; groupId: unknown; isUrgent: boolean; groupBuffers: null }
                | {
                      messageType: number;
                      socketStats: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; connectionFailures: number },
            arg1?: unknown[] | ArrayBuffer[]
        ) => unknown
    ): void {
        method_3364 = arg0;
    }

    // 858 obf: bootstrap.bue.onmessage
    static onmessage(arg0: {
        // 858 obf: bootstrap.data
        data: {
            messageType: number;
            socketUrl: unknown;
            httpBaseUrl: unknown;
            modeGame: unknown;
            handshake: unknown;
            archiveCount: number;
            archiveId: unknown;
            expectedDigest: unknown;
            groupId: unknown;
            fileCount: number;
            encodeType: number;
            useHttp: boolean;
            isUrgent: boolean;
            priority: unknown;
            groupCrc: unknown;
            groupVersion: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_603) {
            method_3365(arg0.data.socketUrl, arg0.data.httpBaseUrl, arg0.data.modeGame, arg0.data.handshake, arg0.data.archiveCount);
        } else if (var1 === Js5WorkerMessageType.field_847) {
            if (arg0.data.socketUrl !== undefined) {
                field_3503 = arg0.data.socketUrl;
                field_3516!.close();
            }
            if (arg0.data.httpBaseUrl !== undefined) {
                field_3504 = arg0.data.httpBaseUrl;
                field_3521!.method_966(field_3504);
            }
        } else if (var1 === Js5WorkerMessageType.COLLECT_GARBAGE) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.LOG_CONSTRUCTION_COUNTS) {
            console.log(
                (
                    globalThis as typeof globalThis & {
                        // 858 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_848) {
            method_3367();
        } else if (var1 === Js5WorkerMessageType.field_849) {
            method_3371(arg0.data.archiveId, arg0.data.expectedDigest);
        } else if (var1 === Js5WorkerMessageType.GROUP_FETCH) {
            method_3373(
                arg0.data.archiveId,
                arg0.data.groupId,
                arg0.data.fileCount,
                arg0.data.encodeType,
                arg0.data.useHttp,
                arg0.data.isUrgent,
                arg0.data.priority,
                arg0.data.groupCrc,
                arg0.data.groupVersion,
                arg0.data.expectedDigest
            );
        } else if (var1 === Js5WorkerMessageType.field_850) {
            method_3369();
        } else {
            throw new Error('1062 ' + var1);
        }
    }

    // 858 obf: bootstrap.bue._pk
    static service: () => void = method_3377;
}

// 858 obf: bootstrap.bue.e
const method_3378 = (): void => {
    if (field_3515 && field_3512 < Date.now() - field_3511) {
        field_3516 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_3503,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_3512 = Date.now();
        field_3515 = false;
        field_3517 = field_3507;
        field_3514 = true;
    } else if (field_3516 !== undefined) {
        field_3520!.method_1021();
        field_3516 = undefined;
        field_3517 = field_3507;
    }
};

// 858 obf: bootstrap.bue.J
const method_3379 = (): void => {
    if (field_3517 === field_3507) {
        (field_3516!.write as (arg0: typeof field_3505) => void)(field_3505);
        field_3516!.method_1016();
        field_3517 = field_3508;
    } else if (field_3517 === field_3508) {
        field_3519.setPos(0);
        const var1 = field_3516!.read(field_3519, 1);
        if (var1 === 1) {
            field_3519.setPos(0);
            const var2 = field_3519.g1();
            if (var2 == 0) {
                field_3517 = field_3509;
            }
        }
    } else if (field_3517 === field_3509) {
        const var3 = field_3506 * 4;
        const var4 = (field_3516!.method_1017 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_3519.setPos(0);
                field_3516!.read(field_3519, var3);
                field_3519.setPos(0);
                for (let var5 = 0; var5 < field_3506; var5++) {
                    const var6 = field_3519.g4();
                }
            }
            (field_3520!.method_1018 as (arg0: typeof field_3516, arg1: boolean) => void)(field_3516, false);
            field_3517 = field_3510;
            field_3515 = false;
            field_3514 = false;
            method_3380(0);
        }
    } else {
        const var7 = field_3520!.service();
        if (!var7) {
            field_3515 = true;
        }
    }
};

// 858 obf: bootstrap.bue.h
const method_3380 = (arg0: number): void => {
    field_3513 = arg0;
    method_3364({
        messageType: Js5WorkerMessageType.field_846,
        connectionFailures: field_3513
    });
};

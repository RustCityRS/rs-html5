import { verifyJs5Digest } from '../../../../../jagex7/js5/index/Whirlpool';
import { console } from '../../../statement27';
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

// 858 obf: h.het.D
let field_8315: number;
// 858 obf: h.het.k
let field_8316 = 0;
let field_8317 = 0;
// 858 obf: h.het.t
let field_8318 = 0;
// 858 obf: h.het.p
let field_8319 = 0;
// 858 obf: h.het.C
let field_8320 = 0;
// 858 obf: h.het.r
let field_8321 = 0;
// 858 obf: h.het.z
const field_8322 = true ? 5 : {};
// 858 obf: h.het.A
let field_8323: unknown;
// 858 obf: h.het.y
let field_8324: unknown;
// 858 obf: h.het.W
let field_8325: unknown;
// 858 obf: h.het.T
let field_8326: number;
// 858 obf: h.het.G
const field_8327 = 0;
// 858 obf: h.het.d
const field_8328 = 1;
// 858 obf: h.het.I
const field_8329 = 2;
// 858 obf: h.het.U
const field_8330 = 3;
// 858 obf: h.het.V
const field_8331 = 5e3;
// 858 obf: h.het.K
let field_8332 = 0;
// 858 obf: h.het.h
let field_8333 = 0;
// 858 obf: h.het.v
let field_8334 = false;
// 858 obf: h.het.o
let field_8335 = true;
// 858 obf: h.het.u
let field_8336: ClientSocket | undefined = undefined;
// 858 obf: h.het.q
let field_8337 = field_8327;
// 858 obf: h.het.O
const field_8338 = false;
// 858 obf: h.het.Q
const field_8339 = new Packet(1e3);
// 858 obf: h.het.F
let field_8340: Js5NetQueue | undefined = undefined;
// 858 obf: h.het.s
let field_8341:
    | {
          // 858 obf: h._opz
          method_6145: (arg0: unknown) => void;

          // 858 obf: h._pn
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
                            // 858 obf: h._kul
                            useHttp: boolean;
                            // 858 mapped synthetic member
                            expectedDigest: unknown;
                            // 858 obf: h._kuj
                            fileCount: number;
                            // 858 obf: h._kuk
                            encodeType: number;
                        }
                    ) => unknown),
              arg5?: { fileCount: number; encodeType: number; useHttp: boolean },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 858 obf: h.het.B
const field_8342: { request: unknown; field_8149: unknown; field_8150: unknown; field_8127: unknown; field_8151: unknown }[] = [];
// 858 obf: h.het.L
const field_8343 = 2;
// 858 obf: h.het.m
const field_8344 = 0;
// 858 obf: h.het.g
let method_6251: (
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

// 858 obf: h.het.R
const method_6252 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_8323 = arg0;
    field_8324 = arg1;
    field_8325 = arg3;
    field_8326 = arg4;
    field_8340 = new Js5NetQueue();
    if (field_8324 !== undefined) {
        field_8341 = (Js5HTTPQueue as ((arg0: { httpBaseUrl: {} | null; modeGame: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            httpBaseUrl: field_8324,
            modeGame: arg2
        });
    }
    field_8319 = Date.now();
    field_8315 = field_8318 = Math.floor(field_8319 / 1e3);
    (setInterval as ((arg0: typeof method_6264, arg1: typeof field_8322) => number) & typeof setInterval)(method_6264, field_8322);
};

// 858 obf: h.het.P
const method_6253 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 858 obf: h.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_6251(
            {
                messageType: Js5WorkerMessageType.field_8146,
                masterIndexBuffer: var1
            },
            [var1]
        );
    } else {
        method_6251({
            messageType: Js5WorkerMessageType.field_8146,
            masterIndexBuffer: null
        });
    }
};

// 858 obf: h.het.J
const method_6254 = (): void => {
    if (!method_6263()) {
        field_8335 = true;
        method_6253(255, 255, null);
    } else if (!(field_8340!.requestGroup as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_6253) => boolean)(255, 255, field_8344, true, method_6253)) {
        method_6253(255, 255, null);
    }
};

// 858 obf: h.het.n
const method_6255 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 858 obf: h.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_6251(
            {
                messageType: Js5WorkerMessageType.field_8148,
                masterIndexBuffer: var1
            },
            [var1]
        );
    } else {
        method_6251({
            messageType: Js5WorkerMessageType.field_8148,
            masterIndexBuffer: null
        });
    }
};

// 858 obf: h.het.N
const method_6256 = (): void => {
    if (!field_8341!.requestGroup(255, 255, field_8344, true, method_6255)) {
        method_6255(255, 255, null);
    }
};

// 858 obf: h.het.S
const method_6257 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_6251(
            {
                messageType: Js5WorkerMessageType.field_8147,
                archiveId: arg1,
                checksum: var1,
                archiveIndexBuffer: var3
            },
            [var3]
        );
    } else {
        method_6251({
            messageType: Js5WorkerMessageType.field_8147,
            archiveId: arg1,
            archiveIndexBuffer: null
        });
    }
};

// 858 obf: h.het.j
const method_6258 = (archiveId: unknown, expectedDigest: unknown) => {
    if (!method_6263()) {
        field_8335 = true;
    } else if (
        (
            field_8340!.requestGroup as (
                arg0: number,
                arg1: typeof archiveId,
                arg2: number,
                arg3: boolean,
                arg4: (archive: number, group: unknown, packet: Packet) => void
            ) => boolean
        )(255, archiveId, field_8344, true, (archive: number, group: unknown, packet: Packet) => {
            const valid =
                packet !== null &&
                (verifyJs5Digest as ((arg0: Uint8Array<ArrayBufferLike>, arg1: typeof expectedDigest) => boolean) & typeof verifyJs5Digest)(
                    packet.getArray(),
                    expectedDigest
                );
            method_6257(archive, group, valid ? packet : null);
        })
    ) {
        return;
    }
    method_6257(255, archiveId, null);
};

// 858 obf: h.het.x
const method_6259 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 858 obf: h._kul
        useHttp: boolean;
        // 858 mapped synthetic member
        expectedDigest: unknown;
        // 858 obf: h._kuj
        fileCount: number;
        // 858 obf: h._kuk
        encodeType: number;
    }
) => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('3306 ');
        }
        const var1 = arg4.useHttp === true ? arg2.getSize() : arg2.getSize() - 2;
        if (!verifyJs5Digest(arg2.getArray().subarray(0, var1), arg4.expectedDigest as Uint8Array<ArrayBufferLike> | undefined)) {
            return method_6259(arg0, arg1, null, arg3, arg4);
        }
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.fileCount > 1) {
            var4 = (
                Js5GroupCodec.method_6124 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_6124>) &
                    typeof Js5GroupCodec.method_6124
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.fileCount) as ArrayBuffer;
            if (arg4.encodeType === EncodeType.PNG_MIPPED) {
                throw new Error('3307 ');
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
                const var12 = new PNG({
                    field_8138: var11,
                    field_8139: true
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
            method_6251 as ((
                arg0: {
                    messageType: 30;
                    archiveId: unknown;
                    groupId: unknown;
                    checksum: number;
                    isUrgent: boolean;
                    groupBuffers: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_6251>) &
                typeof method_6251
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
        method_6251({
            messageType: Js5WorkerMessageType.GROUP_FETCH,
            archiveId: arg0,
            groupId: arg1,
            isUrgent: arg3,
            groupBuffers: null
        });
    }
};

// 858 obf: h.het.b
const method_6260 = (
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
    if (!method_6263()) {
        field_8335 = true;
        method_6259(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_8341!.requestGroup(arg0, arg1, field_8343, true, method_6259, var1, arg7, arg8)) {
            method_6259(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_8340!.requestGroup(arg0, arg1, field_8343, arg5, method_6259, var1, arg6)) {
        method_6259(arg0, arg1, null, arg5, var1);
    }
};

// 858 obf: h.het.E
const method_6261 = (arg0: {
    // 858 obf: h.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_8342.length; var4++) {
        const var5 = field_8342[var4];
        if (var5.request === arg0) {
            var1 = var5.field_8149;
            const var6: unknown = var5.field_8150;
            var2 = var5.field_8127;
            var3 = var5.field_8151;
            field_8342.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_6259(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 858 obf: h._kul
                    useHttp: boolean;
                    // 858 mapped synthetic member
                    expectedDigest: unknown;
                    // 858 obf: h._kuj
                    fileCount: number;
                    // 858 obf: h._kuk
                    encodeType: number;
                }
            );
        }
    }
};

// 858 obf: h.het.c
const method_6262 = (): boolean => field_8336 !== undefined && field_8336.getStatus() === field_8336.field_8134;

// 858 obf: h.het.e
const method_6263 = (): boolean => field_8337 === field_8330;

// 858 obf: h.het.a
const method_6264 = (): void => {
    const var1 = Date.now();
    if (field_8315 !== Math.floor(var1 / 1e3)) {
        field_8316 = field_8317;
        field_8317 = 0;
        field_8315 = Math.floor(var1 / 1e3);
        if (field_8318 < field_8315 - 10) {
            field_8319 = var1;
            field_8320 = 0;
            field_8321 = 0;
            field_8318 = field_8315;
        }
    }
    if (field_8336 !== undefined && field_8317 % 10 === 0) {
        const var2 = field_8336.method_6142();
        const var3 = field_8321 + field_8320;
        const var4 = Math.floor((var3 / (Date.now() - field_8319)) * 100);
        method_6251({
            messageType: Js5WorkerMessageType.field_8143,
            socketStats: var2,
            ticksPerSecond: field_8316,
            getGroupTime: field_8320,
            serviceTime: field_8321,
            activity: var4
        });
    }
    if (field_8334 && field_8336 !== undefined && field_8336.getStatus() === field_8336.field_8135) {
        method_6267(field_8333 + 1);
    }
    if (method_6262()) {
        method_6266();
    } else if (field_8336 === undefined || field_8336.getStatus() === field_8336.field_8135) {
        method_6265();
    }

    field_8317++;
    field_8321 += Date.now() - var1;
};

// 858 obf: h.het.M
// 858 obf: h.het
export class Js5WorkerThread {
    private constructor() {}

    // 858 obf: h.het._ktu
    static method_6153(arg0: unknown): void {
        method_6251 = arg0 as (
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
    }

    // 858 obf: h.het.onmessage
    static onmessage(arg0: {
        // 858 obf: h.data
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
        if (var1 === Js5WorkerMessageType.field_8142) {
            method_6252(arg0.data.socketUrl, arg0.data.httpBaseUrl, arg0.data.modeGame, arg0.data.handshake, arg0.data.archiveCount);
        } else if (var1 === Js5WorkerMessageType.field_8145) {
            if (arg0.data.socketUrl !== undefined) {
                field_8323 = arg0.data.socketUrl;
                field_8336!.close();
            }
            if (arg0.data.httpBaseUrl !== undefined) {
                field_8324 = arg0.data.httpBaseUrl;
                field_8341!.method_6145(field_8324);
            }
        } else if (var1 === Js5WorkerMessageType.COLLECT_GARBAGE) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.LOG_CONSTRUCTION_COUNTS) {
            (console as typeof console & { log: (arg0: string) => void }).log(
                (
                    globalThis as typeof globalThis & {
                        // 858 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_8146) {
            method_6254();
        } else if (var1 === Js5WorkerMessageType.field_8147) {
            method_6258(arg0.data.archiveId, arg0.data.expectedDigest);
        } else if (var1 === Js5WorkerMessageType.GROUP_FETCH) {
            method_6260(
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
        } else if (var1 === Js5WorkerMessageType.field_8148) {
            method_6256();
        } else {
            throw new Error('3305 ' + var1);
        }
    }

    // 858 obf: h.het._qf
    static readonly service: () => void = method_6264;
}

// 858 obf: h.het.f
const method_6265 = (): void => {
    if (field_8335 && field_8332 < Date.now() - field_8331) {
        field_8336 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_8323,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_8332 = Date.now();
        field_8335 = false;
        field_8337 = field_8327;
        field_8334 = true;
    } else if (field_8336 !== undefined) {
        field_8340!.method_6152();
        field_8336 = undefined;
        field_8337 = field_8327;
    }
};

// 858 obf: h.het.H
const method_6266 = (): void => {
    if (field_8337 === field_8327) {
        (field_8336!.write as (arg0: typeof field_8325) => void)(field_8325);
        field_8336!.method_6141();
        field_8337 = field_8328;
    } else if (field_8337 === field_8328) {
        field_8339.setPos(0);
        const var1 = field_8336!.read(field_8339, 1);
        if (var1 === 1) {
            field_8339.setPos(0);
            const var2 = field_8339.g1();
            if (var2 == 0) {
                field_8337 = field_8329;
            }
        }
    } else if (field_8337 === field_8329) {
        const var3 = field_8326 * 4;
        const var4 = (field_8336!.method_6137 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_8339.setPos(0);
                field_8336!.read(field_8339, var3);
                field_8339.setPos(0);
                for (let var5 = 0; var5 < field_8326; var5++) {
                    const var6 = field_8339.g4();
                }
            }
            (field_8340!.method_6149 as (arg0: typeof field_8336, arg1: boolean) => void)(field_8336, false);
            field_8337 = field_8330;
            field_8335 = false;
            field_8334 = false;
            method_6267(0);
        }
    } else {
        const var7 = field_8340!.service();
        if (!var7) {
            field_8335 = true;
        }
    }
};

// 858 obf: h.het.i
const method_6267 = (arg0: number): void => {
    field_8333 = arg0;
    method_6251({
        messageType: Js5WorkerMessageType.field_8144,
        connectionFailures: field_8333
    });
};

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

// 855 obf: bootstrap.fi.F
let field_5366: number;
// 855 obf: bootstrap.fi.y
let field_5367 = 0;
let field_5368 = 0;
// 855 obf: bootstrap.fi.u
let field_5369 = 0;
// 855 obf: bootstrap.fi.P
let field_5370 = 0;
// 855 obf: bootstrap.fi.D
let field_5371 = 0;
// 855 obf: bootstrap.fi.s
let field_5372 = 0;
// 855 obf: bootstrap.fi.A
const field_5373 = true ? 5 : {};
// 855 obf: bootstrap.fi.E
let field_5374: unknown;
// 855 obf: bootstrap.fi.C
let field_5375: unknown;
// 855 obf: bootstrap.fi.Z
let field_5376: unknown;
// 855 obf: bootstrap.fi.Y
let field_5377: number;
// 855 obf: bootstrap.fi.I
const field_5378 = 0;
// 855 obf: bootstrap.fi.c
const field_5379 = 1;
// 855 obf: bootstrap.fi.K
const field_5380 = 2;
// 855 obf: bootstrap.fi.W
const field_5381 = 3;
// 855 obf: bootstrap.fi.X
const field_5382 = 5e3;
// 855 obf: bootstrap.fi.M
let field_5383 = 0;
// 855 obf: bootstrap.fi.j
let field_5384 = 0;
// 855 obf: bootstrap.fi.x
let field_5385 = false;
// 855 obf: bootstrap.fi.q
let field_5386 = true;
// 855 obf: bootstrap.fi.v
let field_5387: ClientSocket | undefined = undefined;
// 855 obf: bootstrap.fi.r
let field_5388 = field_5378;
// 855 obf: bootstrap.fi.R
const field_5389 = false;
// 855 obf: bootstrap.fi.T
const field_5390 = Packet(1e3);
// 855 obf: bootstrap.fi.H
let field_5391: Js5NetQueue | undefined = undefined;
// 855 obf: bootstrap.fi.t
let field_5392:
    | {
          // 855 obf: bootstrap._ixn
          method_1530: (arg0: unknown) => void;

          // 855 obf: bootstrap._ox
          method_1531: (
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
                            // 855 obf: bootstrap._ggj
                            field_1797: boolean;
                            // 855 obf: bootstrap._ggg
                            field_1795: number;
                            // 855 obf: bootstrap._ggi
                            field_1796: number;
                        }
                    ) => void),
              arg5?: {
                  // 855 obf: bootstrap._ggj
                  field_1797: boolean;
                  // 855 obf: bootstrap._ggg
                  field_1795: number;
                  // 855 obf: bootstrap._ggi
                  field_1796: number;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => boolean | undefined;
      }
    | undefined = undefined;
// 855 obf: bootstrap.fi.B
const field_5393: { request: unknown; field_1806: unknown; field_1807: unknown; field_1725: unknown; field_1808: unknown }[] = [];
// 855 obf: bootstrap.fi.N
const field_5394 = 2;
// 855 obf: bootstrap.fi.n
const field_5395 = 0;
// 855 obf: bootstrap.fi.g
let method_4572: (
    arg0:
        | { messageType: number; field_1800: unknown }
        | { messageType: number; field_1800: null }
        | { messageType: number; _or: unknown; field_1801: number; field_1802: unknown }
        | { messageType: number; _or: unknown; field_1802: null }
        | { messageType: number; _or: unknown; field_330: unknown; field_1801: number; field_1724: boolean; field_1803: ArrayBuffer[] }
        | { messageType: number; _or: unknown; field_330: unknown; field_1724: boolean; field_1803: null }
        | { messageType: number; field_1804: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_1805: number },
    arg1?: unknown[] | ArrayBuffer[]
) => void;

// 855 obf: bootstrap.fi.U
const method_4573 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_5374 = arg0;
    field_5375 = arg1;
    field_5376 = arg3;
    field_5377 = arg4;
    field_5391 = new Js5NetQueue();
    if (field_5375 !== undefined) {
        field_5392 = (Js5HTTPQueue as ((arg0: { field_1721: {} | null; field_1722: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_1721: field_5375,
            field_1722: arg2
        });
    }
    field_5370 = Date.now();
    field_5366 = field_5369 = Math.floor(field_5370 / 1e3);
    (setInterval as ((arg0: typeof method_4585, arg1: typeof field_5373) => number) & typeof setInterval)(method_4585, field_5373);
};

// 855 obf: bootstrap.fi.S
const method_4574 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 855 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4572(
            {
                messageType: Js5WorkerMessageType.field_1787,
                field_1800: var1
            },
            [var1]
        );
    } else {
        method_4572({
            messageType: Js5WorkerMessageType.field_1787,
            field_1800: null
        });
    }
};

// 855 obf: bootstrap.fi.L
const method_4575 = (): void => {
    if (!method_4584()) {
        field_5386 = true;
        method_4574(255, 255, null);
    } else if (!(field_5391!.method_1531 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_4574) => boolean)(255, 255, field_5395, true, method_4574)) {
        method_4574(255, 255, null);
    }
};

// 855 obf: bootstrap.fi.o
const method_4576 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 855 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4572(
            {
                messageType: Js5WorkerMessageType.field_1790,
                field_1800: var1
            },
            [var1]
        );
    } else {
        method_4572({
            messageType: Js5WorkerMessageType.field_1790,
            field_1800: null
        });
    }
};

// 855 obf: bootstrap.fi.Q
const method_4577 = (): void => {
    if (!field_5392!.method_1531(255, 255, field_5395, true, method_4576)) {
        method_4576(255, 255, null);
    }
};

// 855 obf: bootstrap.fi.V
const method_4578 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_4572(
            {
                messageType: Js5WorkerMessageType.field_1788,
                _or: arg1,
                field_1801: var1,
                field_1802: var3
            },
            [var3]
        );
    } else {
        method_4572({
            messageType: Js5WorkerMessageType.field_1788,
            _or: arg1,
            field_1802: null
        });
    }
};

// 855 obf: bootstrap.fi.i
const method_4579 = (arg0: unknown): void => {
    if (!method_4584()) {
        field_5386 = true;
        method_4578(255, arg0, null);
    } else if (!(field_5391!.method_1531 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_4578) => boolean)(255, arg0, field_5395, true, method_4578)) {
        method_4578(255, arg0, null);
    }
};

// 855 obf: bootstrap.fi.z
const method_4580 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 855 obf: bootstrap._ggj
        field_1797: boolean;
        // 855 obf: bootstrap._ggg
        field_1795: number;
        // 855 obf: bootstrap._ggi
        field_1796: number;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('990 ');
        }
        const var1 = arg4.field_1797 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: ArrayBuffer | undefined;
        if (arg4.field_1795 > 1) {
            var4 = (
                Js5GroupCodec.method_1547 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_1547>) &
                    typeof Js5GroupCodec.method_1547
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_1795) as ArrayBuffer;
            if (arg4.field_1796 === EncodeType.field_327) {
                throw new Error('991 ');
            }
        } else if (arg4.field_1796 === EncodeType.field_327) {
            const var5 = Packet(undefined, (var3 as typeof var3 & { getData: () => ArrayBuffer | undefined }).getData());
            const var6 = var5.g1();
            let var7 = 0;
            let var8: Uint8Array | undefined;
            for (let var9 = 0; var9 < var6; var9++) {
                const var10 = var5.g4();
                const var11 = new ArrayBuffer(var10);
                var5.method_664(var11, 0, var10);
                const var12 = new PNG({
                    field_1731: var11,
                    field_1732: true
                });
                const var13 = var12.method_1546();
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
            method_4572 as ((
                arg0: {
                    messageType: 30;
                    _or: unknown;
                    field_330: unknown;
                    field_1801: number;
                    field_1724: boolean;
                    field_1803: (ArrayBuffer | undefined)[];
                },
                arg1: typeof var14
            ) => ReturnType<typeof method_4572>) &
                typeof method_4572
        )(
            {
                messageType: Js5WorkerMessageType.field_1789,
                _or: arg0,
                field_330: arg1,
                field_1801: var2,
                field_1724: arg3,
                field_1803: var14
            },
            var14
        );
    } else {
        method_4572({
            messageType: Js5WorkerMessageType.field_1789,
            _or: arg0,
            field_330: arg1,
            field_1724: arg3,
            field_1803: null
        });
    }
};

// 855 obf: bootstrap.fi.a
const method_4581 = (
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
        field_1795: arg2,
        field_1796: arg3,
        field_1797: arg4
    };
    if (!method_4584()) {
        field_5386 = true;
        method_4580(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_5392!.method_1531(arg0, arg1, field_5394, true, method_4580, var1, arg7, arg8)) {
            method_4580(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_5391!.method_1531(arg0, arg1, field_5394, arg5, method_4580, var1, arg6)) {
        method_4580(arg0, arg1, null, arg5, var1);
    }
};

// 855 obf: bootstrap.fi.G
const method_4582 = (arg0: {
    // 855 obf: bootstrap.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_5393.length; var4++) {
        const var5 = field_5393[var4];
        if (var5.request === arg0) {
            var1 = var5.field_1806;
            const var6: unknown = var5.field_1807;
            var2 = var5.field_1725;
            var3 = var5.field_1808;
            field_5393.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_4580(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 855 obf: bootstrap._ggj
                    field_1797: boolean;
                    // 855 obf: bootstrap._ggg
                    field_1795: number;
                    // 855 obf: bootstrap._ggi
                    field_1796: number;
                }
            );
        }
    }
};

// 855 obf: bootstrap.fi.b
const method_4583 = (): boolean => field_5387 !== undefined && field_5387.method_1507() === field_5387.field_1692;

// 855 obf: bootstrap.fi.d
const method_4584 = (): boolean => field_5388 === field_5381;

// 855 obf: bootstrap.fi.k
const method_4585 = (): void => {
    const var1 = Date.now();
    if (field_5366 !== Math.floor(var1 / 1e3)) {
        field_5367 = field_5368;
        field_5368 = 0;
        field_5366 = Math.floor(var1 / 1e3);
        if (field_5369 < field_5366 - 10) {
            field_5370 = var1;
            field_5371 = 0;
            field_5372 = 0;
            field_5369 = field_5366;
        }
    }
    if (field_5387 !== undefined && field_5368 % 10 === 0) {
        const var2 = field_5387.method_1511();
        const var3 = field_5372 + field_5371;
        const var4 = Math.floor((var3 / (Date.now() - field_5370)) * 100);
        method_4572({
            messageType: Js5WorkerMessageType.field_1234,
            field_1804: var2,
            ticksPerSecond: field_5367,
            getGroupTime: field_5371,
            serviceTime: field_5372,
            activity: var4
        });
    }
    if (field_5385 && field_5387 !== undefined && field_5387.method_1507() === field_5387.field_1693) {
        method_4588(field_5384 + 1);
    }
    if (method_4583()) {
        method_4587();
    } else if (field_5387 === undefined || field_5387.method_1507() === field_5387.field_1693) {
        method_4586();
    }

    field_5368++;
    field_5372 += Date.now() - var1;
};

// 855 obf: bootstrap.fi.O
// 855 obf: bootstrap.fi
export class Js5WorkerThread {
    private constructor() {}

    // 855 obf: bootstrap.fi._gfr
    static method_1570(
        arg0: (
            arg0:
                | { messageType: number; field_1800: unknown }
                | { messageType: number; field_1800: null }
                | { messageType: number; _or: unknown; field_1801: number; field_1802: unknown }
                | { messageType: number; _or: unknown; field_1802: null }
                | {
                      messageType: number;
                      _or: unknown;
                      field_330: unknown;
                      field_1801: number;
                      field_1724: boolean;
                      field_1803: ArrayBuffer[];
                  }
                | { messageType: number; _or: unknown; field_330: unknown; field_1724: boolean; field_1803: null }
                | {
                      messageType: number;
                      field_1804: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_1805: number },
            arg1?: unknown[] | ArrayBuffer[]
        ) => void
    ): void {
        method_4572 = arg0;
    }

    // 855 obf: bootstrap.fi.onmessage
    static onmessage(arg0: {
        // 855 obf: bootstrap.data
        data: {
            messageType: number;
            field_1791: unknown;
            field_1721: unknown;
            field_1722: unknown;
            field_1792: unknown;
            field_1793: number;
            _or: unknown;
            field_1794: unknown;
            field_330: unknown;
            field_1795: number;
            field_1796: number;
            field_1797: boolean;
            field_1724: boolean;
            priority: unknown;
            field_1798: unknown;
            field_1799: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_1782) {
            method_4573(arg0.data.field_1791, arg0.data.field_1721, arg0.data.field_1722, arg0.data.field_1792, arg0.data.field_1793);
        } else if (var1 === Js5WorkerMessageType.field_1786) {
            if (arg0.data.field_1791 !== undefined) {
                field_5374 = arg0.data.field_1791;
                field_5387!.close();
            }
            if (arg0.data.field_1721 !== undefined) {
                field_5375 = arg0.data.field_1721;
                field_5392!.method_1530(field_5375);
            }
        } else if (var1 === Js5WorkerMessageType.field_1783) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_1784) {
            console.log(
                (
                    globalThis as typeof globalThis & {
                        // 855 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_1787) {
            method_4575();
        } else if (var1 === Js5WorkerMessageType.field_1788) {
            (method_4579 as ((arg0: unknown, arg1: unknown) => void) & typeof method_4579)(arg0.data._or, arg0.data.field_1794);
        } else if (var1 === Js5WorkerMessageType.field_1789) {
            method_4581(
                arg0.data._or,
                arg0.data.field_330,
                arg0.data.field_1795,
                arg0.data.field_1796,
                arg0.data.field_1797,
                arg0.data.field_1724,
                arg0.data.priority,
                arg0.data.field_1798,
                arg0.data.field_1799
            );
        } else if (var1 === Js5WorkerMessageType.field_1790) {
            method_4577();
        } else {
            throw new Error('989 ' + var1);
        }
    }

    // 855 obf: bootstrap.fi._pn
    static service: () => void = method_4585;
}

// 855 obf: bootstrap.fi.e
const method_4586 = (): void => {
    if (field_5386 && field_5383 < Date.now() - field_5382) {
        field_5387 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_5374,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_5383 = Date.now();
        field_5386 = false;
        field_5388 = field_5378;
        field_5385 = true;
    } else if (field_5387 !== undefined) {
        field_5391!.method_1569();
        field_5387 = undefined;
        field_5388 = field_5378;
    }
};

// 855 obf: bootstrap.fi.J
const method_4587 = (): void => {
    if (field_5388 === field_5378) {
        (field_5387!.write as (arg0: typeof field_5376) => void)(field_5376);
        field_5387!.method_1510();
        field_5388 = field_5379;
    } else if (field_5388 === field_5379) {
        field_5390.setPos(0);
        const var1 = field_5387!.read(field_5390, 1);
        if (var1 === 1) {
            field_5390.setPos(0);
            const var2 = field_5390.g1();
            if (var2 == 0) {
                field_5388 = field_5380;
            }
        }
    } else if (field_5388 === field_5380) {
        const var3 = field_5377 * 4;
        const var4 = (field_5387!.method_1505 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_5390.setPos(0);
                field_5387!.read(field_5390, var3);
                field_5390.setPos(0);
                for (let var5 = 0; var5 < field_5377; var5++) {
                    const var6 = field_5390.g4();
                }
            }
            (field_5391!.method_1562 as (arg0: typeof field_5387, arg1: boolean) => void)(field_5387, false);
            field_5388 = field_5381;
            field_5386 = false;
            field_5385 = false;
            method_4588(0);
        }
    } else {
        const var7 = field_5391!.service();
        if (!var7) {
            field_5386 = true;
        }
    }
};

// 855 obf: bootstrap.fi.h
const method_4588 = (arg0: number): void => {
    field_5384 = arg0;
    method_4572({
        messageType: Js5WorkerMessageType.field_1785,
        field_1805: field_5384
    });
};

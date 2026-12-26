import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 831 obf: bootstrap.jb.E
let field_5264: number;
// 831 obf: bootstrap.jb.i
let field_5265 = 0;
let field_5266 = 0;
// 831 obf: bootstrap.jb.u
let field_5267 = 0;
// 831 obf: bootstrap.jb.A
let field_5268 = 0;
// 831 obf: bootstrap.jb.D
let field_5269 = 0;
// 831 obf: bootstrap.jb.s
let field_5270 = 0;
// 831 obf: bootstrap.jb.z
const field_5271 = true ? 5 : {};
// 831 obf: bootstrap.jb.S
let field_5272: unknown;
// 831 obf: bootstrap.jb.R
let field_5273: unknown;
// 831 obf: bootstrap.jb.I
let field_5274: unknown;
// 831 obf: bootstrap.jb.G
let field_5275: number;
// 831 obf: bootstrap.jb.J
const field_5276 = 0;
// 831 obf: bootstrap.jb.c
const field_5277 = 1;
// 831 obf: bootstrap.jb.L
const field_5278 = 2;
// 831 obf: bootstrap.jb.Y
const field_5279 = 3;
// 831 obf: bootstrap.jb.Z
const field_5280 = 5e3;
// 831 obf: bootstrap.jb.N
let field_5281 = 0;
// 831 obf: bootstrap.jb.C
let field_5282 = 0;
// 831 obf: bootstrap.jb.x
let field_5283 = false;
// 831 obf: bootstrap.jb.q
let field_5284 = true;
// 831 obf: bootstrap.jb.v
let field_5285: ClientSocket | undefined = undefined;
// 831 obf: bootstrap.jb.r
let field_5286 = field_5276;
// 831 obf: bootstrap.jb.T
const field_5287 = false;
// 831 obf: bootstrap.jb.V
const field_5288 = new Packet(1e3);
// 831 obf: bootstrap.jb.H
let field_5289: Js5NetQueue | undefined = undefined;
// 831 obf: bootstrap.jb.t
let field_5290:
    | {
          // 831 obf: bootstrap._izp
          method_1184: (arg0: unknown) => void;

          // 831 obf: bootstrap._ph
          method_1185: (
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
                            // 831 obf: bootstrap._gip
                            field_1781: boolean;
                            // 831 obf: bootstrap._gim
                            field_1779: number;
                            // 831 obf: bootstrap._gio
                            field_1780: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 831 obf: bootstrap._gip
                  field_1781: boolean;
                  // 831 obf: bootstrap._gim
                  field_1779: number;
                  // 831 obf: bootstrap._gio
                  field_1780: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => boolean | undefined;
      }
    | undefined = undefined;
// 831 obf: bootstrap.jb.B
const field_5291: { request: unknown; field_1788: unknown; field_1789: unknown; field_1615: unknown; field_1790: unknown }[] = [];
// 831 obf: bootstrap.jb.O
const field_5292 = 2;
// 831 obf: bootstrap.jb.n
const field_5293 = 0;
// 831 obf: bootstrap.jb.h
let method_4522: (
    arg0:
        | { messageType: number; field_1782: unknown }
        | { messageType: number; field_1782: null }
        | { messageType: number; field_1613: unknown; field_1783: number; field_1784: unknown }
        | { messageType: number; field_1613: unknown; field_1784: null }
        | { messageType: number; field_1613: unknown; field_1267: unknown; field_1783: number; field_1614: boolean; field_1785: unknown[] }
        | { messageType: number; field_1613: unknown; field_1267: unknown; field_1614: boolean; field_1785: null }
        | { messageType: number; field_1786: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_1787: number },
    arg1?: unknown[]
) => void;

// 831 obf: bootstrap.jb.W
const method_4523 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_5272 = arg0;
    field_5273 = arg1;
    field_5274 = arg3;
    field_5275 = arg4;
    field_5289 = new Js5NetQueue();
    if (field_5273 !== undefined) {
        field_5290 = (Js5HTTPQueue as ((arg0: { field_1610: {} | null; field_1611: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_1610: field_5273,
            field_1611: arg2
        });
    }
    field_5268 = Date.now();
    field_5264 = field_5267 = Math.floor(field_5268 / 1e3);
    (setInterval as ((arg0: typeof method_4535, arg1: typeof field_5271) => number) & typeof setInterval)(method_4535, field_5271);
};

// 831 obf: bootstrap.jb.U
const method_4524 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 831 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4522(
            {
                messageType: Js5WorkerMessageType.field_1770,
                field_1782: var1
            },
            [var1]
        );
    } else {
        method_4522({
            messageType: Js5WorkerMessageType.field_1770,
            field_1782: null
        });
    }
};

// 831 obf: bootstrap.jb.M
const method_4525 = (): void => {
    if (!method_4534()) {
        field_5284 = true;
        method_4524(255, 255, null);
    } else if (!(field_5289!.method_1185 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_4524) => boolean)(255, 255, field_5293, true, method_4524)) {
        method_4524(255, 255, null);
    }
};

// 831 obf: bootstrap.jb.o
const method_4526 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 831 obf: bootstrap.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_4522(
            {
                messageType: Js5WorkerMessageType.field_1773,
                field_1782: var1
            },
            [var1]
        );
    } else {
        method_4522({
            messageType: Js5WorkerMessageType.field_1773,
            field_1782: null
        });
    }
};

// 831 obf: bootstrap.jb.Q
const method_4527 = (): void => {
    if (!field_5290!.method_1185(255, 255, field_5293, true, method_4526)) {
        method_4526(255, 255, null);
    }
};

// 831 obf: bootstrap.jb.X
const method_4528 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_4522(
            {
                messageType: Js5WorkerMessageType.field_1771,
                field_1613: arg1,
                field_1783: var1,
                field_1784: var3
            },
            [var3]
        );
    } else {
        method_4522({
            messageType: Js5WorkerMessageType.field_1771,
            field_1613: arg1,
            field_1784: null
        });
    }
};

// 831 obf: bootstrap.jb.k
const method_4529 = (arg0: unknown): void => {
    if (!method_4534()) {
        field_5284 = true;
        method_4528(255, arg0, null);
    } else if (!(field_5289!.method_1185 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_4528) => boolean)(255, arg0, field_5293, true, method_4528)) {
        method_4528(255, arg0, null);
    }
};

// 831 obf: bootstrap.jb.y
const method_4530 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 831 obf: bootstrap._gip
        field_1781: boolean;
        // 831 obf: bootstrap._gim
        field_1779: number;
        // 831 obf: bootstrap._gio
        field_1780: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('199 ');
        }
        const var1 = arg4.field_1781 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_1779 > 1) {
            var4 = (
                Js5GroupCodec.method_1190 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_1190>) &
                    typeof Js5GroupCodec.method_1190
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_1779);
            if (arg4.field_1780) {
                throw new Error('200 ');
            }
        } else if (arg4.field_1780) {
            const var5 = PNG({
                field_1774: (var3 as typeof var3 & { getData: () => ArrayBuffer }).getData(),
                field_1775: true
            });
            var4 = var5.method_1345()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_4522(
            {
                messageType: Js5WorkerMessageType.field_1772,
                field_1613: arg0,
                field_1267: arg1,
                field_1783: var2,
                field_1614: arg3,
                field_1785: var6
            },
            var6
        );
    } else {
        method_4522({
            messageType: Js5WorkerMessageType.field_1772,
            field_1613: arg0,
            field_1267: arg1,
            field_1614: arg3,
            field_1785: null
        });
    }
};

// 831 obf: bootstrap.jb.a
const method_4531 = (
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
        field_1779: arg2,
        field_1780: arg3,
        field_1781: arg4
    };
    if (!method_4534()) {
        field_5284 = true;
        method_4530(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_5290!.method_1185(arg0, arg1, field_5292, true, method_4530, var1, arg7, arg8)) {
            method_4530(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_5289!.method_1185(arg0, arg1, field_5292, arg5, method_4530, var1, arg6)) {
        method_4530(arg0, arg1, null, arg5, var1);
    }
};

// 831 obf: bootstrap.jb.F
const method_4532 = (arg0: {
    // 831 obf: bootstrap.response
    response: ArrayBuffer;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_5291.length; var4++) {
        const var5 = field_5291[var4];
        if (var5.request === arg0) {
            var1 = var5.field_1788;
            const var6: unknown = var5.field_1789;
            var2 = var5.field_1615;
            var3 = var5.field_1790;
            field_5291.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = new Packet(undefined, var7);
            method_4530(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 831 obf: bootstrap._gip
                    field_1781: boolean;
                    // 831 obf: bootstrap._gim
                    field_1779: number;
                    // 831 obf: bootstrap._gio
                    field_1780: unknown;
                }
            );
        }
    }
};

// 831 obf: bootstrap.jb.b
const method_4533 = (): boolean => field_5285 !== undefined && field_5285.method_1202() === field_5285.field_1642;

// 831 obf: bootstrap.jb.d
const method_4534 = (): boolean => field_5286 === field_5279;

// 831 obf: bootstrap.jb.g
const method_4535 = (): void => {
    const var1 = Date.now();
    if (field_5264 !== Math.floor(var1 / 1e3)) {
        field_5265 = field_5266;
        field_5266 = 0;
        field_5264 = Math.floor(var1 / 1e3);
        if (field_5267 < field_5264 - 10) {
            field_5268 = var1;
            field_5269 = 0;
            field_5270 = 0;
            field_5267 = field_5264;
        }
    }
    if (field_5285 !== undefined && field_5266 % 10 === 0) {
        const var2 = field_5285.method_1206();
        const var3 = field_5270 + field_5269;
        const var4 = Math.floor((var3 / (Date.now() - field_5268)) * 100);
        method_4522({
            messageType: Js5WorkerMessageType.field_1765,
            field_1786: var2,
            ticksPerSecond: field_5265,
            getGroupTime: field_5269,
            serviceTime: field_5270,
            activity: var4
        });
    }
    if (field_5283 && field_5285 !== undefined && field_5285.method_1202() === field_5285.field_1643) {
        method_4538(field_5282 + 1);
    }
    if (method_4533()) {
        method_4537();
    } else if (field_5285 === undefined || field_5285.method_1202() === field_5285.field_1643) {
        method_4536();
    }

    field_5266++;
    field_5270 += Date.now() - var1;
};

// 831 obf: bootstrap.jb.P
// 831 obf: bootstrap.jb
export class Js5WorkerThread {
    private constructor() {}

    // 831 obf: bootstrap.jb._ghx
    static method_1346(
        arg0: (
            arg0:
                | { messageType: number; field_1782: unknown }
                | { messageType: number; field_1782: null }
                | { messageType: number; field_1613: unknown; field_1783: number; field_1784: unknown }
                | { messageType: number; field_1613: unknown; field_1784: null }
                | {
                      messageType: number;
                      field_1613: unknown;
                      field_1267: unknown;
                      field_1783: number;
                      field_1614: boolean;
                      field_1785: unknown[];
                  }
                | { messageType: number; field_1613: unknown; field_1267: unknown; field_1614: boolean; field_1785: null }
                | {
                      messageType: number;
                      field_1786: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_1787: number },
            arg1?: unknown[]
        ) => void
    ): void {
        method_4522 = arg0;
    }

    // 831 obf: bootstrap.jb.onmessage
    static onmessage(arg0: {
        // 831 obf: bootstrap.data
        data: {
            messageType: number;
            field_1776: unknown;
            field_1610: unknown;
            field_1611: unknown;
            field_1777: unknown;
            field_1778: number;
            field_1613: unknown;
            field_1711: unknown;
            field_1267: unknown;
            field_1779: number;
            field_1780: unknown;
            field_1781: boolean;
            field_1614: boolean;
            priority: unknown;
            field_1623: unknown;
            field_1622: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_1764) {
            method_4523(arg0.data.field_1776, arg0.data.field_1610, arg0.data.field_1611, arg0.data.field_1777, arg0.data.field_1778);
        } else if (var1 === Js5WorkerMessageType.field_1769) {
            if (arg0.data.field_1776 !== undefined) {
                field_5272 = arg0.data.field_1776;
                field_5285!.close();
            }
            if (arg0.data.field_1610 !== undefined) {
                field_5273 = arg0.data.field_1610;
                field_5290!.method_1184(field_5273);
            }
        } else if (var1 === Js5WorkerMessageType.field_1766) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_1767) {
            console.log(
                (
                    globalThis as typeof globalThis & {
                        // 831 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_1770) {
            method_4525();
        } else if (var1 === Js5WorkerMessageType.field_1771) {
            (method_4529 as ((arg0: unknown, arg1: unknown) => void) & typeof method_4529)(arg0.data.field_1613, arg0.data.field_1711);
        } else if (var1 === Js5WorkerMessageType.field_1772) {
            method_4531(
                arg0.data.field_1613,
                arg0.data.field_1267,
                arg0.data.field_1779,
                arg0.data.field_1780,
                arg0.data.field_1781,
                arg0.data.field_1614,
                arg0.data.priority,
                arg0.data.field_1623,
                arg0.data.field_1622
            );
        } else if (var1 === Js5WorkerMessageType.field_1773) {
            method_4527();
        } else {
            throw new Error('198 ' + var1);
        }
    }

    // 831 obf: bootstrap.jb._pz
    static service: () => void = method_4535;
}

// 831 obf: bootstrap.jb.e
const method_4536 = (): void => {
    if (field_5284 && field_5281 < Date.now() - field_5280) {
        field_5285 = (
            ClientSocket as ((arg0: { url: unknown; protocol: string; inBufferSize: number; outBufferSize: number }) => ClientSocket) &
                typeof ClientSocket
        )({
            url: field_5272,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_5281 = Date.now();
        field_5284 = false;
        field_5286 = field_5276;
        field_5283 = true;
    } else if (field_5285 !== undefined) {
        field_5289!.method_1276();
        field_5285 = undefined;
        field_5286 = field_5276;
    }
};

// 831 obf: bootstrap.jb.K
const method_4537 = (): void => {
    if (field_5286 === field_5276) {
        (field_5285!.write as (arg0: typeof field_5274) => void)(field_5274);
        field_5285!.method_1205();
        field_5286 = field_5277;
    } else if (field_5286 === field_5277) {
        field_5288.setPos(0);
        const var1 = field_5285!.read(field_5288, 1);
        if (var1 === 1) {
            field_5288.setPos(0);
            const var2 = field_5288.g1();
            if (var2 == 0) {
                field_5286 = field_5278;
            }
        }
    } else if (field_5286 === field_5278) {
        const var3 = field_5275 * 4;
        const var4 = (field_5285!.method_1197 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_5288.setPos(0);
                field_5285!.read(field_5288, var3);
                field_5288.setPos(0);
                for (let var5 = 0; var5 < field_5275; var5++) {
                    const var6 = field_5288.g4();
                }
            }
            (field_5289!.method_1269 as (arg0: typeof field_5285, arg1: boolean) => void)(field_5285, false);
            field_5286 = field_5279;
            field_5284 = false;
            field_5283 = false;
            method_4538(0);
        }
    } else {
        const var7 = field_5289!.service();
        if (!var7) {
            field_5284 = true;
        }
    }
};

// 831 obf: bootstrap.jb.j
const method_4538 = (arg0: number): void => {
    field_5282 = arg0;
    method_4522({
        messageType: Js5WorkerMessageType.field_1768,
        field_1787: field_5282
    });
};

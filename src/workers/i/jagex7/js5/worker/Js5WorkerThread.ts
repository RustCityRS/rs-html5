import { Packet } from '../../bytepacking/Packet';
import { CRC32 } from '../../core/utils/CRC32';
import { ClientSocket } from '../../hal/network/ClientSocket';
import { PNG } from '../../image/PNG';
import { Js5Compression } from '../Js5Compression';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
import { Js5HTTPQueue } from '../network/Js5HTTPQueue';
import { Js5NetQueue } from '../network/Js5NetQueue';
import { Js5WorkerMessageType } from './Js5WorkerMessageType';

// 780 obf: i.bwq.H
let field_9682: number;
// 780 obf: i.bwq.u
let field_9683 = 0;
let field_9684 = 0;
// 780 obf: i.bwq.y
let field_9685 = 0;
// 780 obf: i.bwq.a
let field_9686 = 0;
// 780 obf: i.bwq.E
let field_9687 = 0;
// 780 obf: i.bwq.v
let field_9688 = 0;
// 780 obf: i.bwq.C
const field_9689 = true ? 5 : {};
// 780 obf: i.bwq.j
let field_9690: unknown;
// 780 obf: i.bwq.h
let field_9691: unknown;
// 780 obf: i.bwq.G
let field_9692: unknown;
// 780 obf: i.bwq.F
let field_9693: number;
// 780 obf: i.bwq.K
const field_9694 = 0;
// 780 obf: i.bwq.d
const field_9695 = 1;
// 780 obf: i.bwq.M
const field_9696 = 2;
// 780 obf: i.bwq.Y
const field_9697 = 3;
// 780 obf: i.bwq.Z
const field_9698 = 5e3;
// 780 obf: i.bwq.O
let field_9699 = 0;
// 780 obf: i.bwq.S
let field_9700 = 0;
// 780 obf: i.bwq.A
let field_9701 = false;
// 780 obf: i.bwq.r
let field_9702 = true;
// 780 obf: i.bwq.z
let field_9703: ClientSocket | undefined = undefined;
// 780 obf: i.bwq.t
let field_9704 = field_9694;
// 780 obf: i.bwq.T
const field_9705 = false;
// 780 obf: i.bwq.V
const field_9706 = Packet(1e3);
// 780 obf: i.bwq.J
let field_9707: Js5NetQueue | undefined = undefined;
// 780 obf: i.bwq.x
let field_9708:
    | {
          // 780 obf: i._itx
          method_7190: (arg0: unknown) => void;

          // 780 obf: i._ou
          method_7174: (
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
                            // 780 obf: i._ghn
                            field_9529: boolean;
                            // 780 obf: i._ghk
                            field_9530: number;
                            // 780 obf: i._ghm
                            field_9531: unknown;
                        }
                    ) => void),
              arg5?: {
                  // 780 obf: i._ghn
                  field_9529: boolean;
                  // 780 obf: i._ghk
                  field_9530: number;
                  // 780 obf: i._ghm
                  field_9531: unknown;
              },
              arg6?: unknown,
              arg7?: unknown
          ) => unknown;
      }
    | undefined = undefined;
// 780 obf: i.bwq.D
const field_9709: { request: unknown; field_9532: unknown; field_9533: unknown; field_9438: unknown; field_9534: unknown }[] = [];
// 780 obf: i.bwq.P
const field_9710 = 2;
// 780 obf: i.bwq.o
const field_9711 = 0;
// 780 obf: i.bwq.i
let method_7286: (
    arg0:
        | { messageType: number; field_9535: unknown }
        | { messageType: number; field_9535: null }
        | { messageType: number; field_9520: unknown; field_9536: number; field_9537: unknown }
        | { messageType: number; field_9520: unknown; field_9537: null }
        | { messageType: number; field_9520: unknown; field_9522: unknown; field_9536: number; field_9526: boolean; field_9538: unknown[] }
        | { messageType: number; field_9520: unknown; field_9522: unknown; field_9526: boolean; field_9538: null }
        | { messageType: number; field_9539: unknown; ticksPerSecond: number; getGroupTime: number; serviceTime: number; activity: number }
        | { messageType: number; field_9540: number },
    arg1?: unknown[]
) => void;

// 780 obf: i.bwq.W
const method_7287 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: number): void => {
    field_9690 = arg0;
    field_9691 = arg1;
    field_9692 = arg3;
    field_9693 = arg4;
    field_9707 = new Js5NetQueue();
    if (field_9691 !== undefined) {
        field_9708 = (Js5HTTPQueue as ((arg0: { field_9509: {} | null; field_9510: unknown }) => Js5HTTPQueue) & typeof Js5HTTPQueue)({
            field_9509: field_9691,
            field_9510: arg2
        });
    }
    field_9686 = Date.now();
    field_9682 = field_9685 = Math.floor(field_9686 / 1e3);
    (setInterval as ((arg0: typeof method_7299, arg1: typeof field_9689) => number) & typeof setInterval)(method_7299, field_9689);
};

// 780 obf: i.bwq.U
const method_7288 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 780 obf: i.getData
        getData: () => ArrayBuffer;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7286(
            {
                messageType: Js5WorkerMessageType.field_9495,
                field_9535: var1
            },
            [var1]
        );
    } else {
        method_7286({
            messageType: Js5WorkerMessageType.field_9495,
            field_9535: null
        });
    }
};

// 780 obf: i.bwq.N
const method_7289 = (): void => {
    if (!method_7298()) {
        field_9702 = true;
        method_7288(255, 255, null);
    } else if (!(field_9707!.method_7174 as (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: typeof method_7288) => boolean)(255, 255, field_9711, true, method_7288)) {
        method_7288(255, 255, null);
    }
};

// 780 obf: i.bwq.q
const method_7290 = (
    arg0: number,
    arg1: number,
    arg2: {
        // 780 obf: i.getData
        getData: () => unknown;
    } | null
): void => {
    if (arg2 !== null) {
        const var1 = arg2.getData();
        method_7286(
            {
                messageType: Js5WorkerMessageType.field_9498,
                field_9535: var1
            },
            [var1]
        );
    } else {
        method_7286({
            messageType: Js5WorkerMessageType.field_9498,
            field_9535: null
        });
    }
};

// 780 obf: i.bwq.R
const method_7291 = (): void => {
    if (!field_9708!.method_7174(255, 255, field_9711, true, method_7290)) {
        method_7290(255, 255, null);
    }
};

// 780 obf: i.bwq.X
const method_7292 = (arg0: number, arg1: unknown, arg2: Packet | null): void => {
    if (arg2 !== null) {
        const var1 = CRC32.crc32(arg2, 0, arg2.getSize());
        const var2 = Js5Compression.decompress(arg2);
        const var3 = (var2 as typeof var2 & { getData: () => unknown }).getData();
        method_7286(
            {
                messageType: Js5WorkerMessageType.field_9496,
                field_9520: arg1,
                field_9536: var1,
                field_9537: var3
            },
            [var3]
        );
    } else {
        method_7286({
            messageType: Js5WorkerMessageType.field_9496,
            field_9520: arg1,
            field_9537: null
        });
    }
};

// 780 obf: i.bwq.m
const method_7293 = (arg0: unknown): void => {
    if (!method_7298()) {
        field_9702 = true;
        method_7292(255, arg0, null);
    } else if (!(field_9707!.method_7174 as (arg0_2: number, arg1: typeof arg0, arg2: number, arg3: boolean, arg4: typeof method_7292) => boolean)(255, arg0, field_9711, true, method_7292)) {
        method_7292(255, arg0, null);
    }
};

// 780 obf: i.bwq.B
const method_7294 = (
    arg0: unknown,
    arg1: unknown,
    arg2: Packet | null,
    arg3: boolean,
    arg4: {
        // 780 obf: i._ghn
        field_9529: boolean;
        // 780 obf: i._ghk
        field_9530: number;
        // 780 obf: i._ghm
        field_9531: unknown;
    }
): void => {
    if (arg2 !== null) {
        if (arg2.getSize() <= 2) {
            throw new Error('936 ');
        }
        const var1 = arg4.field_9529 === true ? arg2.getSize() : arg2.getSize() - 2;
        const var2 = CRC32.crc32(arg2, 0, var1);
        const var3 = Js5Compression.decompress(arg2);
        let var4: unknown;
        if (arg4.field_9530 > 1) {
            var4 = (
                Js5GroupCodec.method_7182 as ((
                    arg0: typeof var3,
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => ReturnType<typeof Js5GroupCodec.method_7182>) &
                    typeof Js5GroupCodec.method_7182
            )(var3, 0, (var3 as typeof var3 & { getSize: () => number }).getSize(), arg4.field_9530);
            if (arg4.field_9531) {
                throw new Error('937 ');
            }
        } else if (arg4.field_9531) {
            const var5 = new PNG({
                field_9513: (var3 as typeof var3 & { getData: () => unknown }).getData(),
                field_9514: true
            });
            var4 = var5.method_7191()!.buffer;
        } else {
            var4 = (var3 as typeof var3 & { getData: () => unknown }).getData();
        }

        const var6 = [var4];
        method_7286(
            {
                messageType: Js5WorkerMessageType.field_9497,
                field_9520: arg0,
                field_9522: arg1,
                field_9536: var2,
                field_9526: arg3,
                field_9538: var6
            },
            var6
        );
    } else {
        method_7286({
            messageType: Js5WorkerMessageType.field_9497,
            field_9520: arg0,
            field_9522: arg1,
            field_9526: arg3,
            field_9538: null
        });
    }
};

// 780 obf: i.bwq.b
const method_7295 = (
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
        field_9530: arg2,
        field_9531: arg3,
        field_9529: arg4
    };
    if (!method_7298()) {
        field_9702 = true;
        method_7294(arg0, arg1, null, arg5, var1);
    } else if (arg4) {
        if (!field_9708!.method_7174(arg0, arg1, field_9710, true, method_7294, var1, arg7, arg8)) {
            method_7294(arg0, arg1, null, arg5, var1);
        }
    } else if (!field_9707!.method_7174(arg0, arg1, field_9710, arg5, method_7294, var1, arg6)) {
        method_7294(arg0, arg1, null, arg5, var1);
    }
};

// 780 obf: i.bwq.I
const method_7296 = (arg0: {
    // 780 obf: i.response
    response: ArrayBuffer | null | undefined;
}): void => {
    let var1: unknown;

    let var2: unknown;
    let var3: unknown;
    for (let var4 = 0; var4 < field_9709.length; var4++) {
        const var5 = field_9709[var4];
        if (var5.request === arg0) {
            var1 = var5.field_9532;
            const var6: unknown = var5.field_9533;
            var2 = var5.field_9438;
            var3 = var5.field_9534;
            field_9709.splice(var4, 1);
            break;
        }
    }
    if (var1 !== undefined) {
        const var7 = arg0.response;
        if (var7 !== null && var7 !== undefined) {
            const var8 = Packet(undefined, var7);
            method_7294(
                var3,
                var1,
                var8,
                true,
                var2 as {
                    // 780 obf: i._ghn
                    field_9529: boolean;
                    // 780 obf: i._ghk
                    field_9530: number;
                    // 780 obf: i._ghm
                    field_9531: unknown;
                }
            );
        }
    }
};

// 780 obf: i.bwq.c
const method_7297 = (): boolean => field_9703 !== undefined && field_9703.method_7185() === field_9703.field_9505;

// 780 obf: i.bwq.e
const method_7298 = (): boolean => field_9704 === field_9697;

// 780 obf: i.bwq.s
const method_7299 = (): void => {
    const var1 = Date.now();
    if (field_9682 !== Math.floor(var1 / 1e3)) {
        field_9683 = field_9684;
        field_9684 = 0;
        field_9682 = Math.floor(var1 / 1e3);
        if (field_9685 < field_9682 - 10) {
            field_9686 = var1;
            field_9687 = 0;
            field_9688 = 0;
            field_9685 = field_9682;
        }
    }
    if (field_9703 !== undefined && field_9684 % 10 === 0) {
        const var2 = field_9703.method_7188();
        const var3 = field_9688 + field_9687;
        const var4 = Math.floor((var3 / (Date.now() - field_9686)) * 100);
        method_7286({
            messageType: Js5WorkerMessageType.field_9490,
            field_9539: var2,
            ticksPerSecond: field_9683,
            getGroupTime: field_9687,
            serviceTime: field_9688,
            activity: var4
        });
    }
    if (field_9701 && field_9703 !== undefined && field_9703.method_7185() === field_9703.field_9506) {
        method_7302(field_9700 + 1);
    }
    if (method_7297()) {
        method_7301();
    } else if (field_9703 === undefined || field_9703.method_7185() === field_9703.field_9506) {
        method_7300();
    }

    field_9684++;
    field_9688 += Date.now() - var1;
};

// 780 obf: i.bwq.Q
// 780 obf: i.bwq
export class Js5WorkerThread {
    private constructor() {}

    // 780 obf: i.bwq._ggx
    static method_7194(arg0: unknown): void {
        method_7286 = arg0 as (
            arg0:
                | { messageType: number; field_9535: unknown }
                | { messageType: number; field_9535: null }
                | { messageType: number; field_9520: unknown; field_9536: number; field_9537: unknown }
                | { messageType: number; field_9520: unknown; field_9537: null }
                | {
                      messageType: number;
                      field_9520: unknown;
                      field_9522: unknown;
                      field_9536: number;
                      field_9526: boolean;
                      field_9538: unknown[];
                  }
                | { messageType: number; field_9520: unknown; field_9522: unknown; field_9526: boolean; field_9538: null }
                | {
                      messageType: number;
                      field_9539: unknown;
                      ticksPerSecond: number;
                      getGroupTime: number;
                      serviceTime: number;
                      activity: number;
                  }
                | { messageType: number; field_9540: number },
            arg1?: unknown[]
        ) => unknown;
    }

    // 780 obf: i.bwq.onmessage
    static onmessage(arg0: {
        // 780 obf: i.data
        data: {
            messageType: number;
            field_9515: unknown;
            field_9516: unknown;
            field_9517: unknown;
            field_9518: unknown;
            field_9519: number;
            field_9520: unknown;
            field_9521: unknown;
            field_9522: unknown;
            field_9523: number;
            field_9524: unknown;
            field_9525: boolean;
            field_9526: boolean;
            priority: unknown;
            field_9527: unknown;
            field_9528: unknown;
        };
    }): void {
        const var1 = arg0.data.messageType;
        if (var1 === Js5WorkerMessageType.field_9489) {
            method_7287(arg0.data.field_9515, arg0.data.field_9516, arg0.data.field_9517, arg0.data.field_9518, arg0.data.field_9519);
        } else if (var1 === Js5WorkerMessageType.field_9494) {
            if (arg0.data.field_9515 !== undefined) {
                field_9690 = arg0.data.field_9515;
                field_9703!.close();
            }
            if (arg0.data.field_9516 !== undefined) {
                field_9691 = arg0.data.field_9516;
                field_9708!.method_7190(field_9691);
            }
        } else if (var1 === Js5WorkerMessageType.field_9491) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var1 === Js5WorkerMessageType.field_9492) {
            console.log(
                (globalThis as typeof globalThis & { requireJS_logConstructionCounts: () => unknown }).requireJS_logConstructionCounts()
            );
        } else if (var1 === Js5WorkerMessageType.field_9495) {
            method_7289();
        } else if (var1 === Js5WorkerMessageType.field_9496) {
            (method_7293 as ((arg0: unknown, arg1: unknown) => void) & typeof method_7293)(arg0.data.field_9520, arg0.data.field_9521);
        } else if (var1 === Js5WorkerMessageType.field_9497) {
            method_7295(
                arg0.data.field_9520,
                arg0.data.field_9522,
                arg0.data.field_9523,
                arg0.data.field_9524,
                arg0.data.field_9525,
                arg0.data.field_9526,
                arg0.data.priority,
                arg0.data.field_9527,
                arg0.data.field_9528
            );
        } else if (var1 === Js5WorkerMessageType.field_9498) {
            method_7291();
        } else {
            throw new Error('935 ' + var1);
        }
    }

    // 780 obf: i.bwq._pj
    static readonly service: () => void = method_7299;
}

// 780 obf: i.bwq.g
const method_7300 = (): void => {
    if (field_9702 && field_9699 < Date.now() - field_9698) {
        field_9703 = new ClientSocket({
            url: field_9690,
            protocol: 'jagex',
            inBufferSize: 4e6,
            outBufferSize: 1e4
        });
        field_9699 = Date.now();
        field_9702 = false;
        field_9704 = field_9694;
        field_9701 = true;
    } else if (field_9703 !== undefined) {
        field_9707!.method_7181();
        field_9703 = undefined;
        field_9704 = field_9694;
    }
};

// 780 obf: i.bwq.L
const method_7301 = (): void => {
    if (field_9704 === field_9694) {
        (field_9703!.write as (arg0: typeof field_9692) => void)(field_9692);
        field_9703!.method_7171();
        field_9704 = field_9695;
    } else if (field_9704 === field_9695) {
        field_9706.setPos(0);
        const var1 = field_9703!.read(field_9706, 1);
        if (var1 === 1) {
            field_9706.setPos(0);
            const var2 = field_9706.g1();
            if (var2 == 0) {
                field_9704 = field_9696;
            }
        }
    } else if (field_9704 === field_9696) {
        const var3 = field_9693 * 4;
        const var4 = (field_9703!.method_7172 as (arg0: number) => number)(var3);
        if (var4 >= var3) {
            if (var3 > 0) {
                field_9706.setPos(0);
                field_9703!.read(field_9706, var3);
                field_9706.setPos(0);
                for (let var5 = 0; var5 < field_9693; var5++) {
                    const var6 = field_9706.method_7065();
                }
            }
            (field_9707!.method_7173 as (arg0: typeof field_9703, arg1: boolean) => void)(field_9703, false);
            field_9704 = field_9697;
            field_9702 = false;
            field_9701 = false;
            method_7302(0);
        }
    } else {
        const var7 = field_9707!.service();
        if (!var7) {
            field_9702 = true;
        }
    }
};

// 780 obf: i.bwq.k
const method_7302 = (arg0: number): void => {
    field_9700 = arg0;
    method_7286({
        messageType: Js5WorkerMessageType.field_9493,
        field_9540: field_9700
    });
};

import type { class_45 } from '../unidentified/class_45';
import type { class_54 } from '../unidentified/class_54';
import { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { DebugMonitor } from '../core/debug/DebugMonitor';
import { PriorityList } from '../datastructure/PriorityList';
import { GameShell } from '../framework/baseapp/GameShell';
import { FileSystemFileAPI } from '../hal/file/FileSystemFileAPI';
import { IndexedDBFileAPI } from '../hal/file/IndexedDBFileAPI';
import { WebSQLFileAPI } from '../hal/file/WebSQLFileAPI';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';
import { class_4 } from '../unidentified/class_4';
import { class_71 } from '../unidentified/class_71';
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 854 obf: bootstrap.bsc.n
let method_4471: () => void;
// 854 obf: bootstrap.bsc.y
let method_4472: (arg0: class_45, arg1: number, arg2?: number) => boolean | undefined;
// 854 obf: bootstrap.bsc.Z
let method_4473: (arg0: class_45, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;
// 854 obf: bootstrap.bsc.T
let method_4474: () => boolean;

// Candidate method: _uco = indexReady
// Candidate method: _ucq = fileReady

// 854 obf: bootstrap.bsc.ai
const field_5077 = false;
// 854 obf: bootstrap.bsc.m
const field_5078 = false;
// 854 obf: bootstrap.bsc.R
const field_5079 = 9999;
// 854 obf: bootstrap.bsc.W
const field_5080 = 100;
// 854 obf: bootstrap.bsc.d
const field_5081 = 'js5';
// 854 obf: bootstrap.bsc.af
const field_5082 = 67108864;
// 854 obf: bootstrap.bsc.P
const field_5083 = 1024;
// 854 obf: bootstrap.bsc.u
const field_5084 = 10;
// 854 obf: bootstrap.bsc.c
let field_5085 = 0;
// 854 obf: bootstrap.bsc.g
let field_5086: ReturnType<typeof class_71.method_1225> | null = null;
// 854 obf: bootstrap.bsc.r
let field_5087 = 0;

// 854 obf: bootstrap.bsc.O
let field_5088: unknown;

// 854 obf: bootstrap.bsc.j
let field_5089 = {};
// 854 obf: bootstrap.bsc.ab
let field_5090: unknown;
// 854 obf: bootstrap.bsc.J
let field_5091: Js5MemoryCache;
// 854 obf: bootstrap.bsc.ad
let field_5092: Js5MemoryCache;
// 854 obf: bootstrap.bsc.A
let field_5093: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 854 obf: bootstrap.bsc.ag
let field_5094: number[][];
// 854 obf: bootstrap.bsc.C
const field_5095: Record<number, number> = {};
// 854 obf: bootstrap.bsc.h
let field_5096: {
    messageType: number;
    field_1147: number;
    field_587: number;
    field_1183: unknown;
    field_1184: unknown;
    field_1185: boolean;
    field_1341: number | undefined;
    field_1148: boolean;
    field_1342: boolean;
    field_1186: unknown;
    field_1187: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 854 obf: bootstrap.bsc.ak
const field_5097 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_5080);
// 854 obf: bootstrap.bsc.U
let field_5098 = 0;
// 854 obf: bootstrap.bsc.am
let field_5099 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_5095[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_5097 as typeof field_5097 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_5080
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_5099) {
        field_5099 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 854 obf: bootstrap.bsc.B
let field_5100 = 'Disconnected';

// 854 obf: bootstrap.bsc.x
let field_5102 = false;
// 854 obf: bootstrap.bsc.v
let field_5103: class_4 | null = null;
// 854 obf: bootstrap.bsc.I
let field_5104 = false;
// 854 obf: bootstrap.bsc.k
let field_5105: class_4 | null = null;
// 854 obf: bootstrap.bsc.F
let field_5106 = false;
// 854 obf: bootstrap.bsc.e
let field_5107 = 0;
// 854 obf: bootstrap.bsc.z
let field_5108: unknown;

// 854 obf: bootstrap.bsc.X
// 854 obf: bootstrap.bsc
export class Js5ResourceProvider {
    private constructor() {}

    // 854 obf: bootstrap.bsc._uch
    static method_1226(): number {
        return field_5087;
    }

    // 854 obf: bootstrap.bsc._ucj
    static method_1227(): unknown {
        return field_5088;
    }

    // 854 obf: bootstrap.bsc._dru
    static method_1021(): string {
        return (
            field_5100 +
            (field_5093 === undefined
                ? ''
                : ', ' + field_5093.method_1021() + ', ' + field_5091.method_1021() + ', ' + field_5092.method_1021())
        );
    }

    // 854 obf: bootstrap.bsc._uck
    static readonly field_1340: number = Js5DiskCache.field_1339;

    // 854 obf: bootstrap.bsc._bg
    static method_1(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_54,
        arg7?: unknown
    ): void {
        field_5088 = arg0;
        field_5089 = arg6;
        if (arg7 === undefined) {
            throw new Error('1768 ');
        }
        field_5090 = arg7;
        field_5086 = class_71.method_1225();
        field_5086.postMessage =
            (
                field_5086 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_1180: unknown;
                                  field_1176: unknown;
                                  field_1177: unknown;
                                  field_1181: unknown;
                                  field_1182: number;
                              }
                            | { messageType: number; field_1180: unknown; field_1176: unknown }
                            | { messageType: number; field_1147: number; field_1081: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_577: unknown;
                                  field_1342: boolean;
                                  field_1147: number;
                                  field_587: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_5086.postMessage;
        field_5086.onmessage = method_4475;
        field_5086.onerror = method_4479;
        field_5106 = arg2 !== undefined;
        field_5086.postMessage({
            messageType: Js5WorkerMessageType.field_1008,
            field_1180: arg1,
            field_1176: arg2,
            field_1177: arg3,
            field_1181: arg4,
            field_1182: arg5
        });
    }

    // 854 obf: bootstrap.bsc._ucn
    static method_1228(arg0: unknown, arg1?: unknown): void {
        field_5106 = arg1 !== undefined;
        field_5086!.postMessage({
            messageType: Js5WorkerMessageType.field_1171,
            field_1180: arg0,
            field_1176: arg1
        });
    }

    // 854 obf: bootstrap.bsc._lli
    static method_547(): void {
        if (field_5093 !== undefined) {
            field_5093.method_547();
        }
    }

    // 854 obf: bootstrap.bsc._uco
    static method_401(arg0?: class_45): boolean {
        if (field_5103 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4480(arg0);
            const var1 = arg0.getID();
            if (field_5115![var1] !== null) {
                return true;
            } else {
                const var2 = field_5114![var1];
                if (var2 === field_5110 || var2 === field_5111) {
                    const var3 = method_4472(arg0, field_5109, Priority.HIGH);
                    if (!var3) {
                        field_5114![var1] = field_5112;
                        field_5086!.postMessage({
                            messageType: Js5WorkerMessageType.field_1173,
                            field_1147: var1,
                            field_1081: field_5103.method_1149(var1).field_1081
                        });
                    }
                }
                return false;
            }
        }
    }

    // 854 obf: bootstrap.bsc._qix
    static method_403(arg0: class_45): Js5Index | null {
        if (!method_4482(arg0)) {
            return null;
        } else {
            return field_5115![arg0.getID()];
        }
    }

    // 854 obf: bootstrap.bsc._ucp
    static method_1229(): class_4 | null {
        return field_5103;
    }

    // 854 obf: bootstrap.bsc._ucq
    static method_589(arg0: class_45, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4482(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_5115![var1];
        if (!var2!.method_1018(arg1)) {
            return undefined;
        }
        if (!var2!.method_1020(arg1, arg2)) {
            return undefined;
        }
        if ((method_4481(arg0).method_1160 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_1160)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4472(arg0, arg1, arg3)) {
            return false;
        }
        method_4473(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 854 obf: bootstrap.bsc._ucr
    static method_1230(arg0: class_45, arg1: number): boolean | null | undefined {
        if (!method_4482(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5115![var1];
        if (!var2!.method_1018(arg1)) {
            return undefined;
        }
        if (!method_4474()) {
            return null;
        }
        const var3 = (
            field_5093.method_1223 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5093.method_1223
        )(arg0, arg1, var2);
        if (var3 === Js5CacheStatus.field_1333) {
            return null;
        }
        if (var3 === Js5CacheStatus.field_1331) {
            return true;
        }
        if (method_4472(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4473(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 854 obf: bootstrap.bsc._uct
    static method_402(arg0: class_45, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4483(arg0, arg1, 0, arg2, arg3);
    }

    // 854 obf: bootstrap.bsc.getFile
    static getFile(arg0: class_45, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4482(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5115![var1];
        if (!var2!.method_1018(arg1)) {
            return undefined;
        }
        if (!var2!.method_1020(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4481(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_463) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_464 || arg3 === Js5FetchPriority.COPY) {
                var3 = Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1769 ');
            }
        }
        if (method_4472(arg0, arg1, arg4)) {
            return null;
        }
        method_4473(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 854 obf: bootstrap.bsc._pu
    static service(): void {
        if (field_5108 !== undefined) {
            throw field_5108;
        }
        field_5085++;
        if (field_5103 === null && !field_5102) {
            field_5102 = true;
            field_5086!.postMessage({ messageType: Js5WorkerMessageType.field_1172 });
        }
        if (field_5106 && field_5103 !== null && field_5105 === null && !field_5104) {
            field_5104 = true;
            field_5086!.postMessage({ messageType: Js5WorkerMessageType.field_1175 });
        }
        if (field_5093 !== undefined) {
            field_5093.service();
            field_5091.service();
        }
        if (field_5097.method_68() > 0) {
            while (true) {
                const var1 = field_5097.method_517();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_5098 < field_5080) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_577: unknown }).field_577;
                    delete (var1 as { unlink: unknown }).unlink;
                    (var1 as { field_1342: boolean }).field_1342 = true;
                    field_5098++;
                    field_5086!.postMessage(var1);
                } else {
                    delete field_5096[(var1 as { field_1147: number }).field_1147][(var1 as { field_587: number }).field_587];
                }
            }
        }
    }

    // 854 obf: bootstrap.bsc._uda
    static method_1231(): void {
        field_5103 = null;
        field_5102 = false;
    }

    // 854 obf: bootstrap.bsc._udb
    static method_1232(): void {
        field_5105 = null;
        field_5104 = false;
    }

    // 854 obf: bootstrap.bsc._udc
    static method_1233(): void {
        field_5091.method_1162();
        field_5092.method_1162();
        field_5093.method_1162();
    }

    // 854 obf: bootstrap.bsc._ude
    static method_1234(): boolean {
        if (field_5093 === undefined) {
            return false;
        } else {
            return field_5093.ready();
        }
    }

    // 854 obf: bootstrap.bsc._hbv
    static method_1235(): void {
        field_5086!.postMessage({ messageType: Js5WorkerMessageType.field_1013 });
    }

    // 854 obf: bootstrap.bsc._hbw
    static method_1236(): void {
        field_5086!.postMessage({ messageType: Js5WorkerMessageType.field_1015 });
    }

    // 854 obf: bootstrap.bsc._hbx
    static method_13(): void {
        field_5093.method_13();
    }

    // 854 obf: bootstrap.bsc._jvh
    static resetPool(): void {
        if (field_5093 !== undefined) {
            field_5093.resetPool();
        }
    }
}

// 854 obf: bootstrap.bsc.a
const field_5109 = Js5ResourceProvider.field_1340;
// 854 obf: bootstrap.bsc.L
const field_5110 = 0;
// 854 obf: bootstrap.bsc.b
const field_5111 = 1;
// 854 obf: bootstrap.bsc.K
const field_5112 = 2;
// 854 obf: bootstrap.bsc.N
const field_5113 = 3;
// 854 obf: bootstrap.bsc.i
let field_5114: number[] | null = null;
// 854 obf: bootstrap.bsc.G
let field_5115: (Js5Index | null)[] | null = null;

// 854 obf: bootstrap.bsc.H
const method_4475 = (arg0: {
    // 854 obf: bootstrap.data
    data: {
        field_1147: number;
        field_587: number;
        messageType: number;
        field_1191: unknown[];
        field_1189: unknown;
        field_1148: boolean;
        available: number;
        field_1192: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_1190: ArrayBuffer;
        field_1188: ArrayBuffer;
        field_1193: number;
    };
}): void => {
    try {
        const var1 = arg0.data;
        const var2 = var1.messageType;
        if (var2 === Js5WorkerMessageType.field_1174) {
            if (var1.field_1191 !== null) {
                const var3 = var1.field_1147;
                const var4 = var1.field_587;
                const var5 = var1.field_1191[0];
                const var6 = field_5115![var3];
                if (var1.field_1189 !== var6!.method_1010(var4)) {
                    throw new Error('1762 ' + var1.field_1147 + '1762 ' + var1.field_587);
                }
                const var7 = (field_5089 as typeof field_5089 & { getByID: (arg0: number) => unknown }).getByID(var3);
                if (var1.field_1148 === true) {
                    (method_4481 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4481)(var7).method_1158(
                        var3,
                        var4,
                        var6!.method_1011(var4),
                        var1.field_1189,
                        var5 as ArrayBuffer
                    );
                }
                (
                    field_5093.method_1158 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                        typeof field_5093.method_1158
                )(var7, var4, var5, var6!.method_1010(var4), var6!.method_1011(var4));
            }
            field_5098--;
            delete field_5096[arg0.data.field_1147][arg0.data.field_587];
        } else if (var2 === Js5WorkerMessageType.field_1009) {
            if (var1.available !== -1) {
                field_5100 = Math.floor(var1.field_1192.totalBytesRead / 1024) + 'KB Read';
            } else {
                field_5100 = 'Disconnected';
            }
            {
                const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
                const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
                const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
                if (var8 !== null && var9 !== null && var10 !== null) {
                    (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                    (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                    if (var1.available !== -1) {
                        let var11 = Math.floor(var1.field_1192.totalBytesRead / 1024) + 'KB Read';
                        var11 += ' ' + field_5095[Priority.HIGH] + ',' + field_5095[Priority.LOW];
                        (var10 as typeof var10 & { textContent: string }).textContent = var11;
                    } else {
                        (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                    }
                }
            }
        } else if (var2 === Js5WorkerMessageType.LOG) {
            console.log(var1.logMessage);
        } else if (var2 === Js5WorkerMessageType.field_1173) {
            if (var1.field_1190 !== null) {
                const var12 = field_5103!.method_1149(var1.field_1147);
                if (var1.field_1189 !== var12.field_1081) {
                    throw new Error('1763 ' + var1.field_1147);
                }
                field_5115![var1.field_1147] = new Js5Index({
                    field_1081: var12.field_1081,
                    field_1082: var12.field_1082,
                    field_1083: var12.field_1083,
                    packet: Packet(undefined, var1.field_1190)
                });
                (
                    field_5093.method_1158 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                        typeof field_5093.method_1158
                )(
                    (field_5089 as typeof field_5089 & { getByID: (arg0: number) => unknown }).getByID(var1.field_1147),
                    field_5109,
                    var1.field_1190,
                    var12.field_1081,
                    var12.field_1083
                );
                field_5114![var1.field_1147] = field_5113;
            } else {
                field_5114![var1.field_1147] = field_5110;
            }
        } else if (var2 === Js5WorkerMessageType.field_1172) {
            if (var1.field_1188 !== null) {
                field_5103 = new class_4({
                    field_1166: null,
                    field_1167: null,
                    packet: Packet(undefined, var1.field_1188)
                });
                try {
                    method_4478();
                } catch ($ex) {
                    if (++field_5107 === field_5084) {
                        throw $ex;
                    }
                    field_5103 = null;
                    field_5102 = false;
                }
            } else {
                field_5102 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1175) {
            if (var1.field_1188 !== null) {
                field_5105 = new class_4({
                    field_1166: null,
                    field_1167: null,
                    packet: Packet(undefined, var1.field_1188)
                });
                try {
                    method_4476();
                } catch ($ex_2) {
                    if (++field_5107 === field_5084) {
                        throw $ex_2;
                    }
                    field_5105 = null;
                    field_5104 = false;
                }
            } else {
                field_5104 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1170) {
            field_5087 = var1.field_1193;
        } else {
            throw new Error('1764 ' + var2);
        }
    } catch ($ex_3) {
        field_5108 = $ex_3;
    }
};

// 854 obf: bootstrap.bsc.E
const method_4476 = (): void => {
    method_4477();
};

// 854 obf: bootstrap.bsc.q
const method_4477 = (): void => {
    for (
        let var1 = (field_5089 as typeof field_5089 & { method_517: () => unknown }).method_517();
        var1 !== undefined;
        var1 = (field_5089 as typeof field_5089 & { method_518: () => unknown }).method_518()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_534: () => unknown }).method_534() && (field_5105!.method_1149 as (arg0: typeof var2) => { field_1081: number; field_1083: number; field_1082: Packet; field_1168: number; field_1169: number; })(var2) !== undefined && (field_5103!.method_1149 as (arg0: typeof var2) => { field_1081: number; field_1083: number; field_1082: Packet; field_1168: number; field_1169: number; })(var2) !== undefined) {
            const var3 = (
                field_5103!.method_1149 as (arg0: typeof var2) => {
                    field_1081: number;
                    field_1083: number;
                    field_1082: Packet;
                    field_1168: number;
                    field_1169: number;
                }
            )(var2);
            const var4 = (
                field_5105!.method_1149 as (arg0: typeof var2) => {
                    field_1081: number;
                    field_1083: number;
                    field_1082: Packet;
                    field_1168: number;
                    field_1169: number;
                }
            )(var2);
            if (var3.field_1081 !== var4.field_1081 || var3.field_1083 !== var4.field_1083) {
                (var1 as typeof var1 & { method_542: (arg0: boolean) => void }).method_542(false);
            } else {
                (var1 as typeof var1 & { method_542: (arg0: boolean) => void }).method_542(true);
            }
        }
    }
};

// 854 obf: bootstrap.bsc.aj
const method_4478 = (): void => {
    const var1 = field_5103!.method_1148();
    for (
        let var2 = (field_5089 as typeof field_5089 & { method_517: () => unknown }).method_517();
        var2 !== undefined;
        var2 = (field_5089 as typeof field_5089 & { method_518: () => unknown }).method_518()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_5103!.method_1149 as (arg0: typeof var3) => { field_1081: number; field_1083: number; field_1082: Packet; field_1168: number; field_1169: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_537: (arg0: unknown) => void }).method_537(
                (
                    (
                        field_5103!.method_1149 as (arg0: typeof var3) => {
                            field_1081: number;
                            field_1083: number;
                            field_1082: Packet;
                            field_1168: number;
                            field_1169: number;
                        }
                    )(var3) as {
                        field_1168: unknown;
                    }
                ).field_1168
            );
            (var2 as typeof var2 & { method_541: (arg0: unknown) => void }).method_541(
                (
                    (
                        field_5103!.method_1149 as (arg0: typeof var3) => {
                            field_1081: number;
                            field_1083: number;
                            field_1082: Packet;
                            field_1168: number;
                            field_1169: number;
                        }
                    )(var3) as {
                        field_1169: unknown;
                    }
                ).field_1169
            );
        }
    }
    (field_5089 as typeof field_5089 & { method_547: () => void }).method_547();
    if (field_5093 === undefined) {
        field_5114 = new Array<number>(var1);
        field_5115 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_5114[var4] = field_5110;
            field_5115[var4] = null;
        }
        field_5091 = new Js5MemoryCache({
            cacheSize: field_5082,
            field_1197: field_5083
        });
        field_5092 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_1197: field_5083
        });
        field_5094 = new Array<number[]>((field_5089 as typeof field_5089 & { method_545: () => number }).method_545() + 1);
        for (let var5 = 0; var5 < field_5094.length; var5++) {
            (field_5094[var5] as number[] | Record<number, number>) = {};
        }
        field_5096 = new Array<
            {
                messageType: number;
                field_1147: number;
                field_587: number;
                field_1183: unknown;
                field_1184: unknown;
                field_1185: boolean;
                field_1341: number | undefined;
                field_1148: boolean;
                field_1342: boolean;
                field_1186: unknown;
                field_1187: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_5094.length);
        for (let var6 = 0; var6 < field_5094.length; var6++) {
            (field_5096[var6] as
                | {
                      messageType: number;
                      field_1147: number;
                      field_587: number;
                      field_1183: unknown;
                      field_1184: unknown;
                      field_1185: boolean;
                      field_1341: number | undefined;
                      field_1148: boolean;
                      field_1342: boolean;
                      field_1186: unknown;
                      field_1187: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_1147: number;
                          field_587: number;
                          field_1183: unknown;
                          field_1184: unknown;
                          field_1185: boolean;
                          field_1341: number | undefined;
                          field_1148: boolean;
                          field_1342: boolean;
                          field_1186: unknown;
                          field_1187: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
        let var7: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var7 = new FileSystemFileAPI(field_5088 as string | undefined, GameShell.method_1219().method_1184());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var7 = new IndexedDBFileAPI(field_5088, field_5081);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var7 = new WebSQLFileAPI(field_5088, GameShell.method_1219().method_1184());
        } else {
            throw new Error('1765 ');
        }

        field_5093 = (
            Js5DiskCache as ((arg0: { field_1336: unknown; field_1337: unknown; field_1338: {} }) => {
                method_1021: () => string;
                method_1161: (
                    arg0: { getID: () => number; method_535: () => unknown; method_532: () => unknown },
                    arg1: number,
                    arg2: { method_1007: () => number }
                ) => void;
                method_547: () => void;
                ready: () => boolean;
                service: () => undefined;
                method_1158: (
                    arg0: { getID: () => number; method_535: () => unknown; method_532: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1223: (
                    arg0: { getID: () => number; method_535: () => unknown; method_532: () => unknown },
                    arg1: number,
                    arg2: { method_1010: (arg0: number) => unknown; method_1011: (arg0: number) => unknown; method_1007: () => number }
                ) => number;
                method_1224: (
                    arg0: { getID: () => number; method_535: () => unknown; method_532: () => unknown },
                    arg1: number,
                    arg2: { method_1010: (arg0: number) => number; method_1011: (arg0: number) => number; method_1007: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_535: () => unknown; method_532: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_535: () => unknown; method_532: () => unknown }, arg1: number) => void
                ) => undefined;
                method_1162: () => void;
                method_13: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1336: var7,
            field_1337: field_5090,
            field_1338: field_5089
        });
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_5115![var8] !== null) {
                const var9 = field_5103!.method_1149(var8);
                if (field_5115![var8]!.method_1005() !== var9.field_1083 || field_5115![var8]!.method_1009() !== var9.field_1081) {
                    field_5115![var8] = null;
                    field_5114![var8] = field_5110;
                }
            }
        }
        method_4471();
    }
    field_5105 = null;
    field_5104 = false;
};

// 854 obf: bootstrap.bsc.D
const method_4479 = function method_4492(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1766 ', arguments);
};

// 854 obf: bootstrap.bsc.o
const method_4480 = (arg0: class_45): void => {
    if ((field_5089 as typeof field_5089 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1767 ');
    }
};

// 854 obf: bootstrap.bsc.ac
const method_4481 = (arg0: class_45) => {
    if (arg0.method_535() === undefined) {
        return field_5091;
    } else {
        return field_5092;
    }
};

// 854 obf: bootstrap.bsc.n
method_4471 = Js5ResourceProvider.method_547;

// 854 obf: bootstrap.bsc.al
const method_4482 = Js5ResourceProvider.method_401;

// 854 obf: bootstrap.bsc.ah
const method_4483 = Js5ResourceProvider.method_589;

// 854 obf: bootstrap.bsc.ae
const method_4484 = Js5ResourceProvider.method_402;

// 854 obf: bootstrap.bsc.aa
const method_4485 = Js5ResourceProvider.getFile;

// 854 obf: bootstrap.bsc.s
const method_4486 = (arg0: class_45, arg1: number, arg2: { data: ArrayBuffer; version: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_5109) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 854 obf: bootstrap.data
                data: ArrayBuffer;
                // 854 obf: bootstrap.version
                version: unknown;
                // 854 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_5109) {
                const var5 = field_5103!.method_1149(var2);
                field_5115![var2] = new Js5Index({
                    field_1081: var5.field_1081,
                    field_1082: var5.field_1082,
                    field_1083: var5.field_1083,
                    packet: Packet(undefined, var4.data)
                });
                field_5114![var2] = field_5113;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 854 obf: bootstrap.data
            data: ArrayBuffer;
            // 854 obf: bootstrap.version
            version: unknown;
            // 854 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_5109) {
            continue;
        }

        const var8 = field_5115![var2];
        method_4481(arg0).method_1158(var2, var6, var7.version, var7.crc, var7.data);
    }
    field_5095[field_5094[var2][arg1]]--;
    delete field_5094[var2][arg1];
};

// 854 obf: bootstrap.bsc.M
const method_4487 = (
    arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_5109) {
        field_5114![var1] = field_5112;
        field_5086!.postMessage({
            messageType: Js5WorkerMessageType.field_1173,
            field_1147: var1,
            field_1081: field_5103!.method_1149(var1).field_1081
        });
    }
    field_5095[field_5094[var1][arg1]]--;
    delete field_5094[var1][arg1];
};

// 854 obf: bootstrap.bsc.y
method_4472 = (arg0, arg1: number, arg2?: number) => {
    if (!method_4474()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_1008: (arg0?: number) => number; method_1010: (arg0?: number) => number; method_1011: (arg0?: number) => number }
        | null;
    if (arg1 === field_5109) {
        var2 = {
            // 854 obf: bootstrap.bsc._nie
            method_1008(arg0?: unknown): number {
                return 1;
            },

            // 854 obf: bootstrap.bsc._nii
            method_1010(arg0?: unknown) {
                return field_5103!.method_1149(var1).field_1081;
            },

            // 854 obf: bootstrap.bsc._nik
            method_1011(arg0?: unknown) {
                return field_5103!.method_1149(var1).field_1083;
            }
        };
    } else {
        var2 = field_5115![var1];
    }
    const var3 = (
        field_5093.method_1223 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5093.method_1223
    )(arg0, arg1, var2);
    if (var3 === Js5CacheStatus.field_1332) {
        return false;
    } else if (var3 === Js5CacheStatus.field_1333) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_5095[var6];
    }
    if (var5 >= field_5079) {
        return;
    }
    if (field_5094[var1][arg1] !== undefined) {
        return true;
    }
    field_5094[var1][arg1] = var4;
    field_5095[var4]++;
    if (arg1 === field_5109) {
        field_5114![var1] = field_5111;
    }
    (
        field_5093.method_1224 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4486,
            arg4: typeof method_4487
        ) => ReturnType<typeof field_5093.method_1224>) &
            typeof field_5093.method_1224
    )(arg0, arg1, var2, method_4486, method_4487);
    return true;
};

// 854 obf: bootstrap.bsc.Z
method_4473 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_5098 >= field_5080) {
        return;
    }
    if (arg0.method_534() && !arg0.method_543()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_5096[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1342) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_5115![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_1174,
        field_1147: var2,
        field_587: arg1,
        field_1183: field_5115![var2]!.method_1008(arg1),
        field_1184: arg0.method_533(),
        field_1185: arg0.method_534() === true,
        field_1341: arg0.method_534() === true ? arg2 : undefined,
        field_1148: arg4 ?? true,
        field_1342: false,
        field_1186: var4!.method_1010(arg1),
        field_1187: var4!.method_1011(arg1)
    };
    (field_5097.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_5097.add)(var5, field_5099 - var1);
    (field_5096[var2][arg1] as
        | {
              messageType: number;
              field_1147: number;
              field_587: number;
              field_1183: unknown;
              field_1184: unknown;
              field_1185: boolean;
              field_1341: number | undefined;
              field_1148: boolean;
              field_1342: boolean;
              field_1186: unknown;
              field_1187: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_1147: number;
              field_587: number;
              field_1183: number;
              field_1184: unknown;
              field_1185: boolean;
              field_1341: number | undefined;
              field_1148: boolean;
              field_1342: boolean;
              field_1186: number;
              field_1187: number;
          }) = var5;
};

// 854 obf: bootstrap.bsc.t
const method_4488 = Js5ResourceProvider.service;

// 854 obf: bootstrap.bsc.V
const method_4489 = Js5ResourceProvider.method_1233;

// 854 obf: bootstrap.bsc.T
method_4474 = Js5ResourceProvider.method_1234;

// 854 obf: bootstrap.bsc.S
const method_4490 = Js5ResourceProvider.method_1235;

// 854 obf: bootstrap.bsc.Q
const method_4491 = Js5ResourceProvider.method_1236;

import type { class_108 } from '../unidentified/class_108';
import type { class_27 } from '../unidentified/class_27';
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
import { class_121 } from '../unidentified/class_121';
import { class_33 } from '../unidentified/class_33';
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 831 obf: bootstrap.yk.Y
let method_4588: () => void;
// 831 obf: bootstrap.yk.v
let method_4589: (arg0: class_108, arg1: number, arg2?: number) => boolean | undefined;
// 831 obf: bootstrap.yk.ac
let method_4590: (arg0: class_108, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;
// 831 obf: bootstrap.yk.A
let method_4591: () => boolean;

// Candidate method: _uap = indexReady
// Candidate method: _uau = fileReady

// 831 obf: bootstrap.yk.aj
const field_5387 = false;
// 831 obf: bootstrap.yk.k
const field_5388 = false;
// 831 obf: bootstrap.yk.V
const field_5389 = 9999;
// 831 obf: bootstrap.yk.Z
const field_5390 = 100;
// 831 obf: bootstrap.yk.d
const field_5391 = 'js5';
// 831 obf: bootstrap.yk.ah
const field_5392 = 67108864;
// 831 obf: bootstrap.yk.U
const field_5393 = 1024;
// 831 obf: bootstrap.yk.r
const field_5394 = 10;
// 831 obf: bootstrap.yk.t
let field_5395 = 0;
// 831 obf: bootstrap.yk.g
let field_5396: ReturnType<typeof class_33.method_1437> | null = null;
// 831 obf: bootstrap.yk.K
let field_5397 = 0;

// 831 obf: bootstrap.yk.T
let field_5398: unknown;

// 831 obf: bootstrap.yk.W
let field_5399 = {};
// 831 obf: bootstrap.yk.ad
let field_5400: unknown;
// 831 obf: bootstrap.yk.L
let field_5401: Js5MemoryCache;
// 831 obf: bootstrap.yk.ag
let field_5402: Js5MemoryCache;
// 831 obf: bootstrap.yk.y
let field_5403: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 831 obf: bootstrap.yk.ai
let field_5404: number[][];
// 831 obf: bootstrap.yk.C
const field_5405: Record<number, number> = {};
// 831 obf: bootstrap.yk.h
let field_5406: {
    messageType: number;
    field_1613: number;
    field_1267: number;
    field_1779: unknown;
    field_1780: boolean;
    field_1781: boolean;
    field_1907: number | undefined;
    field_1614: boolean;
    field_1908: boolean;
    field_1623: unknown;
    field_1622: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 831 obf: bootstrap.yk.al
const field_5407 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_5390);
// 831 obf: bootstrap.yk.X
let field_5408 = 0;
// 831 obf: bootstrap.yk.am
let field_5409 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_5405[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_5407 as typeof field_5407 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_5390
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_5409) {
        field_5409 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 831 obf: bootstrap.yk.z
let field_5410 = 'Disconnected';

// 831 obf: bootstrap.yk.u
let field_5412 = false;
// 831 obf: bootstrap.yk.s
let field_5413: class_121 | null = null;
// 831 obf: bootstrap.yk.J
let field_5414 = false;
// 831 obf: bootstrap.yk.j
let field_5415: class_121 | null = null;
// 831 obf: bootstrap.yk.F
let field_5416 = false;
// 831 obf: bootstrap.yk.e
let field_5417 = 0;
// 831 obf: bootstrap.yk.x
let field_5418: unknown;

// 831 obf: bootstrap.yk.aa
// 831 obf: bootstrap.yk
export class Js5ResourceProvider {
    private constructor() {}

    // 831 obf: bootstrap.yk._uaf
    static method_1438(): number {
        return field_5397;
    }

    // 831 obf: bootstrap.yk._uah
    static method_1439(): unknown {
        return field_5398;
    }

    // 831 obf: bootstrap.yk._duf
    static method_1147(): string {
        return (
            field_5410 +
            (field_5403 === undefined
                ? ''
                : ', ' + field_5403.method_1147() + ', ' + field_5401.method_1147() + ', ' + field_5402.method_1147())
        );
    }

    // 831 obf: bootstrap.yk._uai
    static readonly field_1906: number = Js5DiskCache.field_1553;

    // 831 obf: bootstrap.yk._bg
    static method_21(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_27,
        arg7?: unknown
    ): void {
        field_5398 = arg0;
        field_5399 = arg6;
        if (arg7 === undefined) {
            throw new Error('761 ');
        }
        field_5400 = arg7;
        field_5396 = class_33.method_1437();
        field_5396.postMessage =
            (
                field_5396 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_1776: unknown;
                                  field_1610: unknown;
                                  field_1611: unknown;
                                  field_1777: unknown;
                                  field_1778: number;
                              }
                            | { messageType: number; field_1776: unknown; field_1610: unknown }
                            | { messageType: number; field_1613: number; field_1711: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_847: unknown;
                                  field_1908: boolean;
                                  field_1613: number;
                                  field_1267: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_5396.postMessage;
        field_5396.onmessage = method_4592;
        field_5396.onerror = method_4596;
        field_5416 = arg2 !== undefined;
        field_5396.postMessage({
            messageType: Js5WorkerMessageType.field_1764,
            field_1776: arg1,
            field_1610: arg2,
            field_1611: arg3,
            field_1777: arg4,
            field_1778: arg5
        });
    }

    // 831 obf: bootstrap.yk._uao
    static method_1440(arg0: unknown, arg1?: unknown): void {
        field_5416 = arg1 !== undefined;
        field_5396!.postMessage({
            messageType: Js5WorkerMessageType.field_1769,
            field_1776: arg0,
            field_1610: arg1
        });
    }

    // 831 obf: bootstrap.yk._lml
    static method_475(): void {
        if (field_5403 !== undefined) {
            field_5403.method_475();
        }
    }

    // 831 obf: bootstrap.yk._uap
    static method_667(arg0?: class_108): boolean {
        if (field_5413 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4597(arg0);
            const var1 = arg0.getID();
            if (field_5425![var1] !== null) {
                return true;
            } else {
                const var2 = field_5424![var1];
                if (var2 === field_5420 || var2 === field_5421) {
                    const var3 = method_4589(arg0, field_5419, Priority.HIGH);
                    if (!var3) {
                        field_5424![var1] = field_5422;
                        field_5396!.postMessage({
                            messageType: Js5WorkerMessageType.field_1771,
                            field_1613: var1,
                            field_1711: field_5413.method_1280(var1).field_1711
                        });
                    }
                }
                return false;
            }
        }
    }

    // 831 obf: bootstrap.yk._qhg
    static method_669(arg0: class_108): Js5Index | null {
        if (!method_4599(arg0)) {
            return null;
        } else {
            return field_5425![arg0.getID()];
        }
    }

    // 831 obf: bootstrap.yk._uaq
    static method_1441(): class_121 | null {
        return field_5413;
    }

    // 831 obf: bootstrap.yk._uau
    static method_834(arg0: class_108, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4599(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_5425![var1];
        if (!var2!.method_1256(arg1)) {
            return undefined;
        }
        if (!var2!.method_1257(arg1, arg2)) {
            return undefined;
        }
        if ((method_4598(arg0).method_1196 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_1196)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4589(arg0, arg1, arg3)) {
            return false;
        }
        method_4590(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 831 obf: bootstrap.yk._uav
    static method_1442(arg0: class_108, arg1: number): boolean | null | undefined {
        if (!method_4599(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5425![var1];
        if (!var2!.method_1256(arg1)) {
            return undefined;
        }
        if (!method_4591()) {
            return null;
        }
        const var3 = (
            field_5403.method_1154 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5403.method_1154
        )(arg0, arg1, var2);
        if (var3 === Js5CacheStatus.field_1547) {
            return null;
        }
        if (var3 === Js5CacheStatus.field_1545) {
            return true;
        }
        if (method_4589(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4590(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 831 obf: bootstrap.yk._uaw
    static method_668(arg0: class_108, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4600(arg0, arg1, 0, arg2, arg3);
    }

    // 831 obf: bootstrap.yk.getFile
    static getFile(arg0: class_108, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4599(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5425![var1];
        if (!var2!.method_1256(arg1)) {
            return undefined;
        }
        if (!var2!.method_1257(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4598(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_1050) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_1051 || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('762 ');
            }
        }
        if (method_4589(arg0, arg1, arg4)) {
            return null;
        }
        method_4590(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 831 obf: bootstrap.yk._pz
    static service(): void {
        if (field_5418 !== undefined) {
            throw field_5418;
        }
        field_5395++;
        if (field_5413 === null && !field_5412) {
            field_5412 = true;
            field_5396!.postMessage({ messageType: Js5WorkerMessageType.field_1770 });
        }
        if (field_5416 && field_5413 !== null && field_5415 === null && !field_5414) {
            field_5414 = true;
            field_5396!.postMessage({ messageType: Js5WorkerMessageType.field_1773 });
        }
        if (field_5403 !== undefined) {
            field_5403.service();
            field_5401.service();
        }
        if (field_5407.method_155() > 0) {
            while (true) {
                const var1 = field_5407.getFirst();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_5408 < field_5390) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_847: unknown }).field_847;
                    delete (var1 as { unlink: unknown }).unlink;
                    (var1 as { field_1908: boolean }).field_1908 = true;
                    field_5408++;
                    field_5396!.postMessage(var1);
                } else {
                    delete field_5406[(var1 as { field_1613: number }).field_1613][(var1 as { field_1267: number }).field_1267];
                }
            }
        }
    }

    // 831 obf: bootstrap.yk._ubc
    static method_1443(): void {
        field_5413 = null;
        field_5412 = false;
    }

    // 831 obf: bootstrap.yk._ubd
    static method_1444(): void {
        field_5415 = null;
        field_5414 = false;
    }

    // 831 obf: bootstrap.yk._ube
    static method_1445(): void {
        field_5401.method_1156();
        field_5402.method_1156();
        field_5403.method_1156();
    }

    // 831 obf: bootstrap.yk._ubf
    static method_1446(): boolean {
        if (field_5403 === undefined) {
            return false;
        } else {
            return field_5403.ready();
        }
    }

    // 831 obf: bootstrap.yk._hdy
    static method_1447(): void {
        field_5396!.postMessage({ messageType: Js5WorkerMessageType.field_1766 });
    }

    // 831 obf: bootstrap.yk._hdz
    static method_1448(): void {
        field_5396!.postMessage({ messageType: Js5WorkerMessageType.field_1767 });
    }

    // 831 obf: bootstrap.yk._heb
    static method_33(): void {
        field_5403.method_33();
    }

    // 831 obf: bootstrap.yk._jxq
    static resetPool(): void {
        if (field_5403 !== undefined) {
            field_5403.resetPool();
        }
    }
}

// 831 obf: bootstrap.yk.S
const field_5419 = Js5ResourceProvider.field_1906;
// 831 obf: bootstrap.yk.O
const field_5420 = 0;
// 831 obf: bootstrap.yk.c
const field_5421 = 1;
// 831 obf: bootstrap.yk.N
const field_5422 = 2;
// 831 obf: bootstrap.yk.R
const field_5423 = 3;
// 831 obf: bootstrap.yk.i
let field_5424: number[] | null = null;
// 831 obf: bootstrap.yk.G
let field_5425: (Js5Index | null)[] | null = null;

// 831 obf: bootstrap.yk.H
const method_4592 = (arg0: {
    // 831 obf: bootstrap.data
    data: {
        field_1613: number;
        field_1267: number;
        messageType: number;
        field_1785: unknown[];
        field_1783: unknown;
        field_1614: boolean;
        available: number;
        field_1786: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_1784: ArrayBuffer;
        field_1782: ArrayBuffer;
        field_1787: number;
    };
}): void => {
    try {
        const var1 = arg0.data;
        const var2 = var1.messageType;
        if (var2 === Js5WorkerMessageType.field_1772) {
            if (var1.field_1785 !== null) {
                const var3 = var1.field_1613;
                const var4 = var1.field_1267;
                const var5 = var1.field_1785[0];
                const var6 = field_5425![var3];
                if (var1.field_1783 !== var6!.method_1157(var4)) {
                    throw new Error('755 ' + var1.field_1613 + '755 ' + var1.field_1267);
                }
                const var7 = (field_5399 as typeof field_5399 & { getByID: (arg0: number) => unknown }).getByID(var3);
                if (var1.field_1614 === true) {
                    (method_4598 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4598)(var7).method_1153(
                        var3,
                        var4,
                        var6!.method_1158(var4),
                        var1.field_1783,
                        var5 as ArrayBuffer
                    );
                }
                (
                    field_5403.method_1153 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                        typeof field_5403.method_1153
                )(var7, var4, var5, var6!.method_1157(var4), var6!.method_1158(var4));
            }
            field_5408--;
            delete field_5406[arg0.data.field_1613][arg0.data.field_1267];
        } else if (var2 === Js5WorkerMessageType.field_1765) {
            if (var1.available !== -1) {
                field_5410 = Math.floor(var1.field_1786.totalBytesRead / 1024) + 'KB Read';
            } else {
                field_5410 = 'Disconnected';
            }
            {
                const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
                const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
                const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
                if (var8 !== null && var9 !== null && var10 !== null) {
                    (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                    (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                    if (var1.available !== -1) {
                        let var11 = Math.floor(var1.field_1786.totalBytesRead / 1024) + 'KB Read';
                        var11 += ' ' + field_5405[Priority.HIGH] + ',' + field_5405[Priority.LOW];
                        (var10 as typeof var10 & { textContent: string }).textContent = var11;
                    } else {
                        (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                    }
                }
            }
        } else if (var2 === Js5WorkerMessageType.LOG) {
            console.log(var1.logMessage);
        } else if (var2 === Js5WorkerMessageType.field_1771) {
            if (var1.field_1784 !== null) {
                const var12 = field_5413!.method_1280(var1.field_1613);
                if (var1.field_1783 !== var12.field_1711) {
                    throw new Error('756 ' + var1.field_1613);
                }
                field_5425![var1.field_1613] = new Js5Index({
                    field_1711: var12.field_1711,
                    field_1712: var12.field_1712,
                    field_1713: var12.field_1713,
                    packet: new Packet(undefined, var1.field_1784)
                });
                (
                    field_5403.method_1153 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                        typeof field_5403.method_1153
                )(
                    (field_5399 as typeof field_5399 & { getByID: (arg0: number) => unknown }).getByID(var1.field_1613),
                    field_5419,
                    var1.field_1784,
                    var12.field_1711,
                    var12.field_1713
                );
                field_5424![var1.field_1613] = field_5423;
            } else {
                field_5424![var1.field_1613] = field_5420;
            }
        } else if (var2 === Js5WorkerMessageType.field_1770) {
            if (var1.field_1782 !== null) {
                field_5413 = new class_121({
                    field_1736: null,
                    field_1737: null,
                    packet: new Packet(undefined, var1.field_1782)
                });
                try {
                    method_4595();
                } catch ($ex) {
                    if (++field_5417 === field_5394) {
                        throw $ex;
                    }
                    field_5413 = null;
                    field_5412 = false;
                }
            } else {
                field_5412 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1773) {
            if (var1.field_1782 !== null) {
                field_5415 = new class_121({
                    field_1736: null,
                    field_1737: null,
                    packet: new Packet(undefined, var1.field_1782)
                });
                try {
                    method_4593();
                } catch ($ex_2) {
                    if (++field_5417 === field_5394) {
                        throw $ex_2;
                    }
                    field_5415 = null;
                    field_5414 = false;
                }
            } else {
                field_5414 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1768) {
            field_5397 = var1.field_1787;
        } else {
            throw new Error('757 ' + var2);
        }
    } catch ($ex_3) {
        field_5418 = $ex_3;
    }
};

// 831 obf: bootstrap.yk.E
const method_4593 = (): void => {
    method_4594();
};

// 831 obf: bootstrap.yk.o
const method_4594 = (): void => {
    for (
        let var1 = (field_5399 as typeof field_5399 & { getFirst: () => unknown }).getFirst();
        var1 !== undefined;
        var1 = (field_5399 as typeof field_5399 & { getNext: () => unknown }).getNext()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_462: () => unknown }).method_462() && (field_5415!.method_1280 as (arg0: typeof var2) => { field_1711: number; field_1713: number; field_1712: Packet; field_1738: number; field_1739: number; })(var2) !== undefined && (field_5413!.method_1280 as (arg0: typeof var2) => { field_1711: number; field_1713: number; field_1712: Packet; field_1738: number; field_1739: number; })(var2) !== undefined) {
            const var3 = (
                field_5413!.method_1280 as (arg0: typeof var2) => {
                    field_1711: number;
                    field_1713: number;
                    field_1712: Packet;
                    field_1738: number;
                    field_1739: number;
                }
            )(var2);
            const var4 = (
                field_5415!.method_1280 as (arg0: typeof var2) => {
                    field_1711: number;
                    field_1713: number;
                    field_1712: Packet;
                    field_1738: number;
                    field_1739: number;
                }
            )(var2);
            if (var3.field_1711 !== var4.field_1711 || var3.field_1713 !== var4.field_1713) {
                (var1 as typeof var1 & { method_470: (arg0: boolean) => void }).method_470(false);
            } else {
                (var1 as typeof var1 & { method_470: (arg0: boolean) => void }).method_470(true);
            }
        }
    }
};

// 831 obf: bootstrap.yk.ak
const method_4595 = (): void => {
    const var1 = field_5413!.method_1279();
    for (
        let var2 = (field_5399 as typeof field_5399 & { getFirst: () => unknown }).getFirst();
        var2 !== undefined;
        var2 = (field_5399 as typeof field_5399 & { getNext: () => unknown }).getNext()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_5413!.method_1280 as (arg0: typeof var3) => { field_1711: number; field_1713: number; field_1712: Packet; field_1738: number; field_1739: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_465: (arg0: unknown) => void }).method_465(
                (
                    (
                        field_5413!.method_1280 as (arg0: typeof var3) => {
                            field_1711: number;
                            field_1713: number;
                            field_1712: Packet;
                            field_1738: number;
                            field_1739: number;
                        }
                    )(var3) as {
                        field_1738: unknown;
                    }
                ).field_1738
            );
            (var2 as typeof var2 & { method_469: (arg0: unknown) => void }).method_469(
                (
                    (
                        field_5413!.method_1280 as (arg0: typeof var3) => {
                            field_1711: number;
                            field_1713: number;
                            field_1712: Packet;
                            field_1738: number;
                            field_1739: number;
                        }
                    )(var3) as {
                        field_1739: unknown;
                    }
                ).field_1739
            );
        }
    }
    (field_5399 as typeof field_5399 & { method_475: () => void }).method_475();
    if (field_5403 === undefined) {
        field_5424 = new Array<number>(var1);
        field_5425 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_5424[var4] = field_5420;
            field_5425[var4] = null;
        }
        field_5401 = new Js5MemoryCache({
            cacheSize: field_5392,
            field_1620: field_5393
        });
        field_5402 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_1620: field_5393
        });
        field_5404 = new Array<number[]>((field_5399 as typeof field_5399 & { method_473: () => number }).method_473() + 1);
        for (let var5 = 0; var5 < field_5404.length; var5++) {
            (field_5404[var5] as number[] | Record<number, number>) = {};
        }
        field_5406 = new Array<
            {
                messageType: number;
                field_1613: number;
                field_1267: number;
                field_1779: unknown;
                field_1780: boolean;
                field_1781: boolean;
                field_1907: number | undefined;
                field_1614: boolean;
                field_1908: boolean;
                field_1623: unknown;
                field_1622: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_5404.length);
        for (let var6 = 0; var6 < field_5404.length; var6++) {
            (field_5406[var6] as
                | {
                      messageType: number;
                      field_1613: number;
                      field_1267: number;
                      field_1779: unknown;
                      field_1780: boolean;
                      field_1781: boolean;
                      field_1907: number | undefined;
                      field_1614: boolean;
                      field_1908: boolean;
                      field_1623: unknown;
                      field_1622: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_1613: number;
                          field_1267: number;
                          field_1779: unknown;
                          field_1780: boolean;
                          field_1781: boolean;
                          field_1907: number | undefined;
                          field_1614: boolean;
                          field_1908: boolean;
                          field_1623: unknown;
                          field_1622: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
        let var7: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var7 = new FileSystemFileAPI(field_5398 as string | undefined, GameShell.method_138().method_70());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var7 = new IndexedDBFileAPI(field_5398, field_5391);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var7 = new WebSQLFileAPI(field_5398, GameShell.method_138().method_70());
        } else {
            throw new Error('758 ');
        }

        field_5403 = (
            Js5DiskCache as ((arg0: { field_1550: unknown; field_1551: unknown; field_1552: {} }) => {
                method_1147: () => string;
                method_1152: (
                    arg0: { getID: () => number; method_463: () => unknown; method_460: () => unknown },
                    arg1: number,
                    arg2: { method_1151: () => number }
                ) => void;
                method_475: () => void;
                ready: () => boolean;
                service: () => undefined;
                method_1153: (
                    arg0: { getID: () => number; method_463: () => unknown; method_460: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1154: (
                    arg0: { getID: () => number; method_463: () => unknown; method_460: () => unknown },
                    arg1: number,
                    arg2: { method_1157: (arg0: number) => unknown; method_1158: (arg0: number) => unknown; method_1151: () => number }
                ) => number;
                method_1155: (
                    arg0: { getID: () => number; method_463: () => unknown; method_460: () => unknown },
                    arg1: number,
                    arg2: { method_1157: (arg0: number) => number; method_1158: (arg0: number) => number; method_1151: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_463: () => unknown; method_460: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_463: () => unknown; method_460: () => unknown }, arg1: number) => void
                ) => undefined;
                method_1156: () => void;
                method_33: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1550: var7,
            field_1551: field_5400,
            field_1552: field_5399
        });
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_5425![var8] !== null) {
                const var9 = field_5413!.method_1280(var8);
                if (field_5425![var8]!.method_1249() !== var9.field_1713 || field_5425![var8]!.method_1250() !== var9.field_1711) {
                    field_5425![var8] = null;
                    field_5424![var8] = field_5420;
                }
            }
        }
        method_4588();
    }
    field_5415 = null;
    field_5414 = false;
};

// 831 obf: bootstrap.yk.D
const method_4596 = function method_4609(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('759 ', arguments);
};

// 831 obf: bootstrap.yk.m
const method_4597 = (arg0: class_108): void => {
    if ((field_5399 as typeof field_5399 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('760 ');
    }
};

// 831 obf: bootstrap.yk.af
const method_4598 = (arg0: class_108) => {
    if (arg0.method_463() === undefined) {
        return field_5401;
    } else {
        return field_5402;
    }
};

// 831 obf: bootstrap.yk.Y
method_4588 = Js5ResourceProvider.method_475;

// 831 obf: bootstrap.yk.P
const method_4599 = Js5ResourceProvider.method_667;

// 831 obf: bootstrap.yk.M
const method_4600 = Js5ResourceProvider.method_834;

// 831 obf: bootstrap.yk.I
const method_4601 = Js5ResourceProvider.method_668;

// 831 obf: bootstrap.yk.ae
const method_4602 = Js5ResourceProvider.getFile;

// 831 obf: bootstrap.yk.q
const method_4603 = (arg0: class_108, arg1: number, arg2: { data: ArrayBuffer; version: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_5419) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 831 obf: bootstrap.data
                data: ArrayBuffer;
                // 831 obf: bootstrap.version
                version: unknown;
                // 831 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_5419) {
                const var5 = field_5413!.method_1280(var2);
                field_5425![var2] = new Js5Index({
                    field_1711: var5.field_1711,
                    field_1712: var5.field_1712,
                    field_1713: var5.field_1713,
                    packet: new Packet(undefined, var4.data)
                });
                field_5424![var2] = field_5423;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 831 obf: bootstrap.data
            data: ArrayBuffer;
            // 831 obf: bootstrap.version
            version: unknown;
            // 831 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_5419) {
            continue;
        }

        const var8 = field_5425![var2];
        method_4598(arg0).method_1153(var2, var6, var7.version, var7.crc, var7.data);
    }
    field_5405[field_5404[var2][arg1]]--;
    delete field_5404[var2][arg1];
};

// 831 obf: bootstrap.yk.Q
const method_4604 = (
    arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_5419) {
        field_5424![var1] = field_5422;
        field_5396!.postMessage({
            messageType: Js5WorkerMessageType.field_1771,
            field_1613: var1,
            field_1711: field_5413!.method_1280(var1).field_1711
        });
    }
    field_5405[field_5404[var1][arg1]]--;
    delete field_5404[var1][arg1];
};

// 831 obf: bootstrap.yk.v
method_4589 = (arg0, arg1: number, arg2?: number) => {
    if (!method_4591()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_1192: (arg0?: number) => number; method_1157: (arg0?: number) => number; method_1158: (arg0?: number) => number }
        | null;
    if (arg1 === field_5419) {
        var2 = {
            // 831 obf: bootstrap.yk._nje
            method_1192(arg0?: unknown): number {
                return 1;
            },

            // 831 obf: bootstrap.yk._njh
            method_1157(arg0?: unknown) {
                return field_5413!.method_1280(var1).field_1711;
            },

            // 831 obf: bootstrap.yk._nji
            method_1158(arg0?: unknown) {
                return field_5413!.method_1280(var1).field_1713;
            }
        };
    } else {
        var2 = field_5425![var1];
    }
    const var3 = (
        field_5403.method_1154 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5403.method_1154
    )(arg0, arg1, var2);
    if (var3 === Js5CacheStatus.field_1546) {
        return false;
    } else if (var3 === Js5CacheStatus.field_1547) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_5405[var6];
    }
    if (var5 >= field_5389) {
        return;
    }
    if (field_5404[var1][arg1] !== undefined) {
        return true;
    }
    field_5404[var1][arg1] = var4;
    field_5405[var4]++;
    if (arg1 === field_5419) {
        field_5424![var1] = field_5421;
    }
    (
        field_5403.method_1155 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4603,
            arg4: typeof method_4604
        ) => ReturnType<typeof field_5403.method_1155>) &
            typeof field_5403.method_1155
    )(arg0, arg1, var2, method_4603, method_4604);
    return true;
};

// 831 obf: bootstrap.yk.ac
method_4590 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_5408 >= field_5390) {
        return;
    }
    if (arg0.method_462() && !arg0.method_471()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_5406[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1908) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_5425![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_1772,
        field_1613: var2,
        field_1267: arg1,
        field_1779: field_5425![var2]!.method_1192(arg1),
        field_1780: arg0.method_461() === true,
        field_1781: arg0.method_462() === true,
        field_1907: arg0.method_462() === true ? arg2 : undefined,
        field_1614: arg4 ?? true,
        field_1908: false,
        field_1623: var4!.method_1157(arg1),
        field_1622: var4!.method_1158(arg1)
    };
    (field_5407.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_5407.add)(var5, field_5409 - var1);
    (field_5406[var2][arg1] as
        | {
              messageType: number;
              field_1613: number;
              field_1267: number;
              field_1779: unknown;
              field_1780: boolean;
              field_1781: boolean;
              field_1907: number | undefined;
              field_1614: boolean;
              field_1908: boolean;
              field_1623: unknown;
              field_1622: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_1613: number;
              field_1267: number;
              field_1779: number;
              field_1780: boolean;
              field_1781: boolean;
              field_1907: number | undefined;
              field_1614: boolean;
              field_1908: boolean;
              field_1623: number;
              field_1622: number;
          }) = var5;
};

// 831 obf: bootstrap.yk.n
const method_4605 = Js5ResourceProvider.service;

// 831 obf: bootstrap.yk.B
const method_4606 = Js5ResourceProvider.method_1445;

// 831 obf: bootstrap.yk.A
method_4591 = Js5ResourceProvider.method_1446;

// 831 obf: bootstrap.yk.b
const method_4607 = Js5ResourceProvider.method_1447;

// 831 obf: bootstrap.yk.a
const method_4608 = Js5ResourceProvider.method_1448;

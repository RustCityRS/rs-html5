import type { class_61 } from '../unidentified/class_61';
import type { class_65 } from '../unidentified/class_65';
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
import { class_17 } from '../unidentified/class_17';
import { class_50 } from '../unidentified/class_50';
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 855 obf: bootstrap.cbg.i
let method_4601: () => void;
// 855 obf: bootstrap.cbg.x
let method_4602: (arg0: class_65, arg1: number, arg2?: number) => boolean | undefined;
// 855 obf: bootstrap.cbg.Y
let method_4603: (arg0: class_65, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;
// 855 obf: bootstrap.cbg.R
let method_4604: () => boolean;

// Candidate method: _ucr = indexReady
// Candidate method: _ucu = fileReady

// 855 obf: bootstrap.cbg.ai
const field_5459 = false;
// 855 obf: bootstrap.cbg.k
const field_5460 = false;
// 855 obf: bootstrap.cbg.S
const field_5461 = 9999;
// 855 obf: bootstrap.cbg.V
const field_5462 = 100;
// 855 obf: bootstrap.cbg.b
const field_5463 = 'js5';
// 855 obf: bootstrap.cbg.ae
const field_5464 = 67108864;
// 855 obf: bootstrap.cbg.Q
const field_5465 = 1024;
// 855 obf: bootstrap.cbg.r
const field_5466 = 10;
// 855 obf: bootstrap.cbg.o
let field_5467 = 0;
// 855 obf: bootstrap.cbg.d
let field_5468: ReturnType<typeof class_17.method_1571> | null = null;
// 855 obf: bootstrap.cbg.s
let field_5469 = 0;

// 855 obf: bootstrap.cbg.P
let field_5470: unknown;

// 855 obf: bootstrap.cbg.e
let field_5471 = {};
// 855 obf: bootstrap.cbg.ah
let field_5472: unknown;
// 855 obf: bootstrap.cbg.J
let field_5473: Js5MemoryCache;
// 855 obf: bootstrap.cbg.ad
let field_5474: Js5MemoryCache;
// 855 obf: bootstrap.cbg.z
let field_5475: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 855 obf: bootstrap.cbg.ag
let field_5476: number[][];
// 855 obf: bootstrap.cbg.B
const field_5477: Record<number, number> = {};
// 855 obf: bootstrap.cbg.g
let field_5478: {
    messageType: number;
    _or: number;
    field_330: number;
    field_1795: unknown;
    field_1796: unknown;
    field_1797: boolean;
    field_1853: number | undefined;
    field_1724: boolean;
    field_1854: boolean;
    field_1798: unknown;
    field_1799: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 855 obf: bootstrap.cbg.ak
const field_5479 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_5462);
// 855 obf: bootstrap.cbg.U
let field_5480 = 0;
// 855 obf: bootstrap.cbg.al
let field_5481 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_5477[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_5479 as typeof field_5479 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_5462
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_5481) {
        field_5481 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 855 obf: bootstrap.cbg.A
let field_5482 = 'Disconnected';

// 855 obf: bootstrap.cbg.v
let field_5484 = false;
// 855 obf: bootstrap.cbg.t
let field_5485: class_50 | null = null;
// 855 obf: bootstrap.cbg.I
let field_5486 = false;
// 855 obf: bootstrap.cbg.j
let field_5487: class_50 | null = null;
// 855 obf: bootstrap.cbg.E
let field_5488 = false;
// 855 obf: bootstrap.cbg.c
let field_5489 = 0;
// 855 obf: bootstrap.cbg.y
let field_5490: unknown;

// 855 obf: bootstrap.cbg.W
// 855 obf: bootstrap.cbg
export class Js5ResourceProvider {
    private constructor() {}

    // 855 obf: bootstrap.cbg._uci
    static method_1608(): number {
        return field_5469;
    }

    // 855 obf: bootstrap.cbg._uck
    static method_1609(): unknown {
        return field_5470;
    }

    // 855 obf: bootstrap.cbg._dri
    static method_1542(): string {
        return (
            field_5482 +
            (field_5475 === undefined
                ? ''
                : ', ' + field_5475.method_1542() + ', ' + field_5473.method_1542() + ', ' + field_5474.method_1542())
        );
    }

    // 855 obf: bootstrap.cbg._ucm
    static readonly field_1852: number = Js5DiskCache.field_1851;

    // 855 obf: bootstrap.cbg._bg
    static method_1(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_61,
        arg7?: unknown
    ): void {
        field_5470 = arg0;
        field_5471 = arg6;
        if (arg7 === undefined) {
            throw new Error('1559 ');
        }
        field_5472 = arg7;
        field_5468 = class_17.method_1571();
        field_5468.postMessage =
            (
                field_5468 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_1791: unknown;
                                  field_1721: unknown;
                                  field_1722: unknown;
                                  field_1792: unknown;
                                  field_1793: number;
                              }
                            | { messageType: number; field_1791: unknown; field_1721: unknown }
                            | { messageType: number; _or: number; field_1794: unknown }
                            | { messageType: number }
                            | { unlink: () => void; next: unknown; field_791: unknown; field_1854: boolean; _or: number; field_330: number }
                    ) => unknown;
                }
            ).webkitPostMessage || field_5468.postMessage;
        field_5468.onmessage = method_4605;
        field_5468.onerror = method_4609;
        field_5488 = arg2 !== undefined;
        field_5468.postMessage({
            messageType: Js5WorkerMessageType.field_1782,
            field_1791: arg1,
            field_1721: arg2,
            field_1722: arg3,
            field_1792: arg4,
            field_1793: arg5
        });
    }

    // 855 obf: bootstrap.cbg._ucp
    static method_1610(arg0: unknown, arg1?: unknown): void {
        field_5488 = arg1 !== undefined;
        field_5468!.postMessage({
            messageType: Js5WorkerMessageType.field_1786,
            field_1791: arg0,
            field_1721: arg1
        });
    }

    // 855 obf: bootstrap.cbg._lll
    static method_127(): void {
        if (field_5475 !== undefined) {
            field_5475.method_127();
        }
    }

    // 855 obf: bootstrap.cbg._ucr
    static method_153(arg0?: class_65): boolean {
        if (field_5485 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4610(arg0);
            const var1 = arg0.getID();
            if (field_5497![var1] !== null) {
                return true;
            } else {
                const var2 = field_5496![var1];
                if (var2 === field_5492 || var2 === field_5493) {
                    const var3 = method_4602(arg0, field_5491, Priority.HIGH);
                    if (!var3) {
                        field_5496![var1] = field_5494;
                        field_5468!.postMessage({
                            messageType: Js5WorkerMessageType.field_1788,
                            _or: var1,
                            field_1794: field_5485.method_1600(var1).field_1794
                        });
                    }
                }
                return false;
            }
        }
    }

    // 855 obf: bootstrap.cbg._qjd
    static method_155(arg0: class_65): Js5Index | null {
        if (!method_4612(arg0)) {
            return null;
        } else {
            return field_5497![arg0.getID()];
        }
    }

    // 855 obf: bootstrap.cbg._ucs
    static method_1611(): class_50 | null {
        return field_5485;
    }

    // 855 obf: bootstrap.cbg._ucu
    static method_778(arg0: class_65, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4612(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_5497![var1];
        if (!var2!.method_1597(arg1)) {
            return undefined;
        }
        if (!var2!.method_1598(arg1, arg2)) {
            return undefined;
        }
        if ((method_4611(arg0).method_1584 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_1584)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4602(arg0, arg1, arg3)) {
            return false;
        }
        method_4603(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 855 obf: bootstrap.cbg._ucv
    static method_1612(arg0: class_65, arg1: number): boolean | null | undefined {
        if (!method_4612(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5497![var1];
        if (!var2!.method_1597(arg1)) {
            return undefined;
        }
        if (!method_4604()) {
            return null;
        }
        const var3 = (
            field_5475.method_1606 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5475.method_1606
        )(arg0, arg1, var2);
        if (var3 === Js5CacheStatus.field_1847) {
            return null;
        }
        if (var3 === Js5CacheStatus.field_1845) {
            return true;
        }
        if (method_4602(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4603(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 855 obf: bootstrap.cbg._ucw
    static method_154(arg0: class_65, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4613(arg0, arg1, 0, arg2, arg3);
    }

    // 855 obf: bootstrap.cbg.getFile
    static getFile(arg0: class_65, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4612(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5497![var1];
        if (!var2!.method_1597(arg1)) {
            return undefined;
        }
        if (!var2!.method_1598(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4611(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_324) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_325 || arg3 === Js5FetchPriority.COPY) {
                var3 = Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1560 ');
            }
        }
        if (method_4602(arg0, arg1, arg4)) {
            return null;
        }
        method_4603(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 855 obf: bootstrap.cbg._pn
    static service(): void {
        if (field_5490 !== undefined) {
            throw field_5490;
        }
        field_5467++;
        if (field_5485 === null && !field_5484) {
            field_5484 = true;
            field_5468!.postMessage({ messageType: Js5WorkerMessageType.field_1787 });
        }
        if (field_5488 && field_5485 !== null && field_5487 === null && !field_5486) {
            field_5486 = true;
            field_5468!.postMessage({ messageType: Js5WorkerMessageType.field_1790 });
        }
        if (field_5475 !== undefined) {
            field_5475.service();
            field_5473.service();
        }
        if (field_5479.method_449() > 0) {
            while (true) {
                const var1 = field_5479.getFirst();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_5480 < field_5462) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_791: unknown }).field_791;
                    delete (var1 as { unlink: unknown }).unlink;
                    (var1 as { field_1854: boolean }).field_1854 = true;
                    field_5480++;
                    field_5468!.postMessage(var1);
                } else {
                    delete field_5478[(var1 as { _or: number })._or][(var1 as { field_330: number }).field_330];
                }
            }
        }
    }

    // 855 obf: bootstrap.cbg._udc
    static method_1613(): void {
        field_5485 = null;
        field_5484 = false;
    }

    // 855 obf: bootstrap.cbg._ude
    static method_1614(): void {
        field_5487 = null;
        field_5486 = false;
    }

    // 855 obf: bootstrap.cbg._udg
    static method_1615(): void {
        field_5473.method_1586();
        field_5474.method_1586();
        field_5475.method_1586();
    }

    // 855 obf: bootstrap.cbg._udi
    static method_1616(): boolean {
        if (field_5475 === undefined) {
            return false;
        } else {
            return field_5475.ready();
        }
    }

    // 855 obf: bootstrap.cbg._hcg
    static method_1617(): void {
        field_5468!.postMessage({ messageType: Js5WorkerMessageType.field_1783 });
    }

    // 855 obf: bootstrap.cbg._hch
    static method_1618(): void {
        field_5468!.postMessage({ messageType: Js5WorkerMessageType.field_1784 });
    }

    // 855 obf: bootstrap.cbg._hcj
    static method_13(): void {
        field_5475.method_13();
    }

    // 855 obf: bootstrap.cbg._jvq
    static resetPool(): void {
        if (field_5475 !== undefined) {
            field_5475.resetPool();
        }
    }
}

// 855 obf: bootstrap.cbg.am
const field_5491 = Js5ResourceProvider.field_1852;
// 855 obf: bootstrap.cbg.M
const field_5492 = 0;
// 855 obf: bootstrap.cbg.a
const field_5493 = 1;
// 855 obf: bootstrap.cbg.L
const field_5494 = 2;
// 855 obf: bootstrap.cbg.O
const field_5495 = 3;
// 855 obf: bootstrap.cbg.h
let field_5496: number[] | null = null;
// 855 obf: bootstrap.cbg.F
let field_5497: (Js5Index | null)[] | null = null;

// 855 obf: bootstrap.cbg.G
const method_4605 = (arg0: {
    // 855 obf: bootstrap.data
    data: {
        _or: number;
        field_330: number;
        messageType: number;
        field_1803: unknown[];
        field_1801: unknown;
        field_1724: boolean;
        available: number;
        field_1804: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_1802: ArrayBuffer;
        field_1800: ArrayBuffer;
        field_1805: number;
    };
}): void => {
    try {
        const var1 = arg0.data;
        const var2 = var1.messageType;
        if (var2 === Js5WorkerMessageType.field_1789) {
            if (var1.field_1803 !== null) {
                const var3 = var1._or;
                const var4 = var1.field_330;
                const var5 = var1.field_1803[0];
                const var6 = field_5497![var3];
                if (var1.field_1801 !== var6!.method_1578(var4)) {
                    throw new Error('1553 ' + var1._or + '1553 ' + var1.field_330);
                }
                const var7 = (field_5471 as typeof field_5471 & { getByID: (arg0: number) => unknown }).getByID(var3);
                if (var1.field_1724 === true) {
                    (method_4611 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4611)(var7).method_1582(
                        var3,
                        var4,
                        var6!.method_1577(var4),
                        var1.field_1801,
                        var5 as ArrayBuffer
                    );
                }
                (
                    field_5475.method_1582 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                        typeof field_5475.method_1582
                )(var7, var4, var5, var6!.method_1578(var4), var6!.method_1577(var4));
            }
            field_5480--;
            delete field_5478[arg0.data._or][arg0.data.field_330];
        } else if (var2 === Js5WorkerMessageType.field_1234) {
            if (var1.available !== -1) {
                field_5482 = Math.floor(var1.field_1804.totalBytesRead / 1024) + 'KB Read';
            } else {
                field_5482 = 'Disconnected';
            }
            {
                const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
                const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
                const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
                if (var8 !== null && var9 !== null && var10 !== null) {
                    (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                    (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                    if (var1.available !== -1) {
                        let var11 = Math.floor(var1.field_1804.totalBytesRead / 1024) + 'KB Read';
                        var11 += ' ' + field_5477[Priority.HIGH] + ',' + field_5477[Priority.LOW];
                        (var10 as typeof var10 & { textContent: string }).textContent = var11;
                    } else {
                        (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                    }
                }
            }
        } else if (var2 === Js5WorkerMessageType.LOG) {
            console.log(var1.logMessage);
        } else if (var2 === Js5WorkerMessageType.field_1788) {
            if (var1.field_1802 !== null) {
                const var12 = field_5485!.method_1600(var1._or);
                if (var1.field_1801 !== var12.field_1794) {
                    throw new Error('1554 ' + var1._or);
                }
                field_5497![var1._or] = new Js5Index({
                    field_1794: var12.field_1794,
                    field_1822: var12.field_1822,
                    field_1823: var12.field_1823,
                    packet: Packet(undefined, var1.field_1802)
                });
                (
                    field_5475.method_1582 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                        typeof field_5475.method_1582
                )(
                    (field_5471 as typeof field_5471 & { getByID: (arg0: number) => unknown }).getByID(var1._or),
                    field_5491,
                    var1.field_1802,
                    var12.field_1794,
                    var12.field_1823
                );
                field_5496![var1._or] = field_5495;
            } else {
                field_5496![var1._or] = field_5492;
            }
        } else if (var2 === Js5WorkerMessageType.field_1787) {
            if (var1.field_1800 !== null) {
                field_5485 = new class_50({
                    field_1837: null,
                    field_1838: null,
                    packet: Packet(undefined, var1.field_1800)
                });
                try {
                    method_4608();
                } catch ($ex) {
                    if (++field_5489 === field_5466) {
                        throw $ex;
                    }
                    field_5485 = null;
                    field_5484 = false;
                }
            } else {
                field_5484 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1790) {
            if (var1.field_1800 !== null) {
                field_5487 = new class_50({
                    field_1837: null,
                    field_1838: null,
                    packet: Packet(undefined, var1.field_1800)
                });
                try {
                    method_4606();
                } catch ($ex_2) {
                    if (++field_5489 === field_5466) {
                        throw $ex_2;
                    }
                    field_5487 = null;
                    field_5486 = false;
                }
            } else {
                field_5486 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1785) {
            field_5469 = var1.field_1805;
        } else {
            throw new Error('1555 ' + var2);
        }
    } catch ($ex_3) {
        field_5490 = $ex_3;
    }
};

// 855 obf: bootstrap.cbg.D
const method_4606 = (): void => {
    method_4607();
};

// 855 obf: bootstrap.cbg.n
const method_4607 = (): void => {
    for (
        let var1 = (field_5471 as typeof field_5471 & { getFirst: () => unknown }).getFirst();
        var1 !== undefined;
        var1 = (field_5471 as typeof field_5471 & { getNext: () => unknown }).getNext()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_160: () => unknown }).method_160() && (field_5487!.method_1600 as (arg0: typeof var2) => { field_1794: number; field_1823: number; field_1822: Packet; field_1839: number; field_1840: number; })(var2) !== undefined && (field_5485!.method_1600 as (arg0: typeof var2) => { field_1794: number; field_1823: number; field_1822: Packet; field_1839: number; field_1840: number; })(var2) !== undefined) {
            const var3 = (
                field_5485!.method_1600 as (arg0: typeof var2) => {
                    field_1794: number;
                    field_1823: number;
                    field_1822: Packet;
                    field_1839: number;
                    field_1840: number;
                }
            )(var2);
            const var4 = (
                field_5487!.method_1600 as (arg0: typeof var2) => {
                    field_1794: number;
                    field_1823: number;
                    field_1822: Packet;
                    field_1839: number;
                    field_1840: number;
                }
            )(var2);
            if (var3.field_1794 !== var4.field_1794 || var3.field_1823 !== var4.field_1823) {
                (var1 as typeof var1 & { method_166: (arg0: boolean) => void }).method_166(false);
            } else {
                (var1 as typeof var1 & { method_166: (arg0: boolean) => void }).method_166(true);
            }
        }
    }
};

// 855 obf: bootstrap.cbg.aj
const method_4608 = (): void => {
    const var1 = field_5485!.method_1599();
    for (
        let var2 = (field_5471 as typeof field_5471 & { getFirst: () => unknown }).getFirst();
        var2 !== undefined;
        var2 = (field_5471 as typeof field_5471 & { getNext: () => unknown }).getNext()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_5485!.method_1600 as (arg0: typeof var3) => { field_1794: number; field_1823: number; field_1822: Packet; field_1839: number; field_1840: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_163: (arg0: unknown) => void }).method_163(
                (
                    (
                        field_5485!.method_1600 as (arg0: typeof var3) => {
                            field_1794: number;
                            field_1823: number;
                            field_1822: Packet;
                            field_1839: number;
                            field_1840: number;
                        }
                    )(var3) as {
                        field_1839: unknown;
                    }
                ).field_1839
            );
            (var2 as typeof var2 & { method_165: (arg0: unknown) => void }).method_165(
                (
                    (
                        field_5485!.method_1600 as (arg0: typeof var3) => {
                            field_1794: number;
                            field_1823: number;
                            field_1822: Packet;
                            field_1839: number;
                            field_1840: number;
                        }
                    )(var3) as {
                        field_1840: unknown;
                    }
                ).field_1840
            );
        }
    }
    (field_5471 as typeof field_5471 & { method_127: () => void }).method_127();
    if (field_5475 === undefined) {
        field_5496 = new Array<number>(var1);
        field_5497 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_5496[var4] = field_5492;
            field_5497[var4] = null;
        }
        field_5473 = new Js5MemoryCache({
            cacheSize: field_5464,
            field_1817: field_5465
        });
        field_5474 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_1817: field_5465
        });
        field_5476 = new Array<number[]>((field_5471 as typeof field_5471 & { method_125: () => number }).method_125() + 1);
        for (let var5 = 0; var5 < field_5476.length; var5++) {
            (field_5476[var5] as number[] | Record<number, number>) = {};
        }
        field_5478 = new Array<
            {
                messageType: number;
                _or: number;
                field_330: number;
                field_1795: unknown;
                field_1796: unknown;
                field_1797: boolean;
                field_1853: number | undefined;
                field_1724: boolean;
                field_1854: boolean;
                field_1798: unknown;
                field_1799: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_5476.length);
        for (let var6 = 0; var6 < field_5476.length; var6++) {
            (field_5478[var6] as
                | {
                      messageType: number;
                      _or: number;
                      field_330: number;
                      field_1795: unknown;
                      field_1796: unknown;
                      field_1797: boolean;
                      field_1853: number | undefined;
                      field_1724: boolean;
                      field_1854: boolean;
                      field_1798: unknown;
                      field_1799: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          _or: number;
                          field_330: number;
                          field_1795: unknown;
                          field_1796: unknown;
                          field_1797: boolean;
                          field_1853: number | undefined;
                          field_1724: boolean;
                          field_1854: boolean;
                          field_1798: unknown;
                          field_1799: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
        let var7: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var7 = new FileSystemFileAPI(field_5470 as string | undefined, GameShell.method_307().method_256());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var7 = new IndexedDBFileAPI(field_5470, field_5463);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var7 = new WebSQLFileAPI(field_5470, GameShell.method_307().method_256());
        } else {
            throw new Error('1556 ');
        }

        field_5475 = (
            Js5DiskCache as ((arg0: { field_1848: unknown; field_1849: unknown; field_1850: {} }) => {
                method_1542: () => string;
                method_1585: (
                    arg0: { getID: () => number; method_161: () => unknown; method_158: () => unknown },
                    arg1: number,
                    arg2: { method_1591: () => number }
                ) => void;
                method_127: () => void;
                ready: () => boolean;
                service: () => undefined;
                method_1582: (
                    arg0: { getID: () => number; method_161: () => unknown; method_158: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1606: (
                    arg0: { getID: () => number; method_161: () => unknown; method_158: () => unknown },
                    arg1: number,
                    arg2: { method_1578: (arg0: number) => unknown; method_1577: (arg0: number) => unknown; method_1591: () => number }
                ) => number;
                method_1607: (
                    arg0: { getID: () => number; method_161: () => unknown; method_158: () => unknown },
                    arg1: number,
                    arg2: { method_1578: (arg0: number) => number; method_1577: (arg0: number) => number; method_1591: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_161: () => unknown; method_158: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_161: () => unknown; method_158: () => unknown }, arg1: number) => void
                ) => undefined;
                method_1586: () => void;
                method_13: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1848: var7,
            field_1849: field_5472,
            field_1850: field_5471
        });
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_5497![var8] !== null) {
                const var9 = field_5485!.method_1600(var8);
                if (field_5497![var8]!.method_1589() !== var9.field_1823 || field_5497![var8]!.method_1592() !== var9.field_1794) {
                    field_5497![var8] = null;
                    field_5496![var8] = field_5492;
                }
            }
        }
        method_4601();
    }
    field_5487 = null;
    field_5486 = false;
};

// 855 obf: bootstrap.cbg.C
const method_4609 = function method_4622(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1557 ', arguments);
};

// 855 obf: bootstrap.cbg.m
const method_4610 = (arg0: class_65): void => {
    if ((field_5471 as typeof field_5471 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1558 ');
    }
};

// 855 obf: bootstrap.cbg.ab
const method_4611 = (arg0: class_65) => {
    if (arg0.method_161() === undefined) {
        return field_5473;
    } else {
        return field_5474;
    }
};

// 855 obf: bootstrap.cbg.i
method_4601 = Js5ResourceProvider.method_127;

// 855 obf: bootstrap.cbg.af
const method_4612 = Js5ResourceProvider.method_153;

// 855 obf: bootstrap.cbg.ac
const method_4613 = Js5ResourceProvider.method_778;

// 855 obf: bootstrap.cbg.aa
const method_4614 = Js5ResourceProvider.method_154;

// 855 obf: bootstrap.cbg.Z
const method_4615 = Js5ResourceProvider.getFile;

// 855 obf: bootstrap.cbg.q
const method_4616 = (arg0: class_65, arg1: number, arg2: { data: ArrayBuffer; version: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_5491) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 855 obf: bootstrap.data
                data: ArrayBuffer;
                // 855 obf: bootstrap.version
                version: unknown;
                // 855 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_5491) {
                const var5 = field_5485!.method_1600(var2);
                field_5497![var2] = new Js5Index({
                    field_1794: var5.field_1794,
                    field_1822: var5.field_1822,
                    field_1823: var5.field_1823,
                    packet: Packet(undefined, var4.data)
                });
                field_5496![var2] = field_5495;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 855 obf: bootstrap.data
            data: ArrayBuffer;
            // 855 obf: bootstrap.version
            version: unknown;
            // 855 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_5491) {
            continue;
        }

        const var8 = field_5497![var2];
        method_4611(arg0).method_1582(var2, var6, var7.version, var7.crc, var7.data);
    }
    field_5477[field_5476[var2][arg1]]--;
    delete field_5476[var2][arg1];
};

// 855 obf: bootstrap.cbg.N
const method_4617 = (
    arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_5491) {
        field_5496![var1] = field_5494;
        field_5468!.postMessage({
            messageType: Js5WorkerMessageType.field_1788,
            _or: var1,
            field_1794: field_5485!.method_1600(var1).field_1794
        });
    }
    field_5477[field_5476[var1][arg1]]--;
    delete field_5476[var1][arg1];
};

// 855 obf: bootstrap.cbg.x
method_4602 = (arg0, arg1: number, arg2?: number) => {
    if (!method_4604()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_1579: (arg0?: number) => number; method_1578: (arg0?: number) => number; method_1577: (arg0?: number) => number }
        | null;
    if (arg1 === field_5491) {
        var2 = {
            // 855 obf: bootstrap.cbg._nia
            method_1579(arg0?: unknown): number {
                return 1;
            },

            // 855 obf: bootstrap.cbg._nif
            method_1578(arg0?: unknown) {
                return field_5485!.method_1600(var1).field_1794;
            },

            // 855 obf: bootstrap.cbg._nig
            method_1577(arg0?: unknown) {
                return field_5485!.method_1600(var1).field_1823;
            }
        };
    } else {
        var2 = field_5497![var1];
    }
    const var3 = (
        field_5475.method_1606 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5475.method_1606
    )(arg0, arg1, var2);
    if (var3 === Js5CacheStatus.field_1846) {
        return false;
    } else if (var3 === Js5CacheStatus.field_1847) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_5477[var6];
    }
    if (var5 >= field_5461) {
        return;
    }
    if (field_5476[var1][arg1] !== undefined) {
        return true;
    }
    field_5476[var1][arg1] = var4;
    field_5477[var4]++;
    if (arg1 === field_5491) {
        field_5496![var1] = field_5493;
    }
    (
        field_5475.method_1607 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4616,
            arg4: typeof method_4617
        ) => ReturnType<typeof field_5475.method_1607>) &
            typeof field_5475.method_1607
    )(arg0, arg1, var2, method_4616, method_4617);
    return true;
};

// 855 obf: bootstrap.cbg.Y
method_4603 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_5480 >= field_5462) {
        return;
    }
    if (arg0.method_160() && !arg0.method_167()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_5478[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1854) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_5497![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_1789,
        _or: var2,
        field_330: arg1,
        field_1795: field_5497![var2]!.method_1579(arg1),
        field_1796: arg0.method_159(),
        field_1797: arg0.method_160() === true,
        field_1853: arg0.method_160() === true ? arg2 : undefined,
        field_1724: arg4 ?? true,
        field_1854: false,
        field_1798: var4!.method_1578(arg1),
        field_1799: var4!.method_1577(arg1)
    };
    (field_5479.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_5479.add)(var5, field_5481 - var1);
    (field_5478[var2][arg1] as
        | {
              messageType: number;
              _or: number;
              field_330: number;
              field_1795: unknown;
              field_1796: unknown;
              field_1797: boolean;
              field_1853: number | undefined;
              field_1724: boolean;
              field_1854: boolean;
              field_1798: unknown;
              field_1799: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              _or: number;
              field_330: number;
              field_1795: number;
              field_1796: unknown;
              field_1797: boolean;
              field_1853: number | undefined;
              field_1724: boolean;
              field_1854: boolean;
              field_1798: number;
              field_1799: number;
          }) = var5;
};

// 855 obf: bootstrap.cbg.u
const method_4618 = Js5ResourceProvider.service;

// 855 obf: bootstrap.cbg.T
const method_4619 = Js5ResourceProvider.method_1615;

// 855 obf: bootstrap.cbg.R
method_4604 = Js5ResourceProvider.method_1616;

// 855 obf: bootstrap.cbg.K
const method_4620 = Js5ResourceProvider.method_1617;

// 855 obf: bootstrap.cbg.H
const method_4621 = Js5ResourceProvider.method_1618;

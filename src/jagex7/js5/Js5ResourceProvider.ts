import type { class_41 } from '../unidentified/class_41';
import type { class_86 } from '../unidentified/class_86';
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
import { class_67 } from '../unidentified/class_67';
import { class_47 } from '../unidentified/class_47';
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 822 obf: bootstrap.bko.T
let method_4614: () => void;
// 822 obf: bootstrap.bko.u
let method_4615: (arg0: class_86, arg1: number, arg2?: number) => boolean | undefined;
// 822 obf: bootstrap.bko.ab
let method_4616: (arg0: class_86, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;
// 822 obf: bootstrap.bko.s
let method_4617: () => boolean;

// Candidate method: _tql = indexReady
// Candidate method: _tqo = fileReady

// 822 obf: bootstrap.bko.ai
const field_5323 = false;
// 822 obf: bootstrap.bko.i
const field_5324 = false;
// 822 obf: bootstrap.bko.U
const field_5325 = 9999;
// 822 obf: bootstrap.bko.Y
const field_5326 = 100;
// 822 obf: bootstrap.bko.b
const field_5327 = 'js5';
// 822 obf: bootstrap.bko.ag
const field_5328 = 67108864;
// 822 obf: bootstrap.bko.R
const field_5329 = 1024;
// 822 obf: bootstrap.bko.n
const field_5330 = 10;
// 822 obf: bootstrap.bko.o
let field_5331 = 0;
// 822 obf: bootstrap.bko.d
let field_5332: ReturnType<typeof class_47.method_1457> | null = null;
// 822 obf: bootstrap.bko.ac
let field_5333 = 0;

// 822 obf: bootstrap.bko.Q
let field_5334: unknown;

// 822 obf: bootstrap.bko.S
let field_5335 = {};
// 822 obf: bootstrap.bko.am
let field_5336: unknown;
// 822 obf: bootstrap.bko.K
let field_5337: Js5MemoryCache;
// 822 obf: bootstrap.bko.af
let field_5338: Js5MemoryCache;
// 822 obf: bootstrap.bko.x
let field_5339: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 822 obf: bootstrap.bko.ah
let field_5340: number[][];
// 822 obf: bootstrap.bko.A
const field_5341: Record<number, number> = {};
// 822 obf: bootstrap.bko.e
let field_5342: {
    messageType: number;
    field_1068: number;
    field_614: number;
    field_1373: unknown;
    field_1374: boolean;
    field_1375: boolean;
    field_1425: number | undefined;
    field_1069: boolean;
    field_1426: boolean;
    field_1376: unknown;
    field_1377: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 822 obf: bootstrap.bko.ak
const field_5343 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_5326);
// 822 obf: bootstrap.bko.X
let field_5344 = 0;
// 822 obf: bootstrap.bko.al
let field_5345 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_5341[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_5343 as typeof field_5343 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_5326
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_5345) {
        field_5345 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 822 obf: bootstrap.bko.y
let field_5346 = 'Disconnected';

// 822 obf: bootstrap.bko.r
let field_5348 = false;
// 822 obf: bootstrap.bko.q
let field_5349: class_67 | null = null;
// 822 obf: bootstrap.bko.J
let field_5350 = false;
// 822 obf: bootstrap.bko.h
let field_5351: class_67 | null = null;
// 822 obf: bootstrap.bko.D
let field_5352 = false;
// 822 obf: bootstrap.bko.c
let field_5353 = 0;
// 822 obf: bootstrap.bko.v
let field_5354: unknown;

// 822 obf: bootstrap.bko.Z
// 822 obf: bootstrap.bko
export class Js5ResourceProvider {
    private constructor() {}

    // 822 obf: bootstrap.bko._tqe
    static method_1458(): number {
        return field_5333;
    }

    // 822 obf: bootstrap.bko._tqg
    static method_1459(): unknown {
        return field_5334;
    }

    // 822 obf: bootstrap.bko._dud
    static method_35(): string {
        return (
            field_5346 +
            (field_5339 === undefined ? '' : ', ' + field_5339.method_35() + ', ' + field_5337.method_35() + ', ' + field_5338.method_35())
        );
    }

    // 822 obf: bootstrap.bko._tqh
    static readonly field_1424: number = Js5DiskCache.field_1311;

    // 822 obf: bootstrap.bko._bg
    static method_1(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_41,
        arg7?: unknown
    ): void {
        field_5334 = arg0;
        field_5335 = arg6;
        if (arg7 === undefined) {
            throw new Error('1499 ');
        }
        field_5336 = arg7;
        field_5332 = class_47.method_1457();
        field_5332.postMessage =
            (
                field_5332 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_1369: unknown;
                                  field_1363: unknown;
                                  field_1364: unknown;
                                  field_1370: unknown;
                                  field_1371: number;
                              }
                            | { messageType: number; field_1369: unknown; field_1363: unknown }
                            | { messageType: number; field_1068: number; field_1372: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_601: unknown;
                                  field_1426: boolean;
                                  field_1068: number;
                                  field_614: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_5332.postMessage;
        field_5332.onmessage = method_4618;
        field_5332.onerror = method_4622;
        field_5352 = arg2 !== undefined;
        field_5332.postMessage({
            messageType: Js5WorkerMessageType.field_1246,
            field_1369: arg1,
            field_1363: arg2,
            field_1364: arg3,
            field_1370: arg4,
            field_1371: arg5
        });
    }

    // 822 obf: bootstrap.bko._tqk
    static method_1460(arg0: unknown, arg1?: unknown): void {
        field_5352 = arg1 !== undefined;
        field_5332!.postMessage({
            messageType: Js5WorkerMessageType.field_1251,
            field_1369: arg0,
            field_1363: arg1
        });
    }

    // 822 obf: bootstrap.bko._lgn
    static method_473(): void {
        if (field_5339 !== undefined) {
            field_5339.method_473();
        }
    }

    // 822 obf: bootstrap.bko._tql
    static method_144(arg0?: class_86): boolean {
        if (field_5349 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4623(arg0);
            const var1 = arg0.getID();
            if (field_5361![var1] !== null) {
                return true;
            } else {
                const var2 = field_5360![var1];
                if (var2 === field_5356 || var2 === field_5357) {
                    const var3 = method_4615(arg0, field_5355, Priority.HIGH);
                    if (!var3) {
                        field_5360![var1] = field_5358;
                        field_5332!.postMessage({
                            messageType: Js5WorkerMessageType.field_1253,
                            field_1068: var1,
                            field_1372: field_5349.method_1456(var1).field_1372
                        });
                    }
                }
                return false;
            }
        }
    }

    // 822 obf: bootstrap.bko._pzr
    static method_146(arg0: class_86): Js5Index | null {
        if (!method_4625(arg0)) {
            return null;
        } else {
            return field_5361![arg0.getID()];
        }
    }

    // 822 obf: bootstrap.bko._tqm
    static method_1461(): class_67 | null {
        return field_5349;
    }

    // 822 obf: bootstrap.bko._tqo
    static method_581(arg0: class_86, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4625(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_5361![var1];
        if (!var2!.method_1450(arg1)) {
            return undefined;
        }
        if (!var2!.method_1452(arg1, arg2)) {
            return undefined;
        }
        if ((method_4624(arg0).method_1454 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_1454)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4615(arg0, arg1, arg3)) {
            return false;
        }
        method_4616(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 822 obf: bootstrap.bko._tqp
    static method_1462(arg0: class_86, arg1: number): boolean | null | undefined {
        if (!method_4625(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5361![var1];
        if (!var2!.method_1450(arg1)) {
            return undefined;
        }
        if (!method_4617()) {
            return null;
        }
        const var3 = (
            field_5339.method_1289 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5339.method_1289
        )(arg0, arg1, var2);
        if (var3 === Js5CacheStatus.field_1288) {
            return null;
        }
        if (var3 === Js5CacheStatus.field_1286) {
            return true;
        }
        if (method_4615(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4616(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 822 obf: bootstrap.bko._tqr
    static method_145(arg0: class_86, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4626(arg0, arg1, 0, arg2, arg3);
    }

    // 822 obf: bootstrap.bko.getFile
    static getFile(arg0: class_86, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4625(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5361![var1];
        if (!var2!.method_1450(arg1)) {
            return undefined;
        }
        if (!var2!.method_1452(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4624(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_191) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_192 || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1500 ');
            }
        }
        if (method_4615(arg0, arg1, arg4)) {
            return null;
        }
        method_4616(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 822 obf: bootstrap.bko._pj
    static service(): void {
        if (field_5354 !== undefined) {
            throw field_5354;
        }
        field_5331++;
        if (field_5349 === null && !field_5348) {
            field_5348 = true;
            field_5332!.postMessage({ messageType: Js5WorkerMessageType.field_1252 });
        }
        if (field_5352 && field_5349 !== null && field_5351 === null && !field_5350) {
            field_5350 = true;
            field_5332!.postMessage({ messageType: Js5WorkerMessageType.field_1255 });
        }
        if (field_5339 !== undefined) {
            field_5339.service();
            field_5337.service();
        }
        if (field_5343.method_481() > 0) {
            while (true) {
                const var1 = field_5343.method_474();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_5344 < field_5326) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_601: unknown }).field_601;
                    delete (var1 as { unlink: unknown }).unlink;
                    (var1 as { field_1426: boolean }).field_1426 = true;
                    field_5344++;
                    field_5332!.postMessage(var1);
                } else {
                    delete field_5342[(var1 as { field_1068: number }).field_1068][(var1 as { field_614: number }).field_614];
                }
            }
        }
    }

    // 822 obf: bootstrap.bko._tqw
    static method_1463(): void {
        field_5349 = null;
        field_5348 = false;
    }

    // 822 obf: bootstrap.bko._tqy
    static method_1464(): void {
        field_5351 = null;
        field_5350 = false;
    }

    // 822 obf: bootstrap.bko._tqz
    static method_1465(): void {
        field_5337.method_1291();
        field_5338.method_1291();
        field_5339.method_1291();
    }

    // 822 obf: bootstrap.bko._trb
    static method_1466(): boolean {
        if (field_5339 === undefined) {
            return false;
        } else {
            return field_5339.ready();
        }
    }

    // 822 obf: bootstrap.bko._hbu
    static method_1467(): void {
        field_5332!.postMessage({ messageType: Js5WorkerMessageType.field_1248 });
    }

    // 822 obf: bootstrap.bko._hbv
    static method_1468(): void {
        field_5332!.postMessage({ messageType: Js5WorkerMessageType.field_1249 });
    }

    // 822 obf: bootstrap.bko._hbw
    static method_13(): void {
        field_5339.method_13();
    }

    // 822 obf: bootstrap.bko._jrx
    static resetPool(): void {
        if (field_5339 !== undefined) {
            field_5339.resetPool();
        }
    }
}

// 822 obf: bootstrap.bko.M
const field_5355 = Js5ResourceProvider.field_1424;
// 822 obf: bootstrap.bko.N
const field_5356 = 0;
// 822 obf: bootstrap.bko.a
const field_5357 = 1;
// 822 obf: bootstrap.bko.L
const field_5358 = 2;
// 822 obf: bootstrap.bko.P
const field_5359 = 3;
// 822 obf: bootstrap.bko.g
let field_5360: number[] | null = null;
// 822 obf: bootstrap.bko.E
let field_5361: (Js5Index | null)[] | null = null;

// 822 obf: bootstrap.bko.G
const method_4618 = (arg0: {
    // 822 obf: bootstrap.data
    data: {
        field_1068: number;
        field_614: number;
        messageType: number;
        field_1381: unknown[];
        field_1379: unknown;
        field_1069: boolean;
        available: number;
        field_1382: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_1380: ArrayBuffer;
        field_1378: ArrayBuffer;
        field_1383: number;
    };
}): void => {
    try {
        const var1 = arg0.data;
        const var2 = var1.messageType;
        if (var2 === Js5WorkerMessageType.field_1254) {
            if (var1.field_1381 !== null) {
                const var3 = var1.field_1068;
                const var4 = var1.field_614;
                const var5 = var1.field_1381[0];
                const var6 = field_5361![var3];
                if (var1.field_1379 !== var6!.method_1292(var4)) {
                    throw new Error('1493 ' + var1.field_1068 + '1493 ' + var1.field_614);
                }
                const var7 = (field_5335 as typeof field_5335 & { getByID: (arg0: number) => unknown }).getByID(var3);
                if (var1.field_1069 === true) {
                    (method_4624 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4624)(var7).method_1288(
                        var3,
                        var4,
                        var6!.method_1293(var4),
                        var1.field_1379,
                        var5 as ArrayBuffer
                    );
                }
                (
                    field_5339.method_1288 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                        typeof field_5339.method_1288
                )(var7, var4, var5, var6!.method_1292(var4), var6!.method_1293(var4));
            }
            field_5344--;
            delete field_5342[arg0.data.field_1068][arg0.data.field_614];
        } else if (var2 === Js5WorkerMessageType.field_1247) {
            if (var1.available !== -1) {
                field_5346 = Math.floor(var1.field_1382.totalBytesRead / 1024) + 'KB Read';
            } else {
                field_5346 = 'Disconnected';
            }
            {
                const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
                const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
                const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
                if (var8 !== null && var9 !== null && var10 !== null) {
                    (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                    (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                    if (var1.available !== -1) {
                        let var11 = Math.floor(var1.field_1382.totalBytesRead / 1024) + 'KB Read';
                        var11 += ' ' + field_5341[Priority.HIGH] + ',' + field_5341[Priority.LOW];
                        (var10 as typeof var10 & { textContent: string }).textContent = var11;
                    } else {
                        (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                    }
                }
            }
        } else if (var2 === Js5WorkerMessageType.LOG) {
            console.log(var1.logMessage);
        } else if (var2 === Js5WorkerMessageType.field_1253) {
            if (var1.field_1380 !== null) {
                const var12 = field_5349!.method_1456(var1.field_1068);
                if (var1.field_1379 !== var12.field_1372) {
                    throw new Error('1494 ' + var1.field_1068);
                }
                field_5361![var1.field_1068] = new Js5Index({
                    field_1372: var12.field_1372,
                    field_1395: var12.field_1395,
                    field_1396: var12.field_1396,
                    packet: new Packet(undefined, var1.field_1380)
                });
                (
                    field_5339.method_1288 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                        typeof field_5339.method_1288
                )(
                    (field_5335 as typeof field_5335 & { getByID: (arg0: number) => unknown }).getByID(var1.field_1068),
                    field_5355,
                    var1.field_1380,
                    var12.field_1372,
                    var12.field_1396
                );
                field_5360![var1.field_1068] = field_5359;
            } else {
                field_5360![var1.field_1068] = field_5356;
            }
        } else if (var2 === Js5WorkerMessageType.field_1252) {
            if (var1.field_1378 !== null) {
                field_5349 = new class_67({
                    field_1419: null,
                    field_1420: null,
                    packet: new Packet(undefined, var1.field_1378)
                });
                try {
                    method_4621();
                } catch ($ex) {
                    if (++field_5353 === field_5330) {
                        throw $ex;
                    }
                    field_5349 = null;
                    field_5348 = false;
                }
            } else {
                field_5348 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1255) {
            if (var1.field_1378 !== null) {
                field_5351 = new class_67({
                    field_1419: null,
                    field_1420: null,
                    packet: new Packet(undefined, var1.field_1378)
                });
                try {
                    method_4619();
                } catch ($ex_2) {
                    if (++field_5353 === field_5330) {
                        throw $ex_2;
                    }
                    field_5351 = null;
                    field_5350 = false;
                }
            } else {
                field_5350 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_1250) {
            field_5333 = var1.field_1383;
        } else {
            throw new Error('1495 ' + var2);
        }
    } catch ($ex_3) {
        field_5354 = $ex_3;
    }
};

// 822 obf: bootstrap.bko.C
const method_4619 = (): void => {
    method_4620();
};

// 822 obf: bootstrap.bko.k
const method_4620 = (): void => {
    for (
        let var1 = (field_5335 as typeof field_5335 & { method_474: () => unknown }).method_474();
        var1 !== undefined;
        var1 = (field_5335 as typeof field_5335 & { method_475: () => unknown }).method_475()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_442: () => unknown }).method_442() && (field_5351!.method_1456 as (arg0: typeof var2) => { field_1372: number; field_1396: number; field_1395: Packet; field_1421: number; field_1422: number; })(var2) !== undefined && (field_5349!.method_1456 as (arg0: typeof var2) => { field_1372: number; field_1396: number; field_1395: Packet; field_1421: number; field_1422: number; })(var2) !== undefined) {
            const var3 = (
                field_5349!.method_1456 as (arg0: typeof var2) => {
                    field_1372: number;
                    field_1396: number;
                    field_1395: Packet;
                    field_1421: number;
                    field_1422: number;
                }
            )(var2);
            const var4 = (
                field_5351!.method_1456 as (arg0: typeof var2) => {
                    field_1372: number;
                    field_1396: number;
                    field_1395: Packet;
                    field_1421: number;
                    field_1422: number;
                }
            )(var2);
            if (var3.field_1372 !== var4.field_1372 || var3.field_1396 !== var4.field_1396) {
                (var1 as typeof var1 & { method_450: (arg0: boolean) => void }).method_450(false);
            } else {
                (var1 as typeof var1 & { method_450: (arg0: boolean) => void }).method_450(true);
            }
        }
    }
};

// 822 obf: bootstrap.bko.aj
const method_4621 = (): void => {
    const var1 = field_5349!.method_1455();
    for (
        let var2 = (field_5335 as typeof field_5335 & { method_474: () => unknown }).method_474();
        var2 !== undefined;
        var2 = (field_5335 as typeof field_5335 & { method_475: () => unknown }).method_475()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_5349!.method_1456 as (arg0: typeof var3) => { field_1372: number; field_1396: number; field_1395: Packet; field_1421: number; field_1422: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_445: (arg0: unknown) => void }).method_445(
                (
                    (
                        field_5349!.method_1456 as (arg0: typeof var3) => {
                            field_1372: number;
                            field_1396: number;
                            field_1395: Packet;
                            field_1421: number;
                            field_1422: number;
                        }
                    )(var3) as {
                        field_1421: unknown;
                    }
                ).field_1421
            );
            (var2 as typeof var2 & { method_449: (arg0: unknown) => void }).method_449(
                (
                    (
                        field_5349!.method_1456 as (arg0: typeof var3) => {
                            field_1372: number;
                            field_1396: number;
                            field_1395: Packet;
                            field_1421: number;
                            field_1422: number;
                        }
                    )(var3) as {
                        field_1422: unknown;
                    }
                ).field_1422
            );
        }
    }
    (field_5335 as typeof field_5335 & { method_473: () => void }).method_473();
    if (field_5339 === undefined) {
        field_5360 = new Array<number>(var1);
        field_5361 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_5360[var4] = field_5356;
            field_5361[var4] = null;
        }
        field_5337 = new Js5MemoryCache({
            cacheSize: field_5328,
            field_1414: field_5329
        });
        field_5338 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_1414: field_5329
        });
        field_5340 = new Array<number[]>((field_5335 as typeof field_5335 & { method_471: () => number }).method_471() + 1);
        for (let var5 = 0; var5 < field_5340.length; var5++) {
            (field_5340[var5] as number[] | Record<number, number>) = {};
        }
        field_5342 = new Array<
            {
                messageType: number;
                field_1068: number;
                field_614: number;
                field_1373: unknown;
                field_1374: boolean;
                field_1375: boolean;
                field_1425: number | undefined;
                field_1069: boolean;
                field_1426: boolean;
                field_1376: unknown;
                field_1377: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_5340.length);
        for (let var6 = 0; var6 < field_5340.length; var6++) {
            (field_5342[var6] as
                | {
                      messageType: number;
                      field_1068: number;
                      field_614: number;
                      field_1373: unknown;
                      field_1374: boolean;
                      field_1375: boolean;
                      field_1425: number | undefined;
                      field_1069: boolean;
                      field_1426: boolean;
                      field_1376: unknown;
                      field_1377: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_1068: number;
                          field_614: number;
                          field_1373: unknown;
                          field_1374: boolean;
                          field_1375: boolean;
                          field_1425: number | undefined;
                          field_1069: boolean;
                          field_1426: boolean;
                          field_1376: unknown;
                          field_1377: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
        let var7: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var7 = new FileSystemFileAPI(field_5334 as string | undefined, GameShell.method_1013().method_968());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var7 = new IndexedDBFileAPI(field_5334, field_5327);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var7 = new WebSQLFileAPI(field_5334, GameShell.method_1013().method_968());
        } else {
            throw new Error('1496 ');
        }

        field_5339 = (
            Js5DiskCache as ((arg0: { field_1308: unknown; field_1309: unknown; field_1310: {} }) => {
                method_35: () => string;
                method_1287: (
                    arg0: { getID: () => number; method_443: () => unknown; method_440: () => unknown },
                    arg1: number,
                    arg2: { method_1286: () => number }
                ) => void;
                method_473: () => void;
                ready: () => boolean;
                service: () => undefined;
                method_1288: (
                    arg0: { getID: () => number; method_443: () => unknown; method_440: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1289: (
                    arg0: { getID: () => number; method_443: () => unknown; method_440: () => unknown },
                    arg1: number,
                    arg2: { method_1292: (arg0: number) => unknown; method_1293: (arg0: number) => unknown; method_1286: () => number }
                ) => number;
                method_1290: (
                    arg0: { getID: () => number; method_443: () => unknown; method_440: () => unknown },
                    arg1: number,
                    arg2: { method_1292: (arg0: number) => number; method_1293: (arg0: number) => number; method_1286: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_443: () => unknown; method_440: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_443: () => unknown; method_440: () => unknown }, arg1: number) => void
                ) => undefined;
                method_1291: () => void;
                method_13: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1308: var7,
            field_1309: field_5336,
            field_1310: field_5335
        });
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_5361![var8] !== null) {
                const var9 = field_5349!.method_1456(var8);
                if (field_5361![var8]!.method_1442() !== var9.field_1396 || field_5361![var8]!.method_1444() !== var9.field_1372) {
                    field_5361![var8] = null;
                    field_5360![var8] = field_5356;
                }
            }
        }
        method_4614();
    }
    field_5351 = null;
    field_5350 = false;
};

// 822 obf: bootstrap.bko.B
const method_4622 = function method_4635(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1497 ', arguments);
};

// 822 obf: bootstrap.bko.j
const method_4623 = (arg0: class_86): void => {
    if ((field_5335 as typeof field_5335 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1498 ');
    }
};

// 822 obf: bootstrap.bko.ae
const method_4624 = (arg0: class_86) => {
    if (arg0.method_443() === undefined) {
        return field_5337;
    } else {
        return field_5338;
    }
};

// 822 obf: bootstrap.bko.T
method_4614 = Js5ResourceProvider.method_473;

// 822 obf: bootstrap.bko.I
const method_4625 = Js5ResourceProvider.method_144;

// 822 obf: bootstrap.bko.H
const method_4626 = Js5ResourceProvider.method_581;

// 822 obf: bootstrap.bko.F
const method_4627 = Js5ResourceProvider.method_145;

// 822 obf: bootstrap.bko.ad
const method_4628 = Js5ResourceProvider.getFile;

// 822 obf: bootstrap.bko.m
const method_4629 = (arg0: class_86, arg1: number, arg2: { data: ArrayBuffer; version: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_5355) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 822 obf: bootstrap.data
                data: ArrayBuffer;
                // 822 obf: bootstrap.version
                version: unknown;
                // 822 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_5355) {
                const var5 = field_5349!.method_1456(var2);
                field_5361![var2] = new Js5Index({
                    field_1372: var5.field_1372,
                    field_1395: var5.field_1395,
                    field_1396: var5.field_1396,
                    packet: new Packet(undefined, var4.data)
                });
                field_5360![var2] = field_5359;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 822 obf: bootstrap.data
            data: ArrayBuffer;
            // 822 obf: bootstrap.version
            version: unknown;
            // 822 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_5355) {
            continue;
        }

        const var8 = field_5361![var2];
        method_4624(arg0).method_1288(var2, var6, var7.version, var7.crc, var7.data);
    }
    field_5341[field_5340[var2][arg1]]--;
    delete field_5340[var2][arg1];
};

// 822 obf: bootstrap.bko.O
const method_4630 = (
    arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_5355) {
        field_5360![var1] = field_5358;
        field_5332!.postMessage({
            messageType: Js5WorkerMessageType.field_1253,
            field_1068: var1,
            field_1372: field_5349!.method_1456(var1).field_1372
        });
    }
    field_5341[field_5340[var1][arg1]]--;
    delete field_5340[var1][arg1];
};

// 822 obf: bootstrap.bko.u
method_4615 = (arg0, arg1: number, arg2?: number) => {
    if (!method_4617()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_1443: (arg0?: number) => number; method_1292: (arg0?: number) => number; method_1293: (arg0?: number) => number }
        | null;
    if (arg1 === field_5355) {
        var2 = {
            // 822 obf: bootstrap.bko._nck
            method_1443(arg0?: unknown): number {
                return 1;
            },

            // 822 obf: bootstrap.bko._ncn
            method_1292(arg0?: unknown) {
                return field_5349!.method_1456(var1).field_1372;
            },

            // 822 obf: bootstrap.bko._ncp
            method_1293(arg0?: unknown) {
                return field_5349!.method_1456(var1).field_1396;
            }
        };
    } else {
        var2 = field_5361![var1];
    }
    const var3 = (
        field_5339.method_1289 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5339.method_1289
    )(arg0, arg1, var2);
    if (var3 === Js5CacheStatus.field_1287) {
        return false;
    } else if (var3 === Js5CacheStatus.field_1288) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_5341[var6];
    }
    if (var5 >= field_5325) {
        return;
    }
    if (field_5340[var1][arg1] !== undefined) {
        return true;
    }
    field_5340[var1][arg1] = var4;
    field_5341[var4]++;
    if (arg1 === field_5355) {
        field_5360![var1] = field_5357;
    }
    (
        field_5339.method_1290 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4629,
            arg4: typeof method_4630
        ) => ReturnType<typeof field_5339.method_1290>) &
            typeof field_5339.method_1290
    )(arg0, arg1, var2, method_4629, method_4630);
    return true;
};

// 822 obf: bootstrap.bko.ab
method_4616 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_5344 >= field_5326) {
        return;
    }
    if (arg0.method_442() && !arg0.method_451()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_5342[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1426) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_5361![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_1254,
        field_1068: var2,
        field_614: arg1,
        field_1373: field_5361![var2]!.method_1443(arg1),
        field_1374: arg0.method_441() === true,
        field_1375: arg0.method_442() === true,
        field_1425: arg0.method_442() === true ? arg2 : undefined,
        field_1069: arg4 ?? true,
        field_1426: false,
        field_1376: var4!.method_1292(arg1),
        field_1377: var4!.method_1293(arg1)
    };
    (field_5343.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_5343.add)(var5, field_5345 - var1);
    (field_5342[var2][arg1] as
        | {
              messageType: number;
              field_1068: number;
              field_614: number;
              field_1373: unknown;
              field_1374: boolean;
              field_1375: boolean;
              field_1425: number | undefined;
              field_1069: boolean;
              field_1426: boolean;
              field_1376: unknown;
              field_1377: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_1068: number;
              field_614: number;
              field_1373: number;
              field_1374: boolean;
              field_1375: boolean;
              field_1425: number | undefined;
              field_1069: boolean;
              field_1426: boolean;
              field_1376: number;
              field_1377: number;
          }) = var5;
};

// 822 obf: bootstrap.bko.t
const method_4631 = Js5ResourceProvider.service;

// 822 obf: bootstrap.bko.z
const method_4632 = Js5ResourceProvider.method_1465;

// 822 obf: bootstrap.bko.s
method_4617 = Js5ResourceProvider.method_1466;

// 822 obf: bootstrap.bko.W
const method_4633 = Js5ResourceProvider.method_1467;

// 822 obf: bootstrap.bko.V
const method_4634 = Js5ResourceProvider.method_1468;

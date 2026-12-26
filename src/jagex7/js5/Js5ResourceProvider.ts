import type { class_136 } from '../unidentified/class_136';
import type { class_67 } from '../unidentified/class_67';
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
import { class_58 } from '../unidentified/class_58';
import { class_172 } from '../unidentified/class_172';
import { class_24 } from '../unidentified/class_24';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 783 obf: bootstrap.ed.o
let method_4069: () => void;
// 783 obf: bootstrap.ed.x
let method_4070: (arg0: class_136, arg1: number, arg2?: number) => boolean | undefined;
// 783 obf: bootstrap.ed.W
let method_4071: (arg0: class_136, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;

// Candidate method: _ssf = fileReady

// 783 obf: bootstrap.ed.ae
const field_4422 = false;
// 783 obf: bootstrap.ed.m
const field_4423 = false;
// 783 obf: bootstrap.ed.R
const field_4424 = 9999;
// 783 obf: bootstrap.ed.T
const field_4425 = 100;
// 783 obf: bootstrap.ed.d
const field_4426 = 'js5';
// 783 obf: bootstrap.ed.ab
const field_4427 = 67108864;
// 783 obf: bootstrap.ed.Q
const field_4428 = 1024;
// 783 obf: bootstrap.ed.X
let field_4429 = 0;
// 783 obf: bootstrap.ed.e
let field_4430: ReturnType<typeof class_172.method_551> | null = null;
// 783 obf: bootstrap.ed.g
let field_4431 = 0;

// 783 obf: bootstrap.ed.O
let field_4432: unknown;

// 783 obf: bootstrap.ed.j
let field_4433 = {};
// 783 obf: bootstrap.ed.a
let field_4434: unknown;
// 783 obf: bootstrap.ed.K
let field_4435: Js5MemoryCache;
// 783 obf: bootstrap.ed.aa
let field_4436: Js5MemoryCache;
// 783 obf: bootstrap.ed.y
let field_4437: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 783 obf: bootstrap.ed.ac
let field_4438: number[][];
// 783 obf: bootstrap.ed.B
const field_4439: Record<number, number> = {};
// 783 obf: bootstrap.ed.f
let field_4440: {
    messageType: number;
    field_633: number;
    field_634: number;
    field_643: unknown;
    field_644: boolean;
    field_645: boolean;
    field_646: number | undefined;
    field_637: boolean;
    field_647: boolean;
    field_610: unknown;
    field_609: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 783 obf: bootstrap.ed.ag
const field_4441 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_4425);
// 783 obf: bootstrap.ed.S
let field_4442 = 0;
// 783 obf: bootstrap.ed.ah
let field_4443 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_4439[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_4441 as typeof field_4441 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_4425
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_4443) {
        field_4443 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 783 obf: bootstrap.ed.A
let field_4444 = 'Disconnected';

// 783 obf: bootstrap.ed.v
let field_4446 = false;
// 783 obf: bootstrap.ed.u
let field_4447: class_24 | null = null;
// 783 obf: bootstrap.ed.J
let field_4448 = false;
// 783 obf: bootstrap.ed.k
let field_4449: class_24 | null = null;

// 783 obf: bootstrap.ed.U
// 783 obf: bootstrap.ed
export class Js5ResourceProvider {
    // 783 obf: bootstrap.ed.G
    static #field_4450 = false;

    private constructor() {}

    // 783 obf: bootstrap.ed._srq
    static method_578(): number {
        return field_4431;
    }

    // 783 obf: bootstrap.ed._srr
    static method_579(): unknown {
        return field_4432;
    }

    // 783 obf: bootstrap.ed._drb
    static method_391(): string {
        return (
            field_4444 +
            (field_4437 === undefined
                ? ''
                : ', ' + field_4437.method_391() + ', ' + field_4435.method_391() + ', ' + field_4436.method_391())
        );
    }

    // 783 obf: bootstrap.ed._srs
    static readonly field_642: number = Js5DiskCache.field_606;

    // 783 obf: bootstrap.ed._bg
    static method_1(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_67,
        arg7?: unknown
    ): void {
        field_4432 = arg0;
        field_4433 = arg6;
        if (arg7 === undefined) {
            throw new Error('1641 ');
        }
        field_4434 = arg7;
        field_4430 = class_172.method_551();
        field_4430.postMessage =
            (
                field_4430 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_648: unknown;
                                  field_649: unknown;
                                  field_650: unknown;
                                  field_651: unknown;
                                  field_652: number;
                              }
                            | { messageType: number; field_648: unknown; field_649: unknown }
                            | { messageType: number; field_633: number; field_613: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_574: unknown;
                                  field_647: boolean;
                                  field_633: number;
                                  field_634: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_4430.postMessage;
        field_4430.onmessage = method_4072;
        field_4430.onerror = method_4076;
        Js5ResourceProvider.#field_4450 = arg2 !== undefined;
        field_4430.postMessage({
            messageType: Js5WorkerMessageType.field_593,
            field_648: arg1,
            field_649: arg2,
            field_650: arg3,
            field_651: arg4,
            field_652: arg5
        });
    }

    // 783 obf: bootstrap.ed._srx
    static method_580(arg0: unknown, arg1?: unknown): void {
        Js5ResourceProvider.#field_4450 = arg1 !== undefined;
        field_4430!.postMessage({
            messageType: Js5WorkerMessageType.field_598,
            field_648: arg0,
            field_649: arg1
        });
    }

    // 783 obf: bootstrap.ed._kxz
    static method_555(): void {
        if (field_4437 !== undefined) {
            field_4437.method_555();
        }
    }

    // 783 obf: bootstrap.ed._srz
    static method_307(arg0?: class_136): boolean {
        if (field_4447 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4077(arg0);
            const var1 = arg0.getID();
            if (field_4457![var1] !== null) {
                return true;
            } else {
                const var2 = field_4456![var1];
                if (var2 === field_4452 || var2 === field_4453) {
                    const var3 = method_4070(arg0, field_4451, Priority.HIGH);
                    if (!var3) {
                        field_4430!.postMessage({
                            messageType: Js5WorkerMessageType.field_600,
                            field_633: var1,
                            field_613: field_4447.method_568(var1).field_613
                        });
                        field_4456![var1] = field_4454;
                    }
                }
                return false;
            }
        }
    }

    // 783 obf: bootstrap.ed._ssb
    static method_309(arg0: class_136): Js5Index | null {
        if (!method_4079(arg0)) {
            return null;
        } else {
            return field_4457![arg0.getID()];
        }
    }

    // 783 obf: bootstrap.ed._ssd
    static method_581(): class_24 | null {
        return field_4447;
    }

    // 783 obf: bootstrap.ed._ssf
    static method_582(arg0: class_136, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4079(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_4457![var1];
        if (!var2!.method_576(arg1)) {
            return undefined;
        }
        if (!var2!.method_577(arg1, arg2)) {
            return undefined;
        }
        if ((method_4078(arg0).method_566 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_566)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4070(arg0, arg1, arg3)) {
            return false;
        }
        method_4071(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 783 obf: bootstrap.ed._ssg
    static method_583(arg0: class_136, arg1: number): boolean | null | undefined {
        if (!method_4079(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_4457![var1];
        if (!var2!.method_576(arg1)) {
            return undefined;
        }
        if (!field_4437.ready()) {
            return null;
        }
        const var3 = (
            field_4437.method_557 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_4437.method_557
        )(arg0, arg1, var2);
        if (var3 === class_58.field_587) {
            return null;
        }
        if (var3 === class_58.field_585) {
            return true;
        }
        if (method_4070(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4071(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 783 obf: bootstrap.ed._ssh
    static method_308(arg0: class_136, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4080(arg0, arg1, 0, arg2, arg3);
    }

    // 783 obf: bootstrap.ed.getFile
    static getFile(arg0: class_136, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4079(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_4457![var1];
        if (!var2!.method_576(arg1)) {
            return undefined;
        }
        if (!var2!.method_577(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4078(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_393) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_394 || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1642 ');
            }
        }
        if (method_4070(arg0, arg1, arg4)) {
            return null;
        }
        method_4071(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 783 obf: bootstrap.ed._pf
    static method_46(): void {
        field_4429++;
        if (field_4447 === null && !field_4446) {
            field_4430!.postMessage({ messageType: Js5WorkerMessageType.field_599 });
            field_4446 = true;
        }
        if (Js5ResourceProvider.#field_4450 && field_4447 !== null && field_4449 === null && !field_4448) {
            field_4430!.postMessage({ messageType: Js5WorkerMessageType.field_602 });
            field_4448 = true;
        }
        if (field_4437 !== undefined) {
            field_4437.method_46();
            field_4435.method_46();
        }
        if (field_4441.method_429() > 0) {
            while (true) {
                const var1 = field_4441.method_386();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_4442 < field_4425) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_574: unknown }).field_574;
                    delete (var1 as { unlink: unknown }).unlink;
                    field_4430!.postMessage(var1);
                    (var1 as { field_647: boolean }).field_647 = true;
                    field_4442++;
                } else {
                    delete field_4440[(var1 as { field_633: number }).field_633][(var1 as { field_634: number }).field_634];
                }
            }
        }
    }

    // 783 obf: bootstrap.ed._sso
    static method_584(): void {
        field_4447 = null;
        field_4446 = false;
    }

    // 783 obf: bootstrap.ed._ssp
    static method_585(): void {
        field_4449 = null;
        field_4448 = false;
    }

    // 783 obf: bootstrap.ed._ssr
    static method_586(): void {
        field_4435.method_559();
        field_4436.method_559();
        field_4437.method_559();
    }

    // 783 obf: bootstrap.ed._sst
    static method_587(): boolean {
        if (field_4437 === undefined) {
            return false;
        } else {
            return field_4437.ready();
        }
    }

    // 783 obf: bootstrap.ed._gvj
    static method_588(): void {
        field_4430!.postMessage({ messageType: Js5WorkerMessageType.field_595 });
    }

    // 783 obf: bootstrap.ed._gvk
    static method_589(): void {
        field_4430!.postMessage({ messageType: Js5WorkerMessageType.field_596 });
    }

    // 783 obf: bootstrap.ed._gvl
    static method_13(): void {
        field_4437.method_13();
    }

    // 783 obf: bootstrap.ed._jkx
    static method_329(): void {
        if (field_4437 !== undefined) {
            field_4437.method_329();
        }
    }
}

// 783 obf: bootstrap.ed.t
const field_4451 = Js5ResourceProvider.field_642;
// 783 obf: bootstrap.ed.M
const field_4452 = 0;
// 783 obf: bootstrap.ed.b
const field_4453 = 1;
// 783 obf: bootstrap.ed.L
const field_4454 = 2;
// 783 obf: bootstrap.ed.P
const field_4455 = 3;
// 783 obf: bootstrap.ed.i
let field_4456: number[] | null = null;
// 783 obf: bootstrap.ed.H
let field_4457: (Js5Index | null)[] | null = null;

// 783 obf: bootstrap.ed.I
const method_4072 = (arg0: {
    // 783 obf: bootstrap.data
    data: {
        field_633: number;
        field_634: number;
        messageType: number;
        field_635: unknown[];
        field_636: unknown;
        field_637: boolean;
        available: number;
        field_638: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_639: ArrayBuffer;
        field_640: ArrayBuffer;
        field_641: number;
    };
}): void => {
    const var1 = arg0.data;
    const var2 = var1.messageType;
    if (var2 === Js5WorkerMessageType.field_601) {
        if (var1.field_635 !== null) {
            const var3 = var1.field_633;
            const var4 = var1.field_634;
            const var5 = var1.field_635[0];
            const var6 = field_4457![var3];
            if (var1.field_636 !== var6!.method_560(var4)) {
                throw new Error('1635 ' + var1.field_633 + '1635 ' + var1.field_634);
            }
            const var7 = (field_4433 as typeof field_4433 & { getByID: (arg0: number) => unknown }).getByID(var3);
            if (var1.field_637 === true) {
                (method_4078 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4078)(var7).method_556(
                    var3,
                    var4,
                    var6!.method_561(var4),
                    var1.field_636,
                    var5 as ArrayBuffer
                );
            }
            (
                field_4437.method_556 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                    typeof field_4437.method_556
            )(var7, var4, var5, var6!.method_560(var4), var6!.method_561(var4));
        }
        field_4442--;
        delete field_4440[arg0.data.field_633][arg0.data.field_634];
    } else if (var2 === Js5WorkerMessageType.field_594) {
        if (var1.available !== -1) {
            field_4444 = Math.floor(var1.field_638.totalBytesRead / 1024) + 'KB Read';
        } else {
            field_4444 = 'Disconnected';
        }
        {
            const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
            const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
            const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
            if (var8 !== null && var9 !== null && var10 !== null) {
                (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                if (var1.available !== -1) {
                    let var11 = Math.floor(var1.field_638.totalBytesRead / 1024) + 'KB Read';
                    var11 += ' ' + field_4439[Priority.HIGH] + ',' + field_4439[Priority.LOW];
                    (var10 as typeof var10 & { textContent: string }).textContent = var11;
                } else {
                    (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                }
            }
        }
    } else if (var2 === Js5WorkerMessageType.LOG) {
        console.log(var1.logMessage);
    } else if (var2 === Js5WorkerMessageType.field_600) {
        if (var1.field_639 !== null) {
            const var12 = field_4447!.method_568(var1.field_633);
            if (var1.field_636 !== var12.field_613) {
                throw new Error('1636 ' + var1.field_633);
            }
            field_4457![var1.field_633] = new Js5Index({
                field_613: var12.field_613,
                field_615: var12.field_615,
                field_614: var12.field_614,
                packet: new Packet(undefined, var1.field_639)
            });
            (
                field_4437.method_556 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                    typeof field_4437.method_556
            )(
                (field_4433 as typeof field_4433 & { getByID: (arg0: number) => unknown }).getByID(var1.field_633),
                field_4451,
                var1.field_639,
                var12.field_613,
                var12.field_614
            );
            field_4456![var1.field_633] = field_4455;
        } else {
            field_4456![var1.field_633] = field_4452;
        }
    } else if (var2 === Js5WorkerMessageType.field_599) {
        if (var1.field_640 !== null) {
            field_4447 = new class_24({
                field_611: null,
                field_612: null,
                packet: new Packet(undefined, var1.field_640)
            });
            try {
                method_4075();
            } catch ($ex) {
                field_4447 = null;
                field_4446 = false;
            }
        } else {
            field_4446 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_602) {
        if (var1.field_640 !== null) {
            field_4449 = new class_24({
                field_611: null,
                field_612: null,
                packet: new Packet(undefined, var1.field_640)
            });
            try {
                method_4073();
            } catch ($ex_2) {
                field_4449 = null;
                field_4448 = false;
            }
        } else {
            field_4448 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_597) {
        field_4431 = var1.field_641;
    } else {
        throw new Error('1637 ' + var2);
    }
};

// 783 obf: bootstrap.ed.F
const method_4073 = (): void => {
    method_4074();
};

// 783 obf: bootstrap.ed.q
const method_4074 = (): void => {
    for (
        let var1 = (field_4433 as typeof field_4433 & { method_386: () => unknown }).method_386();
        var1 !== undefined;
        var1 = (field_4433 as typeof field_4433 & { method_387: () => unknown }).method_387()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_400: () => unknown }).method_400() && (field_4449!.method_568 as (arg0: typeof var2) => { field_613: number; field_614: number; field_615: Packet; field_616: number; field_617: number; })(var2) !== undefined && (field_4447!.method_568 as (arg0: typeof var2) => { field_613: number; field_614: number; field_615: Packet; field_616: number; field_617: number; })(var2) !== undefined) {
            const var3 = (
                field_4447!.method_568 as (arg0: typeof var2) => {
                    field_613: number;
                    field_614: number;
                    field_615: Packet;
                    field_616: number;
                    field_617: number;
                }
            )(var2);
            const var4 = (
                field_4449!.method_568 as (arg0: typeof var2) => {
                    field_613: number;
                    field_614: number;
                    field_615: Packet;
                    field_616: number;
                    field_617: number;
                }
            )(var2);
            if (var3.field_613 !== var4.field_613 || var3.field_614 !== var4.field_614) {
                (var1 as typeof var1 & { method_408: (arg0: boolean) => void }).method_408(false);
            } else {
                (var1 as typeof var1 & { method_408: (arg0: boolean) => void }).method_408(true);
            }
        }
    }
};

// 783 obf: bootstrap.ed.af
const method_4075 = (): void => {
    const var1 = field_4447!.method_567();
    for (
        let var2 = (field_4433 as typeof field_4433 & { method_386: () => unknown }).method_386();
        var2 !== undefined;
        var2 = (field_4433 as typeof field_4433 & { method_387: () => unknown }).method_387()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_4447!.method_568 as (arg0: typeof var3) => { field_613: number; field_614: number; field_615: Packet; field_616: number; field_617: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_403: (arg0: unknown) => void }).method_403(
                (
                    (
                        field_4447!.method_568 as (arg0: typeof var3) => {
                            field_613: number;
                            field_614: number;
                            field_615: Packet;
                            field_616: number;
                            field_617: number;
                        }
                    )(var3) as {
                        field_616: unknown;
                    }
                ).field_616
            );
            (var2 as typeof var2 & { method_407: (arg0: unknown) => void }).method_407(
                (
                    (
                        field_4447!.method_568 as (arg0: typeof var3) => {
                            field_613: number;
                            field_614: number;
                            field_615: Packet;
                            field_616: number;
                            field_617: number;
                        }
                    )(var3) as {
                        field_617: unknown;
                    }
                ).field_617
            );
        }
    }
    (field_4433 as typeof field_4433 & { method_555: () => void }).method_555();
    if (field_4456 === null) {
        field_4456 = new Array<number>(var1);
        field_4457 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_4456[var4] = field_4452;
            field_4457[var4] = null;
        }
        field_4435 = new Js5MemoryCache({
            cacheSize: field_4427,
            field_607: field_4428
        });
        field_4436 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_607: field_4428
        });
        let var5: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var5 = new FileSystemFileAPI(field_4432 as string | undefined, GameShell.method_382().method_346());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var5 = new IndexedDBFileAPI(field_4432, field_4426);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var5 = new WebSQLFileAPI(field_4432, GameShell.method_382().method_346());
        } else {
            throw new Error('1638 ');
        }

        field_4437 = (
            Js5DiskCache as ((arg0: { field_603: unknown; field_604: unknown; field_605: {} }) => {
                method_391: () => string;
                method_554: (
                    arg0: { getID: () => number; method_401: () => unknown; method_398: () => unknown },
                    arg1: number,
                    arg2: { method_553: () => number }
                ) => void;
                method_555: () => void;
                ready: () => boolean;
                method_46: () => undefined;
                method_556: (
                    arg0: { getID: () => number; method_401: () => unknown; method_398: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_557: (
                    arg0: { getID: () => number; method_401: () => unknown; method_398: () => unknown },
                    arg1: number,
                    arg2: { method_560: (arg0: number) => number; method_561: (arg0: number) => number; method_553: () => number }
                ) => number;
                method_558: (
                    arg0: { getID: () => number; method_401: () => unknown; method_398: () => unknown },
                    arg1: number,
                    arg2: { method_560: (arg0: number) => number; method_561: (arg0: number) => number; method_553: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_401: () => unknown; method_398: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_401: () => unknown; method_398: () => unknown }, arg1: number) => void
                ) => undefined;
                method_559: () => void;
                method_13: () => void;
                method_329: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_603: var5,
            field_604: field_4434,
            field_605: field_4433
        });
        field_4438 = new Array<number[]>((field_4433 as typeof field_4433 & { method_552: () => number }).method_552() + 1);
        for (let var6 = 0; var6 < field_4438.length; var6++) {
            (field_4438[var6] as number[] | Record<number, number>) = {};
        }
        field_4440 = new Array<
            {
                messageType: number;
                field_633: number;
                field_634: number;
                field_643: unknown;
                field_644: boolean;
                field_645: boolean;
                field_646: number | undefined;
                field_637: boolean;
                field_647: boolean;
                field_610: unknown;
                field_609: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_4438.length);
        for (let var7 = 0; var7 < field_4438.length; var7++) {
            (field_4440[var7] as
                | {
                      messageType: number;
                      field_633: number;
                      field_634: number;
                      field_643: unknown;
                      field_644: boolean;
                      field_645: boolean;
                      field_646: number | undefined;
                      field_637: boolean;
                      field_647: boolean;
                      field_610: unknown;
                      field_609: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_633: number;
                          field_634: number;
                          field_643: unknown;
                          field_644: boolean;
                          field_645: boolean;
                          field_646: number | undefined;
                          field_637: boolean;
                          field_647: boolean;
                          field_610: unknown;
                          field_609: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_4457![var8] !== null) {
                const var9 = field_4447!.method_568(var8);
                if (field_4457![var8]!.method_569() !== var9.field_614 || field_4457![var8]!.method_570() !== var9.field_613) {
                    field_4457![var8] = null;
                    field_4456[var8] = field_4452;
                }
            }
        }
        method_4069();
    }
    field_4449 = null;
    field_4448 = false;
};

// 783 obf: bootstrap.ed.C
const method_4076 = function method_4089(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1639 ', arguments);
};

// 783 obf: bootstrap.ed.n
const method_4077 = (arg0: class_136): void => {
    if ((field_4433 as typeof field_4433 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1640 ');
    }
};

// 783 obf: bootstrap.ed.Z
const method_4078 = (arg0: class_136) => {
    if (arg0.method_401() === undefined) {
        return field_4435;
    } else {
        return field_4436;
    }
};

// 783 obf: bootstrap.ed.o
method_4069 = Js5ResourceProvider.method_555;

// 783 obf: bootstrap.ed.r
const method_4079 = Js5ResourceProvider.method_307;

// 783 obf: bootstrap.ed.h
const method_4080 = Js5ResourceProvider.method_582;

// 783 obf: bootstrap.ed.c
const method_4081 = Js5ResourceProvider.method_308;

// 783 obf: bootstrap.ed.Y
const method_4082 = Js5ResourceProvider.getFile;

// 783 obf: bootstrap.ed.s
const method_4083 = (arg0: class_136, arg1: number, arg2: { data: ArrayBuffer; field_592: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_4451) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 783 obf: bootstrap.data
                data: ArrayBuffer;
                // 783 obf: bootstrap._izj
                field_592: unknown;
                // 783 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_4451) {
                const var5 = field_4447!.method_568(var2);
                field_4457![var2] = new Js5Index({
                    field_613: var5.field_613,
                    field_615: var5.field_615,
                    field_614: var5.field_614,
                    packet: new Packet(undefined, var4.data)
                });
                field_4456![var2] = field_4455;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 783 obf: bootstrap.data
            data: ArrayBuffer;
            // 783 obf: bootstrap._izj
            field_592: unknown;
            // 783 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_4451) {
            continue;
        }

        const var8 = field_4457![var2];
        method_4078(arg0).method_556(var2, var6, var7.field_592, var7.crc, var7.data);
    }
    field_4439[field_4438[var2][arg1]]--;
    delete field_4438[var2][arg1];
};

// 783 obf: bootstrap.ed.N
const method_4084 = (
    arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_4451) {
        field_4430!.postMessage({
            messageType: Js5WorkerMessageType.field_600,
            field_633: var1,
            field_613: field_4447!.method_568(var1).field_613
        });
        field_4456![var1] = field_4454;
    }
    field_4439[field_4438[var1][arg1]]--;
    delete field_4438[var1][arg1];
};

// 783 obf: bootstrap.ed.x
method_4070 = (arg0, arg1: number, arg2?: number) => {
    if (!field_4437.ready()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_562: (arg0?: number) => number; method_560: (arg0?: number) => number; method_561: (arg0?: number) => number }
        | null;
    if (arg1 === field_4451) {
        var2 = {
            // 783 obf: bootstrap.ed._mnr
            method_562(arg0?: unknown): number {
                return 1;
            },

            // 783 obf: bootstrap.ed._mnx
            method_560(arg0?: unknown) {
                return field_4447!.method_568(var1).field_613;
            },

            // 783 obf: bootstrap.ed._mnz
            method_561(arg0?: unknown) {
                return field_4447!.method_568(var1).field_614;
            }
        };
    } else {
        var2 = field_4457![var1];
    }
    const var3 = (
        field_4437.method_557 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_4437.method_557
    )(arg0, arg1, var2);
    if (var3 === class_58.field_586) {
        return false;
    } else if (var3 === class_58.field_587) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_4439[var6];
    }
    if (var5 >= field_4424) {
        return;
    }
    if (field_4438[var1][arg1] !== undefined) {
        return true;
    }
    field_4438[var1][arg1] = var4;
    field_4439[var4]++;
    if (arg1 === field_4451) {
        field_4456![var1] = field_4453;
    }
    (
        field_4437.method_558 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4083,
            arg4: typeof method_4084
        ) => ReturnType<typeof field_4437.method_558>) &
            typeof field_4437.method_558
    )(arg0, arg1, var2, method_4083, method_4084);
    return true;
};

// 783 obf: bootstrap.ed.W
method_4071 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_4442 >= field_4425) {
        return;
    }
    if (arg0.method_400() && !arg0.method_409()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_4440[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_647) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_4457![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_601,
        field_633: var2,
        field_634: arg1,
        field_643: field_4457![var2]!.method_562(arg1),
        field_644: arg0.method_399() === true,
        field_645: arg0.method_400() === true,
        field_646: arg0.method_400() === true ? arg2 : undefined,
        field_637: arg4 ?? true,
        field_647: false,
        field_610: var4!.method_560(arg1),
        field_609: var4!.method_561(arg1)
    };
    (field_4441.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_4441.add)(var5, field_4443 - var1);
    (field_4440[var2][arg1] as
        | {
              messageType: number;
              field_633: number;
              field_634: number;
              field_643: unknown;
              field_644: boolean;
              field_645: boolean;
              field_646: number | undefined;
              field_637: boolean;
              field_647: boolean;
              field_610: unknown;
              field_609: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_633: number;
              field_634: number;
              field_643: number;
              field_644: boolean;
              field_645: boolean;
              field_646: number | undefined;
              field_637: boolean;
              field_647: boolean;
              field_610: number;
              field_609: number;
          }) = var5;
};

// 783 obf: bootstrap.ed.z
const method_4085 = Js5ResourceProvider.method_46;

// 783 obf: bootstrap.ed.ad
const method_4086 = Js5ResourceProvider.method_586;

// 783 obf: bootstrap.ed.E
const method_4087 = Js5ResourceProvider.method_588;

// 783 obf: bootstrap.ed.D
const method_4088 = Js5ResourceProvider.method_589;

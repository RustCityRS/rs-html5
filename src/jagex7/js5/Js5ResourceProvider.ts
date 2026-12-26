import type { class_114 } from '../unidentified/class_114';
import type { class_139 } from '../unidentified/class_139';
import { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { DebugMonitor } from '../core/debug/DebugMonitor';
import { PriorityList } from '../datastructure/PriorityList';
import { GameShell } from '../framework/baseapp/GameShell';
import { FileSystemFileAPI } from '../hal/file/FileSystemFileAPI';
import { IndexedDBFileAPI } from '../hal/file/IndexedDBFileAPI';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';
import { class_70 } from '../unidentified/class_70';
import { class_11 } from '../unidentified/class_11';
import { class_32 } from '../unidentified/class_32';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 780 obf: bootstrap.fy.ad
let method_4139: () => void;
// 780 obf: bootstrap.fy.s
let method_4140: (arg0: class_139, arg1: number, arg2?: number) => boolean | undefined;
// 780 obf: bootstrap.fy.W
let method_4141: (arg0: class_139, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;

// Candidate method: _srg = fileReady

// 780 obf: bootstrap.fy.ae
const field_4498 = false;
// 780 obf: bootstrap.fy.h
const field_4499 = false;
// 780 obf: bootstrap.fy.Q
const field_4500 = 9999;
// 780 obf: bootstrap.fy.S
const field_4501 = 100;
// 780 obf: bootstrap.fy.c
const field_4502 = 'js5';
// 780 obf: bootstrap.fy.aa
const field_4503 = 67108864;
// 780 obf: bootstrap.fy.P
const field_4504 = 1024;
// 780 obf: bootstrap.fy.t
let field_4505 = 0;
// 780 obf: bootstrap.fy.d
let field_4506: ReturnType<typeof class_11.method_472> | null = null;
// 780 obf: bootstrap.fy.V
let field_4507 = 0;

// 780 obf: bootstrap.fy.N
let field_4508: unknown;

// 780 obf: bootstrap.fy.ab
let field_4509 = {};
// 780 obf: bootstrap.fy.a
let field_4510: unknown;
// 780 obf: bootstrap.fy.I
let field_4511: Js5MemoryCache;
// 780 obf: bootstrap.fy.Z
let field_4512: Js5MemoryCache;
// 780 obf: bootstrap.fy.u
let field_4513: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 780 obf: bootstrap.fy.ac
let field_4514: number[][];
// 780 obf: bootstrap.fy.z
const field_4515: Record<number, number> = {};
// 780 obf: bootstrap.fy.e
let field_4516: {
    messageType: number;
    field_750: number;
    field_327: number;
    field_759: unknown;
    field_760: boolean;
    field_761: boolean;
    field_762: number | undefined;
    field_753: boolean;
    field_763: boolean;
    field_749: unknown;
    field_748: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 780 obf: bootstrap.fy.ag
const field_4517 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_4501);
// 780 obf: bootstrap.fy.R
let field_4518 = 0;
// 780 obf: bootstrap.fy.ah
let field_4519 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_4515[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_4517 as typeof field_4517 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_4501
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_4519) {
        field_4519 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 780 obf: bootstrap.fy.x
let field_4520 = 'Disconnected';

// 780 obf: bootstrap.fy.q
let field_4522 = false;
// 780 obf: bootstrap.fy.n
let field_4523: class_70 | null = null;
// 780 obf: bootstrap.fy.H
let field_4524 = false;
// 780 obf: bootstrap.fy.g
let field_4525: class_70 | null = null;

// 780 obf: bootstrap.fy.T
// 780 obf: bootstrap.fy
export class Js5ResourceProvider {
    // 780 obf: bootstrap.fy.D
    static #field_4526 = false;

    private constructor() {}

    // 780 obf: bootstrap.fy._sqt
    static method_533(): number {
        return field_4507;
    }

    // 780 obf: bootstrap.fy._squ
    static method_534(): unknown {
        return field_4508;
    }

    // 780 obf: bootstrap.fy._drw
    static method_436(): string {
        return (
            field_4520 +
            (field_4513 === undefined
                ? ''
                : ', ' + field_4513.method_436() + ', ' + field_4511.method_436() + ', ' + field_4512.method_436())
        );
    }

    // 780 obf: bootstrap.fy._sqv
    static readonly field_758: number = Js5DiskCache.field_731;

    // 780 obf: bootstrap.fy._bi
    static method_7(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_114,
        arg7?: unknown
    ): void {
        field_4508 = arg0;
        field_4509 = arg6;
        if (arg7 === undefined) {
            throw new Error('1357 ');
        }
        field_4510 = arg7;
        field_4506 = class_11.method_472();
        field_4506.postMessage =
            (
                field_4506 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_764: unknown;
                                  field_765: unknown;
                                  field_766: unknown;
                                  field_767: unknown;
                                  field_768: number;
                              }
                            | { messageType: number; field_764: unknown; field_765: unknown }
                            | { messageType: number; field_750: number; field_569: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_734: unknown;
                                  field_763: boolean;
                                  field_750: number;
                                  field_327: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_4506.postMessage;
        field_4506.onmessage = method_4142;
        field_4506.onerror = method_4146;
        Js5ResourceProvider.#field_4526 = arg2 !== undefined;
        field_4506.postMessage({
            messageType: Js5WorkerMessageType.field_664,
            field_764: arg1,
            field_765: arg2,
            field_766: arg3,
            field_767: arg4,
            field_768: arg5
        });
    }

    // 780 obf: bootstrap.fy._sra
    static method_535(arg0: unknown, arg1?: unknown): void {
        Js5ResourceProvider.#field_4526 = arg1 !== undefined;
        field_4506!.postMessage({
            messageType: Js5WorkerMessageType.field_669,
            field_764: arg0,
            field_765: arg1
        });
    }

    // 780 obf: bootstrap.fy._kyo
    static method_510(): void {
        if (field_4513 !== undefined) {
            field_4513.method_510();
        }
    }

    // 780 obf: bootstrap.fy._srb
    static method_536(arg0?: class_139): boolean {
        if (field_4523 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4147(arg0);
            const var1 = arg0.getID();
            if (field_4533![var1] !== null) {
                return true;
            } else {
                const var2 = field_4532![var1];
                if (var2 === field_4528 || var2 === field_4529) {
                    const var3 = method_4140(arg0, field_4527, Priority.HIGH);
                    if (!var3) {
                        field_4506!.postMessage({
                            messageType: Js5WorkerMessageType.field_671,
                            field_750: var1,
                            field_569: field_4523.method_387(var1).field_569
                        });
                        field_4532![var1] = field_4530;
                    }
                }
                return false;
            }
        }
    }

    // 780 obf: bootstrap.fy._srd
    static method_537(arg0: class_139): Js5Index | null {
        if (!method_4149(arg0)) {
            return null;
        } else {
            return field_4533![arg0.getID()];
        }
    }

    // 780 obf: bootstrap.fy._srf
    static method_538(): class_70 | null {
        return field_4523;
    }

    // 780 obf: bootstrap.fy._srg
    static method_539(arg0: class_139, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4149(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_4533![var1];
        if (!var2!.method_502(arg1)) {
            return undefined;
        }
        if (!var2!.method_504(arg1, arg2)) {
            return undefined;
        }
        if ((method_4148(arg0).method_532 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_532)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4140(arg0, arg1, arg3)) {
            return false;
        }
        method_4141(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 780 obf: bootstrap.fy._srh
    static method_540(arg0: class_139, arg1: number): boolean | null | undefined {
        if (!method_4149(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_4533![var1];
        if (!var2!.method_502(arg1)) {
            return undefined;
        }
        if (!field_4513.ready()) {
            return null;
        }
        const var3 = (
            field_4513.method_512 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_4513.method_512
        )(arg0, arg1, var2);
        if (var3 === class_32.field_727) {
            return null;
        }
        if (var3 === class_32.field_725) {
            return true;
        }
        if (method_4140(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4141(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 780 obf: bootstrap.fy._sri
    static method_541(arg0: class_139, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4150(arg0, arg1, 0, arg2, arg3);
    }

    // 780 obf: bootstrap.fy.getFile
    static getFile(arg0: class_139, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4149(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_4533![var1];
        if (!var2!.method_502(arg1)) {
            return undefined;
        }
        if (!var2!.method_504(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4148(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_574) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_575 || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1358 ');
            }
        }
        if (method_4140(arg0, arg1, arg4)) {
            return null;
        }
        method_4141(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 780 obf: bootstrap.fy._oy
    static method_452(): void {
        field_4505++;
        if (field_4523 === null && !field_4522) {
            field_4506!.postMessage({ messageType: Js5WorkerMessageType.field_670 });
            field_4522 = true;
        }
        if (Js5ResourceProvider.#field_4526 && field_4523 !== null && field_4525 === null && !field_4524) {
            field_4506!.postMessage({ messageType: Js5WorkerMessageType.field_673 });
            field_4524 = true;
        }
        if (field_4513 !== undefined) {
            field_4513.method_452();
            field_4511.method_452();
        }
        if (field_4517.method_515() > 0) {
            while (true) {
                const var1 = field_4517.method_382();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_4518 < field_4501) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_734: unknown }).field_734;
                    delete (var1 as { unlink: unknown }).unlink;
                    field_4506!.postMessage(var1);
                    (var1 as { field_763: boolean }).field_763 = true;
                    field_4518++;
                } else {
                    delete field_4516[(var1 as { field_750: number }).field_750][(var1 as { field_327: number }).field_327];
                }
            }
        }
    }

    // 780 obf: bootstrap.fy._sro
    static method_542(): void {
        field_4523 = null;
        field_4522 = false;
    }

    // 780 obf: bootstrap.fy._srq
    static method_543(): void {
        field_4525 = null;
        field_4524 = false;
    }

    // 780 obf: bootstrap.fy._srr
    static method_544(): void {
        field_4511.method_514();
        field_4512.method_514();
        field_4513.method_514();
    }

    // 780 obf: bootstrap.fy._srs
    static method_545(): boolean {
        if (field_4513 === undefined) {
            return false;
        } else {
            return field_4513.ready();
        }
    }

    // 780 obf: bootstrap.fy._gvu
    static method_546(): void {
        field_4506!.postMessage({ messageType: Js5WorkerMessageType.field_666 });
    }

    // 780 obf: bootstrap.fy._gvv
    static method_547(): void {
        field_4506!.postMessage({ messageType: Js5WorkerMessageType.field_667 });
    }

    // 780 obf: bootstrap.fy._gvw
    static method_5(): void {
        field_4513.method_5();
    }

    // 780 obf: bootstrap.fy._jkr
    static method_258(): void {
        if (field_4513 !== undefined) {
            field_4513.method_258();
        }
    }
}

// 780 obf: bootstrap.fy.J
const field_4527 = Js5ResourceProvider.field_758;
// 780 obf: bootstrap.fy.L
const field_4528 = 0;
// 780 obf: bootstrap.fy.b
const field_4529 = 1;
// 780 obf: bootstrap.fy.K
const field_4530 = 2;
// 780 obf: bootstrap.fy.O
const field_4531 = 3;
// 780 obf: bootstrap.fy.f
let field_4532: number[] | null = null;
// 780 obf: bootstrap.fy.E
let field_4533: (Js5Index | null)[] | null = null;

// 780 obf: bootstrap.fy.G
const method_4142 = (arg0: {
    // 780 obf: bootstrap.data
    data: {
        field_750: number;
        field_327: number;
        messageType: number;
        field_751: unknown[];
        field_752: unknown;
        field_753: boolean;
        available: number;
        field_754: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_755: ArrayBuffer;
        field_756: ArrayBuffer;
        field_757: number;
    };
}): void => {
    const var1 = arg0.data;
    const var2 = var1.messageType;
    if (var2 === Js5WorkerMessageType.field_672) {
        if (var1.field_751 !== null) {
            const var3 = var1.field_750;
            const var4 = var1.field_327;
            const var5 = var1.field_751[0];
            const var6 = field_4533![var3];
            if (var1.field_752 !== var6!.method_494(var4)) {
                throw new Error('1351 ' + var1.field_750 + '1351 ' + var1.field_327);
            }
            const var7 = (field_4509 as typeof field_4509 & { getByID: (arg0: number) => unknown }).getByID(var3);
            if (var1.field_753 === true) {
                (method_4148 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4148)(var7).method_511(
                    var3,
                    var4,
                    var6!.method_495(var4),
                    var1.field_752,
                    var5 as ArrayBuffer
                );
            }
            (
                field_4513.method_511 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                    typeof field_4513.method_511
            )(var7, var4, var5, var6!.method_494(var4), var6!.method_495(var4));
        }
        field_4518--;
        delete field_4516[arg0.data.field_750][arg0.data.field_327];
    } else if (var2 === Js5WorkerMessageType.field_665) {
        if (var1.available !== -1) {
            field_4520 = Math.floor(var1.field_754.totalBytesRead / 1024) + 'KB Read';
        } else {
            field_4520 = 'Disconnected';
        }
        {
            const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
            const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
            const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
            if (var8 !== null && var9 !== null && var10 !== null) {
                (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                if (var1.available !== -1) {
                    let var11 = Math.floor(var1.field_754.totalBytesRead / 1024) + 'KB Read';
                    var11 += ' ' + field_4515[Priority.HIGH] + ',' + field_4515[Priority.LOW];
                    (var10 as typeof var10 & { textContent: string }).textContent = var11;
                } else {
                    (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                }
            }
        }
    } else if (var2 === Js5WorkerMessageType.LOG) {
        console.log(var1.logMessage);
    } else if (var2 === Js5WorkerMessageType.field_671) {
        if (var1.field_755 !== null) {
            const var12 = field_4523!.method_387(var1.field_750);
            if (var1.field_752 !== var12.field_569) {
                throw new Error('1352 ' + var1.field_750);
            }
            field_4533![var1.field_750] = new Js5Index({
                field_569: var12.field_569,
                field_571: var12.field_571,
                field_570: var12.field_570,
                packet: new Packet(undefined, var1.field_755)
            });
            (
                field_4513.method_511 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                    typeof field_4513.method_511
            )(
                (field_4509 as typeof field_4509 & { getByID: (arg0: number) => unknown }).getByID(var1.field_750),
                field_4527,
                var1.field_755,
                var12.field_569,
                var12.field_570
            );
            field_4532![var1.field_750] = field_4531;
        } else {
            field_4532![var1.field_750] = field_4528;
        }
    } else if (var2 === Js5WorkerMessageType.field_670) {
        if (var1.field_756 !== null) {
            field_4523 = new class_70({
                field_567: null,
                field_568: null,
                packet: new Packet(undefined, var1.field_756)
            });
            try {
                method_4145();
            } catch ($ex) {
                field_4523 = null;
                field_4522 = false;
            }
        } else {
            field_4522 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_673) {
        if (var1.field_756 !== null) {
            field_4525 = new class_70({
                field_567: null,
                field_568: null,
                packet: new Packet(undefined, var1.field_756)
            });
            try {
                method_4143();
            } catch ($ex_2) {
                field_4525 = null;
                field_4524 = false;
            }
        } else {
            field_4524 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_668) {
        field_4507 = var1.field_757;
    } else {
        throw new Error('1353 ' + var2);
    }
};

// 780 obf: bootstrap.fy.C
const method_4143 = (): void => {
    method_4144();
};

// 780 obf: bootstrap.fy.j
const method_4144 = (): void => {
    for (
        let var1 = (field_4509 as typeof field_4509 & { method_382: () => unknown }).method_382();
        var1 !== undefined;
        var1 = (field_4509 as typeof field_4509 & { method_383: () => unknown }).method_383()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_425: () => unknown }).method_425() && (field_4525!.method_387 as (arg0: typeof var2) => { field_569: number; field_570: number; field_571: Packet; field_572: number; field_573: number; })(var2) !== undefined && (field_4523!.method_387 as (arg0: typeof var2) => { field_569: number; field_570: number; field_571: Packet; field_572: number; field_573: number; })(var2) !== undefined) {
            const var3 = (
                field_4523!.method_387 as (arg0: typeof var2) => {
                    field_569: number;
                    field_570: number;
                    field_571: Packet;
                    field_572: number;
                    field_573: number;
                }
            )(var2);
            const var4 = (
                field_4525!.method_387 as (arg0: typeof var2) => {
                    field_569: number;
                    field_570: number;
                    field_571: Packet;
                    field_572: number;
                    field_573: number;
                }
            )(var2);
            if (var3.field_569 !== var4.field_569 || var3.field_570 !== var4.field_570) {
                (var1 as typeof var1 & { method_433: (arg0: boolean) => void }).method_433(false);
            } else {
                (var1 as typeof var1 & { method_433: (arg0: boolean) => void }).method_433(true);
            }
        }
    }
};

// 780 obf: bootstrap.fy.af
const method_4145 = (): void => {
    const var1 = field_4523!.method_386();
    for (
        let var2 = (field_4509 as typeof field_4509 & { method_382: () => unknown }).method_382();
        var2 !== undefined;
        var2 = (field_4509 as typeof field_4509 & { method_383: () => unknown }).method_383()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_4523!.method_387 as (arg0: typeof var3) => { field_569: number; field_570: number; field_571: Packet; field_572: number; field_573: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_428: (arg0: unknown) => void }).method_428(
                (
                    (
                        field_4523!.method_387 as (arg0: typeof var3) => {
                            field_569: number;
                            field_570: number;
                            field_571: Packet;
                            field_572: number;
                            field_573: number;
                        }
                    )(var3) as {
                        field_572: unknown;
                    }
                ).field_572
            );
            (var2 as typeof var2 & { method_432: (arg0: unknown) => void }).method_432(
                (
                    (
                        field_4523!.method_387 as (arg0: typeof var3) => {
                            field_569: number;
                            field_570: number;
                            field_571: Packet;
                            field_572: number;
                            field_573: number;
                        }
                    )(var3) as {
                        field_573: unknown;
                    }
                ).field_573
            );
        }
    }
    (field_4509 as typeof field_4509 & { method_510: () => void }).method_510();
    if (field_4532 === null) {
        field_4532 = new Array<number>(var1);
        field_4533 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_4532[var4] = field_4528;
            field_4533[var4] = null;
        }
        field_4511 = new Js5MemoryCache({
            cacheSize: field_4503,
            field_746: field_4504
        });
        field_4512 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_746: field_4504
        });
        let var5: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var5 = new FileSystemFileAPI(field_4508 as string | undefined, GameShell.method_470().method_406());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var5 = new IndexedDBFileAPI(field_4508, field_4502);
        } else {
            throw new Error('1354 ');
        }

        field_4513 = (
            Js5DiskCache as ((arg0: { field_728: unknown; field_729: unknown; field_730: {} }) => {
                method_436: () => string;
                method_509: (
                    arg0: { getID: () => number; method_426: () => unknown; method_423: () => unknown },
                    arg1: number,
                    arg2: { method_490: () => number }
                ) => void;
                method_510: () => void;
                ready: () => boolean;
                method_452: () => undefined;
                method_511: (
                    arg0: { getID: () => number; method_426: () => unknown; method_423: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_512: (
                    arg0: { getID: () => number; method_426: () => unknown; method_423: () => unknown },
                    arg1: number,
                    arg2: { method_494: (arg0: number) => number; method_495: (arg0: number) => number; method_490: () => number }
                ) => number;
                method_513: (
                    arg0: { getID: () => number; method_426: () => unknown; method_423: () => unknown },
                    arg1: number,
                    arg2: { method_494: (arg0: number) => number; method_495: (arg0: number) => number; method_490: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_426: () => unknown; method_423: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_426: () => unknown; method_423: () => unknown }, arg1: number) => void
                ) => undefined;
                method_514: () => void;
                method_5: () => void;
                method_258: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_728: var5,
            field_729: field_4510,
            field_730: field_4509
        });
        field_4514 = new Array<number[]>((field_4509 as typeof field_4509 & { method_508: () => number }).method_508() + 1);
        for (let var6 = 0; var6 < field_4514.length; var6++) {
            (field_4514[var6] as number[] | Record<number, number>) = {};
        }
        field_4516 = new Array<
            {
                messageType: number;
                field_750: number;
                field_327: number;
                field_759: unknown;
                field_760: boolean;
                field_761: boolean;
                field_762: number | undefined;
                field_753: boolean;
                field_763: boolean;
                field_749: unknown;
                field_748: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_4514.length);
        for (let var7 = 0; var7 < field_4514.length; var7++) {
            (field_4516[var7] as
                | {
                      messageType: number;
                      field_750: number;
                      field_327: number;
                      field_759: unknown;
                      field_760: boolean;
                      field_761: boolean;
                      field_762: number | undefined;
                      field_753: boolean;
                      field_763: boolean;
                      field_749: unknown;
                      field_748: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_750: number;
                          field_327: number;
                          field_759: unknown;
                          field_760: boolean;
                          field_761: boolean;
                          field_762: number | undefined;
                          field_753: boolean;
                          field_763: boolean;
                          field_749: unknown;
                          field_748: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_4533![var8] !== null) {
                const var9 = field_4523!.method_387(var8);
                if (field_4533![var8]!.method_489() !== var9.field_570 || field_4533![var8]!.method_493() !== var9.field_569) {
                    field_4533![var8] = null;
                    field_4532[var8] = field_4528;
                }
            }
        }
        method_4139();
    }
    field_4525 = null;
    field_4524 = false;
};

// 780 obf: bootstrap.fy.A
const method_4146 = function method_4159(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1355 ', arguments);
};

// 780 obf: bootstrap.fy.i
const method_4147 = (arg0: class_139): void => {
    if ((field_4509 as typeof field_4509 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1356 ');
    }
};

// 780 obf: bootstrap.fy.Y
const method_4148 = (arg0: class_139) => {
    if (arg0.method_426() === undefined) {
        return field_4511;
    } else {
        return field_4512;
    }
};

// 780 obf: bootstrap.fy.ad
method_4139 = Js5ResourceProvider.method_510;

// 780 obf: bootstrap.fy.B
const method_4149 = Js5ResourceProvider.method_536;

// 780 obf: bootstrap.fy.y
const method_4150 = Js5ResourceProvider.method_539;

// 780 obf: bootstrap.fy.v
const method_4151 = Js5ResourceProvider.method_541;

// 780 obf: bootstrap.fy.X
const method_4152 = Js5ResourceProvider.getFile;

// 780 obf: bootstrap.fy.k
const method_4153 = (arg0: class_139, arg1: number, arg2: { data: ArrayBuffer; field_536: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_4527) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 780 obf: bootstrap.data
                data: ArrayBuffer;
                // 780 obf: bootstrap._izu
                field_536: unknown;
                // 780 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_4527) {
                const var5 = field_4523!.method_387(var2);
                field_4533![var2] = new Js5Index({
                    field_569: var5.field_569,
                    field_571: var5.field_571,
                    field_570: var5.field_570,
                    packet: new Packet(undefined, var4.data)
                });
                field_4532![var2] = field_4531;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 780 obf: bootstrap.data
            data: ArrayBuffer;
            // 780 obf: bootstrap._izu
            field_536: unknown;
            // 780 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_4527) {
            continue;
        }

        const var8 = field_4533![var2];
        method_4148(arg0).method_511(var2, var6, var7.field_536, var7.crc, var7.data);
    }
    field_4515[field_4514[var2][arg1]]--;
    delete field_4514[var2][arg1];
};

// 780 obf: bootstrap.fy.M
const method_4154 = (
    arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_4527) {
        field_4506!.postMessage({
            messageType: Js5WorkerMessageType.field_671,
            field_750: var1,
            field_569: field_4523!.method_387(var1).field_569
        });
        field_4532![var1] = field_4530;
    }
    field_4515[field_4514[var1][arg1]]--;
    delete field_4514[var1][arg1];
};

// 780 obf: bootstrap.fy.s
method_4140 = (arg0, arg1: number, arg2?: number) => {
    if (!field_4513.ready()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_491: (arg0?: number) => number; method_494: (arg0?: number) => number; method_495: (arg0?: number) => number }
        | null;
    if (arg1 === field_4527) {
        var2 = {
            // 780 obf: bootstrap.fy._mok
            method_491(arg0?: unknown): number {
                return 1;
            },

            // 780 obf: bootstrap.fy._mop
            method_494(arg0?: unknown) {
                return field_4523!.method_387(var1).field_569;
            },

            // 780 obf: bootstrap.fy._mor
            method_495(arg0?: unknown) {
                return field_4523!.method_387(var1).field_570;
            }
        };
    } else {
        var2 = field_4533![var1];
    }
    const var3 = (
        field_4513.method_512 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_4513.method_512
    )(arg0, arg1, var2);
    if (var3 === class_32.field_726) {
        return false;
    } else if (var3 === class_32.field_727) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_4515[var6];
    }
    if (var5 >= field_4500) {
        return;
    }
    if (field_4514[var1][arg1] !== undefined) {
        return true;
    }
    field_4514[var1][arg1] = var4;
    field_4515[var4]++;
    if (arg1 === field_4527) {
        field_4532![var1] = field_4529;
    }
    (
        field_4513.method_513 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4153,
            arg4: typeof method_4154
        ) => ReturnType<typeof field_4513.method_513>) &
            typeof field_4513.method_513
    )(arg0, arg1, var2, method_4153, method_4154);
    return true;
};

// 780 obf: bootstrap.fy.W
method_4141 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_4518 >= field_4501) {
        return;
    }
    if (arg0.method_425() && !arg0.method_434()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_4516[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_763) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_4533![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_672,
        field_750: var2,
        field_327: arg1,
        field_759: field_4533![var2]!.method_491(arg1),
        field_760: arg0.method_424() === true,
        field_761: arg0.method_425() === true,
        field_762: arg0.method_425() === true ? arg2 : undefined,
        field_753: arg4 ?? true,
        field_763: false,
        field_749: var4!.method_494(arg1),
        field_748: var4!.method_495(arg1)
    };
    (field_4517.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_4517.add)(var5, field_4519 - var1);
    (field_4516[var2][arg1] as
        | {
              messageType: number;
              field_750: number;
              field_327: number;
              field_759: unknown;
              field_760: boolean;
              field_761: boolean;
              field_762: number | undefined;
              field_753: boolean;
              field_763: boolean;
              field_749: unknown;
              field_748: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_750: number;
              field_327: number;
              field_759: number;
              field_760: boolean;
              field_761: boolean;
              field_762: number | undefined;
              field_753: boolean;
              field_763: boolean;
              field_749: number;
              field_748: number;
          }) = var5;
};

// 780 obf: bootstrap.fy.F
const method_4155 = Js5ResourceProvider.method_452;

// 780 obf: bootstrap.fy.m
const method_4156 = Js5ResourceProvider.method_544;

// 780 obf: bootstrap.fy.r
const method_4157 = Js5ResourceProvider.method_546;

// 780 obf: bootstrap.fy.o
const method_4158 = Js5ResourceProvider.method_547;

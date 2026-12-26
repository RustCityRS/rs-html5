import type { Language } from '../constants/Language';
import type { ModeGame } from '../constants/ModeGame';
import type { Js5ArchiveSet } from './Js5ArchiveSet';
import type { Js5ArchiveSettings } from './Js5ArchiveSettings';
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
import { Js5CacheStatus } from './caching/Js5CacheStatus';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5MasterIndex } from './index/Js5MasterIndex';
import { Js5WorkerFactory } from './worker/Js5WorkerFactory';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 858 obf: bootstrap.bxg.q
let method_3390: () => void;
// 858 obf: bootstrap.bxg.A
let method_3391: (arg0: Js5ArchiveSettings, arg1: number, arg2?: number) => boolean | undefined;
// 858 obf: bootstrap.bxg.ac
let method_3392: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;
// 858 obf: bootstrap.bxg.s
let method_3393: () => boolean;

// Candidate method: _bf = init

// 858 obf: bootstrap.bxg.ai
const field_3548 = false;
// 858 obf: bootstrap.bxg.k
const field_3549 = false;
// 858 obf: bootstrap.bxg.X
const field_3550 = 9999;
// 858 obf: bootstrap.bxg.Z
const field_3551 = 100;
// 858 obf: bootstrap.bxg.d
const field_3552 = 'js5';
// 858 obf: bootstrap.bxg.ag
const field_3553 = 67108864;
// 858 obf: bootstrap.bxg.W
const field_3554 = 1024;
// 858 obf: bootstrap.bxg.u
const field_3555 = 10;
// 858 obf: bootstrap.bxg.E
let field_3556 = 0;
// 858 obf: bootstrap.bxg.g
let field_3557: ReturnType<typeof Js5WorkerFactory.method_1027> | null = null;
// 858 obf: bootstrap.bxg.R
let field_3558 = 0;

// 858 obf: bootstrap.bxg.V
let field_3559: unknown;

// 858 obf: bootstrap.bxg.n
let field_3560 = {};
// 858 obf: bootstrap.bxg.am
let field_3561: Language | null | undefined;
// 858 obf: bootstrap.bxg.P
let field_3562: Js5MemoryCache;
// 858 obf: bootstrap.bxg.af
let field_3563: Js5MemoryCache;
// 858 obf: bootstrap.bxg.D
let field_3564: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 858 obf: bootstrap.bxg.ah
let field_3565: number[][];
// 858 obf: bootstrap.bxg.H
const field_3566: Record<number, number> = {};
// 858 obf: bootstrap.bxg.h
let field_3567: {
    messageType: number;
    archiveId: number;
    groupId: number;
    fileCount: unknown;
    encodeType: unknown;
    useHttp: boolean;
    field_1083: number | undefined;
    isUrgent: boolean;
    field_1084: boolean;
    groupCrc: unknown;
    groupVersion: unknown;
    expectedDigest: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 858 obf: bootstrap.bxg.ak
const field_3568 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_3551);
// 858 obf: bootstrap.bxg.Y
let field_3569 = 0;
// 858 obf: bootstrap.bxg.al
let field_3570 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_3566[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_3568 as typeof field_3568 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_3551
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_3570) {
        field_3570 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 858 obf: bootstrap.bxg.F
let field_3571 = 'Disconnected';

// 858 obf: bootstrap.bxg.z
let field_3573 = false;
// 858 mapped synthetic binding
let masterIndexKey: {
    // 858 mapped synthetic member
    exponent: unknown;
    // 858 mapped synthetic member
    modulus: unknown;
} | null = null;
// 858 obf: bootstrap.bxg.v
let field_3574: Js5MasterIndex | null = null;
// 858 obf: bootstrap.bxg.O
let field_3575 = false;
// 858 obf: bootstrap.bxg.j
let field_3576: Js5MasterIndex | null = null;
// 858 obf: bootstrap.bxg.L
let field_3577 = false;
// 858 obf: bootstrap.bxg.e
let field_3578 = 0;
// 858 obf: bootstrap.bxg.B
let field_3579: unknown;

// 858 obf: bootstrap.bxg.aa
// 858 obf: bootstrap.bxg
export class Js5ResourceProvider {
    private constructor() {}

    // 858 obf: bootstrap.bxg._uaz
    static method_1043(): number {
        return field_3558;
    }

    // 858 obf: bootstrap.bxg._uba
    static method_1044(): unknown {
        return field_3559;
    }

    // 858 obf: bootstrap.bxg._dry
    static method_709(): string {
        return (
            field_3571 +
            (field_3564 === undefined
                ? ''
                : ', ' + field_3564.method_709() + ', ' + field_3562.method_709() + ', ' + field_3563.method_709())
        );
    }

    // 858 obf: bootstrap.bxg._ubb
    static readonly field_1082: number = Js5DiskCache.field_1081;

    // 858 obf: bootstrap.bxg._bf
    static method_7(
        arg0: unknown,
        arg1: string,
        arg2: unknown,
        arg3: ModeGame | null | undefined,
        arg4: unknown,
        arg5: number,
        arg6: Js5ArchiveSet,
        arg7: Language | null | undefined,
        verificationKey: { exponent: unknown; modulus: unknown } | null = null
    ): void {
        if (verificationKey !== null && (!verificationKey?.exponent || !verificationKey?.modulus)) {
            throw new Error('Incomplete JS5 public key');
        }
        masterIndexKey = verificationKey;
        field_3559 = arg0;
        field_3560 = arg6;
        if (arg7 === undefined) {
            throw new Error('1632 ');
        }
        field_3561 = arg7;
        field_3557 = Js5WorkerFactory.method_1027();
        field_3557.postMessage =
            (
                field_3557 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  socketUrl: unknown;
                                  httpBaseUrl: unknown;
                                  modeGame: unknown;
                                  handshake: unknown;
                                  archiveCount: number;
                              }
                            | { messageType: number; socketUrl: unknown; httpBaseUrl: unknown }
                            | { messageType: number; archiveId: number; archiveChecksum: unknown; expectedDigest: undefined }
                            | { messageType: number }
                            | { unlink: () => void; next: unknown; prev: unknown; field_1084: boolean; archiveId: number; groupId: number }
                    ) => unknown;
                }
            ).webkitPostMessage || field_3557.postMessage;
        field_3557.onmessage = method_3394;
        field_3557.onerror = method_3398;
        field_3577 = arg2 !== undefined;
        field_3557.postMessage({
            messageType: Js5WorkerMessageType.field_603,
            socketUrl: arg1,
            httpBaseUrl: arg2,
            modeGame: arg3,
            handshake: arg4,
            archiveCount: arg5
        });
    }

    // 858 obf: bootstrap.bxg._ube
    static method_1045(arg0: unknown, arg1?: unknown): void {
        field_3577 = arg1 !== undefined;
        field_3557!.postMessage({
            messageType: Js5WorkerMessageType.field_847,
            socketUrl: arg0,
            httpBaseUrl: arg1
        });
    }

    // 858 obf: bootstrap.bxg._lle
    static method_384(): void {
        if (field_3564 !== undefined) {
            field_3564.method_384();
        }
    }

    // 858 obf: bootstrap.bxg._ubg
    static indexReady(arg0?: Js5ArchiveSettings): boolean {
        if (field_3574 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_3399(arg0);
            const var1 = arg0.getID();
            if (field_3586![var1] !== null) {
                return true;
            } else {
                const var2 = field_3585![var1];
                if (var2 === field_3581 || var2 === field_3582) {
                    const var3 = method_3391(arg0, field_3580, Priority.HIGH);
                    if (!var3) {
                        field_3585![var1] = field_3583;
                        field_3557!.postMessage({
                            messageType: Js5WorkerMessageType.field_849,
                            archiveId: var1,
                            archiveChecksum: field_3574.method_1040(var1).archiveChecksum,
                            expectedDigest: masterIndexKey === null ? undefined : field_3574.method_1040(var1).field_1023.getArray()
                        });
                    }
                }
                return false;
            }
        }
    }

    // 858 obf: bootstrap.bxg._qia
    static getIndex(arg0: Js5ArchiveSettings): Js5Index | null {
        if (!method_3401(arg0)) {
            return null;
        } else {
            return field_3586![arg0.getID()];
        }
    }

    // 858 obf: bootstrap.bxg._ubi
    static method_1046(): Js5MasterIndex | null {
        return field_3574;
    }

    // 858 obf: bootstrap.bxg._ubj
    static fileReady(arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_3401(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_3586![var1];
        if (!var2!.doesGroupExist(arg1)) {
            return undefined;
        }
        if (!var2!.doesFileExist(arg1, arg2)) {
            return undefined;
        }
        if ((method_3400(arg0).method_706 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_706)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_3391(arg0, arg1, arg3)) {
            return false;
        }
        method_3392(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 858 obf: bootstrap.bxg._ubl
    static method_1047(arg0: Js5ArchiveSettings, arg1: number): boolean | null | undefined {
        if (!method_3401(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_3586![var1];
        if (!var2!.doesGroupExist(arg1)) {
            return undefined;
        }
        if (!method_3393()) {
            return null;
        }
        const var3 = (
            field_3564.method_1041 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_3564.method_1041
        )(arg0, arg1, var2);
        if (var3 === Js5CacheStatus.field_1077) {
            return null;
        }
        if (var3 === Js5CacheStatus.field_1075) {
            return true;
        }
        if (method_3391(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_3392(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 858 obf: bootstrap.bxg._ubm
    static groupReady(arg0: Js5ArchiveSettings, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_3402(arg0, arg1, 0, arg2, arg3);
    }

    // 858 obf: bootstrap.bxg.getFile
    static getFile(
        arg0: Js5ArchiveSettings,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4?: number,
        arg5?: boolean
    ): Packet | null | undefined {
        if (!method_3401(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_3586![var1];
        if (!var2!.doesGroupExist(arg1)) {
            return undefined;
        }
        if (!var2!.doesFileExist(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_3400(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.SHARED) {
                return var3;
            } else if (arg3 === Js5FetchPriority.COPY_FOR_WORKER || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1633 ');
            }
        }
        if (method_3391(arg0, arg1, arg4)) {
            return null;
        }
        method_3392(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 858 obf: bootstrap.bxg._pk
    static service(): void {
        if (field_3579 !== undefined) {
            throw field_3579;
        }
        field_3556++;
        if (field_3574 === null && !field_3573) {
            field_3573 = true;
            field_3557!.postMessage({ messageType: Js5WorkerMessageType.field_848 });
        }
        if (field_3577 && field_3574 !== null && field_3576 === null && !field_3575) {
            field_3575 = true;
            field_3557!.postMessage({ messageType: Js5WorkerMessageType.field_850 });
        }
        if (field_3564 !== undefined) {
            field_3564.service();
            field_3562.service();
        }
        if (field_3568.getLength() > 0) {
            while (true) {
                const var1 = field_3568.getFirst();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_3569 < field_3551) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { prev: unknown }).prev;
                    delete (var1 as { unlink: unknown }).unlink;
                    (var1 as { field_1084: boolean }).field_1084 = true;
                    field_3569++;
                    field_3557!.postMessage(var1);
                } else {
                    delete field_3567[(var1 as { archiveId: number }).archiveId][(var1 as { groupId: number }).groupId];
                }
            }
        }
    }

    // 858 obf: bootstrap.bxg._ubt
    static method_1048(): void {
        field_3574 = null;
        field_3573 = false;
    }

    // 858 obf: bootstrap.bxg._ubu
    static method_1049(): void {
        field_3576 = null;
        field_3575 = false;
    }

    // 858 obf: bootstrap.bxg._ubv
    static method_1050(): void {
        field_3562.method_708();
        field_3563.method_708();
        field_3564.method_708();
    }

    // 858 obf: bootstrap.bxg._ubw
    static method_1051(): boolean {
        if (field_3564 === undefined) {
            return false;
        } else {
            return field_3564.ready();
        }
    }

    // 858 obf: bootstrap.bxg._hay
    static method_1052(): void {
        field_3557!.postMessage({ messageType: Js5WorkerMessageType.COLLECT_GARBAGE });
    }

    // 858 obf: bootstrap.bxg._haz
    static method_1053(): void {
        field_3557!.postMessage({ messageType: Js5WorkerMessageType.LOG_CONSTRUCTION_COUNTS });
    }

    // 858 obf: bootstrap.bxg._hbb
    static method_5(): void {
        field_3564.method_5();
    }

    // 858 obf: bootstrap.bxg._jvz
    static resetPool(): void {
        if (field_3564 !== undefined) {
            field_3564.resetPool();
        }
    }
}

// 858 obf: bootstrap.bxg.J
const field_3580 = Js5ResourceProvider.field_1082;
// 858 obf: bootstrap.bxg.S
const field_3581 = 0;
// 858 obf: bootstrap.bxg.c
const field_3582 = 1;
// 858 obf: bootstrap.bxg.Q
const field_3583 = 2;
// 858 obf: bootstrap.bxg.U
const field_3584 = 3;
// 858 obf: bootstrap.bxg.i
let field_3585: number[] | null = null;
// 858 obf: bootstrap.bxg.M
let field_3586: (Js5Index | null)[] | null = null;

// 858 obf: bootstrap.bxg.N
const method_3394 = (arg0: {
    // 858 obf: bootstrap.data
    data: {
        messageType: number;
        archiveId: number;
        groupId: number;
        groupBuffers: unknown[];
        checksum: unknown;
        isUrgent: unknown;
        available: number;
        socketStats: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        archiveIndexBuffer: ArrayBuffer;
        masterIndexBuffer: ArrayBuffer;
        connectionFailures: number;
    };
}) => {
    try {
        const var1 = arg0.data;
        const var2 = var1.messageType;
        if (var2 === Js5WorkerMessageType.GROUP_FETCH) {
            field_3569--;
            delete field_3567[var1.archiveId][var1.groupId];
            const archive = (field_3560 as typeof field_3560 & { getByID: (arg0: number) => unknown }).getByID(var1.archiveId);
            const index = field_3586![var1.archiveId];
            if (!index || !var1.groupBuffers || var1.checksum === undefined || var1.checksum !== index.getCRC(var1.groupId)) {
                return;
            }
            const version = index.getVersion(var1.groupId);
            const bytes = var1.groupBuffers[0];
            if (var1.isUrgent) {
                (method_3400 as ((arg0: typeof archive) => Js5MemoryCache) & typeof method_3400)(archive).method_704(
                    var1.archiveId,
                    var1.groupId,
                    version,
                    var1.checksum,
                    bytes as ArrayBuffer
                );
            }
            (
                field_3564.method_704 as ((arg0: typeof archive, arg1: number, arg2: typeof bytes, arg3: number, arg4: number) => void) &
                    typeof field_3564.method_704
            )(archive, var1.groupId, bytes, var1.checksum, version);
        } else if (var2 === Js5WorkerMessageType.field_604) {
            if (var1.available !== -1) {
                field_3571 = Math.floor(var1.socketStats.totalBytesRead / 1024) + 'KB Read';
            } else {
                field_3571 = 'Disconnected';
            }
            {
                const var3 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
                const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
                const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
                if (var3 !== null && var4 !== null && var5 !== null) {
                    (var3 as typeof var3 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                    (var4 as typeof var4 & { textContent: string }).textContent = var1.activity + '%';
                    if (var1.available !== -1) {
                        let var6 = Math.floor(var1.socketStats.totalBytesRead / 1024) + 'KB Read';
                        var6 += ' ' + field_3566[Priority.HIGH] + ',' + field_3566[Priority.LOW];
                        (var5 as typeof var5 & { textContent: string }).textContent = var6;
                    } else {
                        (var5 as typeof var5 & { textContent: string }).textContent = 'Disconnected';
                    }
                }
            }
        } else if (var2 === Js5WorkerMessageType.LOG) {
            console.log(var1.logMessage);
        } else if (var2 === Js5WorkerMessageType.field_849) {
            if (var1.archiveIndexBuffer !== null) {
                const var7 = field_3574!.method_1040(var1.archiveId);
                if (var1.checksum !== var7.archiveChecksum) {
                    throw new Error('1627 ' + var1.archiveId);
                }
                field_3586![var1.archiveId] = new Js5Index({
                    archiveChecksum: var7.archiveChecksum,
                    field_1023: var7.field_1023,
                    field_1024: var7.field_1024,
                    packet: new Packet(undefined, var1.archiveIndexBuffer)
                });
                (
                    field_3564.method_704 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                        typeof field_3564.method_704
                )(
                    (field_3560 as typeof field_3560 & { getByID: (arg0: number) => unknown }).getByID(var1.archiveId),
                    field_3580,
                    var1.archiveIndexBuffer,
                    var7.archiveChecksum,
                    var7.field_1024
                );
                field_3585![var1.archiveId] = field_3584;
            } else {
                field_3585![var1.archiveId] = field_3581;
            }
        } else if (var2 === Js5WorkerMessageType.field_848) {
            if (var1.masterIndexBuffer !== null) {
                field_3574 = new Js5MasterIndex({
                    field_1070: masterIndexKey === null ? null : masterIndexKey.exponent,
                    field_1071: masterIndexKey === null ? null : masterIndexKey.modulus,
                    packet: new Packet(undefined, var1.masterIndexBuffer)
                });
                try {
                    method_3397();
                } catch ($ex) {
                    if (++field_3578 === field_3555) {
                        throw $ex;
                    }
                    field_3574 = null;
                    field_3573 = false;
                }
            } else {
                field_3573 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_850) {
            if (var1.masterIndexBuffer !== null) {
                field_3576 = new Js5MasterIndex({
                    field_1070: masterIndexKey === null ? null : masterIndexKey.exponent,
                    field_1071: masterIndexKey === null ? null : masterIndexKey.modulus,
                    packet: new Packet(undefined, var1.masterIndexBuffer)
                });
                try {
                    method_3395();
                } catch ($ex_2) {
                    if (++field_3578 === field_3555) {
                        throw $ex_2;
                    }
                    field_3576 = null;
                    field_3575 = false;
                }
            } else {
                field_3575 = false;
            }
        } else if (var2 === Js5WorkerMessageType.field_846) {
            field_3558 = var1.connectionFailures;
        } else {
            throw new Error('1628 ' + var2);
        }
    } catch ($ex_3) {
        field_3579 = $ex_3;
    }
};

// 858 obf: bootstrap.bxg.K
const method_3395 = (): void => {
    method_3396();
};

// 858 obf: bootstrap.bxg.o
const method_3396 = (): void => {
    for (
        let var1 = (field_3560 as typeof field_3560 & { getFirst: () => unknown }).getFirst();
        var1 !== undefined;
        var1 = (field_3560 as typeof field_3560 & { getNext: () => unknown }).getNext()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_373: () => unknown }).method_373() && (field_3576!.method_1040 as (arg0: typeof var2) => { archiveChecksum: number; field_1024: number; field_1023: Packet; field_1072: number; field_1073: number; })(var2) !== undefined && (field_3574!.method_1040 as (arg0: typeof var2) => { archiveChecksum: number; field_1024: number; field_1023: Packet; field_1072: number; field_1073: number; })(var2) !== undefined) {
            const var3 = (
                field_3574!.method_1040 as (arg0: typeof var2) => {
                    archiveChecksum: number;
                    field_1024: number;
                    field_1023: Packet;
                    field_1072: number;
                    field_1073: number;
                }
            )(var2);
            const var4 = (
                field_3576!.method_1040 as (arg0: typeof var2) => {
                    archiveChecksum: number;
                    field_1024: number;
                    field_1023: Packet;
                    field_1072: number;
                    field_1073: number;
                }
            )(var2);
            if (var3.archiveChecksum !== var4.archiveChecksum || var3.field_1024 !== var4.field_1024) {
                (var1 as typeof var1 & { method_379: (arg0: boolean) => void }).method_379(false);
            } else {
                (var1 as typeof var1 & { method_379: (arg0: boolean) => void }).method_379(true);
            }
        }
    }
};

// 858 obf: bootstrap.bxg.aj
const method_3397 = (): void => {
    const var1 = field_3574!.method_1039();
    for (
        let var2 = (field_3560 as typeof field_3560 & { getFirst: () => unknown }).getFirst();
        var2 !== undefined;
        var2 = (field_3560 as typeof field_3560 & { getNext: () => unknown }).getNext()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_3574!.method_1040 as (arg0: typeof var3) => { archiveChecksum: number; field_1024: number; field_1023: Packet; field_1072: number; field_1073: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_376: (arg0: unknown) => void }).method_376(
                (
                    (
                        field_3574!.method_1040 as (arg0: typeof var3) => {
                            archiveChecksum: number;
                            field_1024: number;
                            field_1023: Packet;
                            field_1072: number;
                            field_1073: number;
                        }
                    )(var3) as { field_1072: unknown }
                ).field_1072
            );
            (var2 as typeof var2 & { setMinDiskSize: (arg0: unknown) => void }).setMinDiskSize(
                (
                    (
                        field_3574!.method_1040 as (arg0: typeof var3) => {
                            archiveChecksum: number;
                            field_1024: number;
                            field_1023: Packet;
                            field_1072: number;
                            field_1073: number;
                        }
                    )(var3) as { field_1073: unknown }
                ).field_1073
            );
        }
    }
    (field_3560 as typeof field_3560 & { method_384: () => void }).method_384();
    if (field_3564 === undefined) {
        field_3585 = new Array<number>(var1);
        field_3586 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_3585[var4] = field_3581;
            field_3586[var4] = null;
        }
        field_3562 = new Js5MemoryCache({
            cacheSize: field_3553,
            field_793: field_3554
        });
        field_3563 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_793: field_3554
        });
        field_3565 = new Array<number[]>((field_3560 as typeof field_3560 & { method_382: () => number }).method_382() + 1);
        for (let var5 = 0; var5 < field_3565.length; var5++) {
            (field_3565[var5] as number[] | Record<number, number>) = {};
        }
        field_3567 = new Array<
            {
                messageType: number;
                archiveId: number;
                groupId: number;
                fileCount: unknown;
                encodeType: unknown;
                useHttp: boolean;
                field_1083: number | undefined;
                isUrgent: boolean;
                field_1084: boolean;
                groupCrc: unknown;
                groupVersion: unknown;
                expectedDigest: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_3565.length);
        for (let var6 = 0; var6 < field_3565.length; var6++) {
            (field_3567[var6] as
                | {
                      messageType: number;
                      archiveId: number;
                      groupId: number;
                      fileCount: unknown;
                      encodeType: unknown;
                      useHttp: boolean;
                      field_1083: number | undefined;
                      isUrgent: boolean;
                      field_1084: boolean;
                      groupCrc: unknown;
                      groupVersion: unknown;
                      expectedDigest: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          archiveId: number;
                          groupId: number;
                          fileCount: unknown;
                          encodeType: unknown;
                          useHttp: boolean;
                          field_1083: number | undefined;
                          isUrgent: boolean;
                          field_1084: boolean;
                          groupCrc: unknown;
                          groupVersion: unknown;
                          expectedDigest: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
        let var7: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var7 = new FileSystemFileAPI(field_3559 as string | undefined, GameShell.method_874().getMaxDiskCacheSizeMB());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var7 = new IndexedDBFileAPI(field_3559, field_3552);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var7 = new WebSQLFileAPI(field_3559, GameShell.method_874().getMaxDiskCacheSizeMB());
        } else {
            throw new Error('1629 ');
        }

        field_3564 = (
            Js5DiskCache as ((arg0: { field_1078: unknown; field_1079: unknown; field_1080: {} }) => {
                method_709: () => string;
                method_707: (
                    arg0: { getID: () => number; method_374: () => unknown; isLocalised: () => unknown },
                    arg1: number,
                    arg2: { getHighestGroupId: () => number }
                ) => void;
                method_384: () => void;
                ready: () => boolean;
                service: () => undefined;
                method_704: (
                    arg0: { getID: () => number; method_374: () => unknown; isLocalised: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1041: (
                    arg0: { getID: () => number; method_374: () => unknown; isLocalised: () => unknown },
                    arg1: number,
                    arg2: { getCRC: (arg0: number) => unknown; getVersion: (arg0: number) => unknown; getHighestGroupId: () => number }
                ) => number;
                method_1042: (
                    arg0: { getID: () => number; method_374: () => unknown; isLocalised: () => unknown },
                    arg1: number,
                    arg2: { getCRC: (arg0: number) => number; getVersion: (arg0: number) => number; getHighestGroupId: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_374: () => unknown; isLocalised: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_374: () => unknown; isLocalised: () => unknown }, arg1: number) => void
                ) => undefined;
                method_708: () => void;
                method_5: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1078: var7,
            field_1079: field_3561,
            field_1080: field_3560
        });
        if (typeof window !== 'undefined') {
            window.addEventListener('pagehide', () => field_3564?.resetPool());
        }
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_3586![var8] !== null) {
                const var9 = field_3574!.method_1040(var8);
                if (field_3586![var8]!.method_1008() !== var9.field_1024 || field_3586![var8]!.method_1009() !== var9.archiveChecksum) {
                    field_3586![var8] = null;
                    field_3585![var8] = field_3581;
                }
            }
        }
        method_3390();
    }
    field_3576 = null;
    field_3575 = false;
};

// 858 obf: bootstrap.bxg.I
const method_3398 = function method_3411(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1630 ', arguments);
};

// 858 obf: bootstrap.bxg.m
const method_3399 = (arg0: Js5ArchiveSettings): void => {
    if ((field_3560 as typeof field_3560 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1631 ');
    }
};

// 858 obf: bootstrap.bxg.ae
const method_3400 = (arg0: Js5ArchiveSettings) => {
    if (arg0.method_374() === undefined) {
        return field_3562;
    } else {
        return field_3563;
    }
};

// 858 obf: bootstrap.bxg.q
method_3390 = Js5ResourceProvider.method_384;

// 858 obf: bootstrap.bxg.G
const method_3401 = Js5ResourceProvider.indexReady;

// 858 obf: bootstrap.bxg.C
const method_3402 = Js5ResourceProvider.fileReady;

// 858 obf: bootstrap.bxg.y
const method_3403 = Js5ResourceProvider.groupReady;

// 858 obf: bootstrap.bxg.ad
const method_3404 = Js5ResourceProvider.getFile;

// 858 obf: bootstrap.bxg.r
const method_3405 = (arg0: Js5ArchiveSettings, arg1: number, arg2: { data: ArrayBuffer; version: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_3580) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 858 obf: bootstrap.data
                data: ArrayBuffer;
                // 858 obf: bootstrap.version
                version: unknown;
                // 858 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_3580) {
                const var5 = field_3574!.method_1040(var2);
                field_3586![var2] = new Js5Index({
                    archiveChecksum: var5.archiveChecksum,
                    field_1023: var5.field_1023,
                    field_1024: var5.field_1024,
                    packet: new Packet(undefined, var4.data)
                });
                field_3585![var2] = field_3584;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 858 obf: bootstrap.data
            data: ArrayBuffer;
            // 858 obf: bootstrap.version
            version: unknown;
            // 858 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_3580) {
            continue;
        }

        const var8 = field_3586![var2];
        method_3400(arg0).method_704(var2, var6, var7.version, var7.crc, var7.data);
    }
    field_3566[field_3565[var2][arg1]]--;
    delete field_3565[var2][arg1];
};

// 858 obf: bootstrap.bxg.T
const method_3406 = (
    arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_3580) {
        field_3585![var1] = field_3583;
        field_3557!.postMessage({
            messageType: Js5WorkerMessageType.field_849,
            archiveId: var1,
            archiveChecksum: field_3574!.method_1040(var1).archiveChecksum,
            expectedDigest: masterIndexKey === null ? undefined : field_3574!.method_1040(var1).field_1023.getArray()
        });
    }
    field_3566[field_3565[var1][arg1]]--;
    delete field_3565[var1][arg1];
};

// 858 obf: bootstrap.bxg.A
method_3391 = (arg0, arg1: number, arg2?: number) => {
    if (!method_3393()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { getGroupFileCount: (arg0?: number) => number; getCRC: (arg0?: number) => number; getVersion: (arg0?: number) => number }
        | null;
    if (arg1 === field_3580) {
        var2 = {
            // 858 obf: bootstrap.bxg._nhk
            getGroupFileCount(arg0?: unknown): number {
                return 1;
            },

            // 858 obf: bootstrap.bxg._nhq
            getCRC(arg0?: unknown) {
                return field_3574!.method_1040(var1).archiveChecksum;
            },

            // 858 obf: bootstrap.bxg._nhs
            getVersion(arg0?: unknown) {
                return field_3574!.method_1040(var1).field_1024;
            }
        };
    } else {
        var2 = field_3586![var1];
    }
    const var3 = (
        field_3564.method_1041 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_3564.method_1041
    )(arg0, arg1, var2);
    if (var3 === Js5CacheStatus.field_1076) {
        return false;
    } else if (var3 === Js5CacheStatus.field_1077) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_3566[var6];
    }
    if (var5 >= field_3550) {
        return;
    }
    if (field_3565[var1][arg1] !== undefined) {
        return true;
    }
    field_3565[var1][arg1] = var4;
    field_3566[var4]++;
    if (arg1 === field_3580) {
        field_3585![var1] = field_3582;
    }
    (
        field_3564.method_1042 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_3405,
            arg4: typeof method_3406
        ) => ReturnType<typeof field_3564.method_1042>) &
            typeof field_3564.method_1042
    )(arg0, arg1, var2, method_3405, method_3406);
    return true;
};

// 858 obf: bootstrap.bxg.ac
method_3392 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_3569 >= field_3551) {
        return;
    }
    if (arg0.method_373() && !arg0.method_380()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_3567[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1084) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_3586![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.GROUP_FETCH,
        archiveId: var2,
        groupId: arg1,
        fileCount: field_3586![var2]!.getGroupFileCount(arg1),
        encodeType: arg0.getEncodeType(),
        useHttp: arg0.method_373() === true,
        field_1083: arg0.method_373() === true ? arg2 : undefined,
        isUrgent: arg4 ?? true,
        field_1084: false,
        groupCrc: var4!.getCRC(arg1),
        groupVersion: var4!.getVersion(arg1),
        expectedDigest: var4!.method_1010(arg1)?.getArray()
    };
    (field_3568.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_3568.add)(var5, field_3570 - var1);
    (field_3567[var2][arg1] as
        | {
              messageType: number;
              archiveId: number;
              groupId: number;
              fileCount: unknown;
              encodeType: unknown;
              useHttp: boolean;
              field_1083: number | undefined;
              isUrgent: boolean;
              field_1084: boolean;
              groupCrc: unknown;
              groupVersion: unknown;
              expectedDigest: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              archiveId: number;
              groupId: number;
              fileCount: number;
              encodeType: unknown;
              useHttp: boolean;
              field_1083: number | undefined;
              isUrgent: boolean;
              field_1084: boolean;
              groupCrc: number;
              groupVersion: number;
              expectedDigest: Uint8Array<ArrayBufferLike> | undefined;
          }) = var5;
};

// 858 obf: bootstrap.bxg.x
const method_3407 = Js5ResourceProvider.service;

// 858 obf: bootstrap.bxg.t
const method_3408 = Js5ResourceProvider.method_1050;

// 858 obf: bootstrap.bxg.s
method_3393 = Js5ResourceProvider.method_1051;

// 858 obf: bootstrap.bxg.b
const method_3409 = Js5ResourceProvider.method_1052;

// 858 obf: bootstrap.bxg.a
const method_3410 = Js5ResourceProvider.method_1053;

import type { class_136 } from '../unidentified/class_136';
import type { class_25 } from '../unidentified/class_25';
import { Packet } from '../bytepacking/Packet';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { DebugMonitor } from '../core/debug/DebugMonitor';
import { PriorityList } from '../datastructure/PriorityList';
import { GameShell } from '../framework/baseapp/GameShell';
import { FileSystemFileAPI } from '../hal/file/FileSystemFileAPI';
import { IndexedDBFileAPI } from '../hal/file/IndexedDBFileAPI';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';
import { class_47 } from '../unidentified/class_47';
import { class_144 } from '../unidentified/class_144';
import { class_95 } from '../unidentified/class_95';
import { class_176 } from '../unidentified/class_176';
import { Js5DiskCache } from './caching/Js5DiskCache';
import { Js5MemoryCache } from './caching/Js5MemoryCache';
import { Js5Index } from './index/Js5Index';
import { Js5WorkerMessageType } from './worker/Js5WorkerMessageType';

// 789 obf: bootstrap.bzb.u
let method_4414: () => void;
// 789 obf: bootstrap.bzb.y
let method_4415: (arg0: class_25, arg1: number, arg2?: number) => boolean | undefined;
// 789 obf: bootstrap.bzb.X
let method_4416: (arg0: class_25, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => void;

// Candidate method: _tck = fileReady

// 789 obf: bootstrap.bzb.ae
const field_4999 = false;
// 789 obf: bootstrap.bzb.j
const field_5000 = false;
// 789 obf: bootstrap.bzb.Q
const field_5001 = 9999;
// 789 obf: bootstrap.bzb.U
const field_5002 = 100;
// 789 obf: bootstrap.bzb.d
const field_5003 = 'js5';
// 789 obf: bootstrap.bzb.ac
const field_5004 = 67108864;
// 789 obf: bootstrap.bzb.P
const field_5005 = 1024;
// 789 obf: bootstrap.bzb.s
let field_5006 = 0;
// 789 obf: bootstrap.bzb.e
let field_5007: ReturnType<typeof class_47.method_1136> | null = null;
// 789 obf: bootstrap.bzb.ab
let field_5008 = 0;

// 789 obf: bootstrap.bzb.N
let field_5009: unknown;

// 789 obf: bootstrap.bzb.t
let field_5010 = {};
// 789 obf: bootstrap.bzb.b
let field_5011: unknown;
// 789 obf: bootstrap.bzb.J
let field_5012: Js5MemoryCache;
// 789 obf: bootstrap.bzb.aa
let field_5013: Js5MemoryCache;
// 789 obf: bootstrap.bzb.A
let field_5014: ReturnType<NonNullable<typeof Js5DiskCache>>;
// 789 obf: bootstrap.bzb.ad
let field_5015: number[][];
// 789 obf: bootstrap.bzb.C
const field_5016: Record<number, number> = {};
// 789 obf: bootstrap.bzb.f
let field_5017: {
    messageType: number;
    field_1278: number;
    field_480: number;
    field_1287: unknown;
    field_1288: boolean;
    field_1289: boolean;
    field_1290: number | undefined;
    field_1281: boolean;
    field_1291: boolean;
    field_1236: unknown;
    field_1235: unknown;
    priority: number;
    unlink: () => void;
}[][];
// 789 obf: bootstrap.bzb.ag
const field_5018 = (PriorityList as ((arg0: number) => PriorityList) & typeof PriorityList)(field_5002);
// 789 obf: bootstrap.bzb.S
let field_5019 = 0;
// 789 obf: bootstrap.bzb.ah
let field_5020 = 0;
for (const var1 in Priority) {
    if (!Priority.hasOwnProperty(var1)) {
        continue;
    }
    field_5016[(Priority as typeof Priority & Record<string, number>)[var1]] = 0;
    (field_5018 as typeof field_5018 & unknown[][])[(Priority as typeof Priority & Record<string, number>)[var1]] = new Array<unknown>(
        field_5002
    );
    if ((Priority as typeof Priority & Record<string, number>)[var1] > field_5020) {
        field_5020 = (Priority as typeof Priority & Record<string, number>)[var1];
    }
}
// 789 obf: bootstrap.bzb.B
let field_5021 = 'Disconnected';

// 789 obf: bootstrap.bzb.x
let field_5023 = false;
// 789 obf: bootstrap.bzb.v
let field_5024: class_176 | null = null;
// 789 obf: bootstrap.bzb.I
let field_5025 = false;
// 789 obf: bootstrap.bzb.i
let field_5026: class_176 | null = null;

// 789 obf: bootstrap.bzb.V
// 789 obf: bootstrap.bzb
export class Js5ResourceProvider {
    // 789 obf: bootstrap.bzb.F
    static #field_5027 = false;

    private constructor() {}

    // 789 obf: bootstrap.bzb._tbz
    static method_1178(): number {
        return field_5008;
    }

    // 789 obf: bootstrap.bzb._tca
    static method_1179(): unknown {
        return field_5009;
    }

    // 789 obf: bootstrap.bzb._dsm
    static method_1126(): string {
        return (
            field_5021 +
            (field_5014 === undefined
                ? ''
                : ', ' + field_5014.method_1126() + ', ' + field_5012.method_1126() + ', ' + field_5013.method_1126())
        );
    }

    // 789 obf: bootstrap.bzb._tcc
    static readonly field_1286: number = Js5DiskCache.field_1271;

    // 789 obf: bootstrap.bzb._bi
    static method_27(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: class_136,
        arg7?: unknown
    ): void {
        field_5009 = arg0;
        field_5010 = arg6;
        if (arg7 === undefined) {
            throw new Error('1182 ');
        }
        field_5011 = arg7;
        field_5007 = class_47.method_1136();
        field_5007.postMessage =
            (
                field_5007 as Worker & {
                    webkitPostMessage: (
                        arg0:
                            | {
                                  messageType: number;
                                  field_1292: unknown;
                                  field_1293: unknown;
                                  field_1294: unknown;
                                  field_1295: unknown;
                                  field_1296: number;
                              }
                            | { messageType: number; field_1292: unknown; field_1293: unknown }
                            | { messageType: number; field_1278: number; field_1237: unknown }
                            | { messageType: number }
                            | {
                                  unlink: () => void;
                                  next: unknown;
                                  field_728: unknown;
                                  field_1291: boolean;
                                  field_1278: number;
                                  field_480: number;
                              }
                    ) => unknown;
                }
            ).webkitPostMessage || field_5007.postMessage;
        field_5007.onmessage = method_4417;
        field_5007.onerror = method_4421;
        Js5ResourceProvider.#field_5027 = arg2 !== undefined;
        field_5007.postMessage({
            messageType: Js5WorkerMessageType.field_1254,
            field_1292: arg1,
            field_1293: arg2,
            field_1294: arg3,
            field_1295: arg4,
            field_1296: arg5
        });
    }

    // 789 obf: bootstrap.bzb._tch
    static method_1180(arg0: unknown, arg1?: unknown): void {
        Js5ResourceProvider.#field_5027 = arg1 !== undefined;
        field_5007!.postMessage({
            messageType: Js5WorkerMessageType.field_1259,
            field_1292: arg0,
            field_1293: arg1
        });
    }

    // 789 obf: bootstrap.bzb._lbv
    static method_147(): void {
        if (field_5014 !== undefined) {
            field_5014.method_147();
        }
    }

    // 789 obf: bootstrap.bzb._tci
    static method_129(arg0?: class_25): boolean {
        if (field_5024 === null) {
            return false;
        } else {
            if (arg0 === undefined) {
                return true;
            }
            method_4422(arg0);
            const var1 = arg0.getID();
            if (field_5034![var1] !== null) {
                return true;
            } else {
                const var2 = field_5033![var1];
                if (var2 === field_5029 || var2 === field_5030) {
                    const var3 = method_4415(arg0, field_5028, Priority.HIGH);
                    if (!var3) {
                        field_5007!.postMessage({
                            messageType: Js5WorkerMessageType.field_1261,
                            field_1278: var1,
                            field_1237: field_5024.method_1177(var1).field_1237
                        });
                        field_5033![var1] = field_5031;
                    }
                }
                return false;
            }
        }
    }

    // 789 obf: bootstrap.bzb._prr
    static method_131(arg0: class_25): Js5Index | null {
        if (!method_4424(arg0)) {
            return null;
        } else {
            return field_5034![arg0.getID()];
        }
    }

    // 789 obf: bootstrap.bzb._tcj
    static method_1181(): class_176 | null {
        return field_5024;
    }

    // 789 obf: bootstrap.bzb._tck
    static method_858(arg0: class_25, arg1: number, arg2: number, arg3?: number, arg4?: boolean): boolean | undefined {
        if (!method_4424(arg0)) {
            return false;
        }
        const var1 = arg0.getID();
        const var2 = field_5034![var1];
        if (!var2!.method_1169(arg1)) {
            return undefined;
        }
        if (!var2!.method_1170(arg1, arg2)) {
            return undefined;
        }
        if ((method_4423(arg0).method_1158 as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => boolean) & typeof Js5MemoryCache.prototype.method_1158)(var1, arg1, arg2, var2)) {
            return true;
        }
        if (method_4415(arg0, arg1, arg3)) {
            return false;
        }
        method_4416(arg0, arg1, arg2, arg3, arg4);
        return false;
    }

    // 789 obf: bootstrap.bzb._tcl
    static method_1182(arg0: class_25, arg1: number): boolean | null | undefined {
        if (!method_4424(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5034![var1];
        if (!var2!.method_1169(arg1)) {
            return undefined;
        }
        if (!field_5014.ready()) {
            return null;
        }
        const var3 = (
            field_5014.method_1171 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5014.method_1171
        )(arg0, arg1, var2);
        if (var3 === class_95.field_1267) {
            return null;
        }
        if (var3 === class_95.field_1265) {
            return true;
        }
        if (method_4415(arg0, arg1, Priority.LOW)) {
            return null;
        }
        method_4416(arg0, arg1, 0, Priority.LOW, false);
        return null;
    }

    // 789 obf: bootstrap.bzb._tcn
    static method_130(arg0: class_25, arg1: number, arg2?: number, arg3?: boolean): boolean | undefined {
        return method_4425(arg0, arg1, 0, arg2, arg3);
    }

    // 789 obf: bootstrap.bzb.getFile
    static getFile(arg0: class_25, arg1: number, arg2: number, arg3: number, arg4?: number, arg5?: boolean): Packet | null | undefined {
        if (!method_4424(arg0)) {
            return null;
        }
        const var1 = arg0.getID();
        const var2 = field_5034![var1];
        if (!var2!.method_1169(arg1)) {
            return undefined;
        }
        if (!var2!.method_1170(arg1, arg2)) {
            return undefined;
        }
        let var3 = (
            method_4423(arg0).getFile as ((arg0: number, arg1: number, arg2: number, arg3: typeof var2) => Packet | undefined) &
                typeof Js5MemoryCache.prototype.getFile
        )(var1, arg1, arg2, var2);
        if (var3 !== undefined) {
            if (arg3 === Js5FetchPriority.field_210) {
                return var3;
            } else if (arg3 === Js5FetchPriority.field_211 || arg3 === Js5FetchPriority.COPY) {
                var3 = new Packet(undefined, var3.getData().slice(0));
                return var3;
            } else {
                throw new Error('1183 ');
            }
        }
        if (method_4415(arg0, arg1, arg4)) {
            return null;
        }
        method_4416(arg0, arg1, arg2, arg4, arg5);
        return null;
    }

    // 789 obf: bootstrap.bzb._ph
    static method_138(): void {
        field_5006++;
        if (field_5024 === null && !field_5023) {
            field_5007!.postMessage({ messageType: Js5WorkerMessageType.field_1260 });
            field_5023 = true;
        }
        if (Js5ResourceProvider.#field_5027 && field_5024 !== null && field_5026 === null && !field_5025) {
            field_5007!.postMessage({ messageType: Js5WorkerMessageType.field_1263 });
            field_5025 = true;
        }
        if (field_5014 !== undefined) {
            field_5014.method_138();
            field_5012.method_138();
        }
        if (field_5018.method_527() > 0) {
            while (true) {
                const var1 = field_5018.method_150();
                if (var1 === null) {
                    break;
                }
                (var1 as { unlink: () => void }).unlink();
                if (field_5019 < field_5002) {
                    delete (var1 as { next: unknown }).next;
                    delete (var1 as { field_728: unknown }).field_728;
                    delete (var1 as { unlink: unknown }).unlink;
                    field_5007!.postMessage(var1);
                    (var1 as { field_1291: boolean }).field_1291 = true;
                    field_5019++;
                } else {
                    delete field_5017[(var1 as { field_1278: number }).field_1278][(var1 as { field_480: number }).field_480];
                }
            }
        }
    }

    // 789 obf: bootstrap.bzb._tcs
    static method_1183(): void {
        field_5024 = null;
        field_5023 = false;
    }

    // 789 obf: bootstrap.bzb._tcu
    static method_1184(): void {
        field_5026 = null;
        field_5025 = false;
    }

    // 789 obf: bootstrap.bzb._tcw
    static method_1185(): void {
        field_5012.method_1160();
        field_5013.method_1160();
        field_5014.method_1160();
    }

    // 789 obf: bootstrap.bzb._tcx
    static method_1186(): boolean {
        if (field_5014 === undefined) {
            return false;
        } else {
            return field_5014.ready();
        }
    }

    // 789 obf: bootstrap.bzb._gxl
    static method_1187(): void {
        field_5007!.postMessage({ messageType: Js5WorkerMessageType.field_1256 });
    }

    // 789 obf: bootstrap.bzb._gxn
    static method_1188(): void {
        field_5007!.postMessage({ messageType: Js5WorkerMessageType.field_1257 });
    }

    // 789 obf: bootstrap.bzb._gxp
    static method_25(): void {
        field_5014.method_25();
    }

    // 789 obf: bootstrap.bzb._jnd
    static resetPool(): void {
        if (field_5014 !== undefined) {
            field_5014.resetPool();
        }
    }
}

// 789 obf: bootstrap.bzb.r
const field_5028 = Js5ResourceProvider.field_1286;
// 789 obf: bootstrap.bzb.L
const field_5029 = 0;
// 789 obf: bootstrap.bzb.c
const field_5030 = 1;
// 789 obf: bootstrap.bzb.K
const field_5031 = 2;
// 789 obf: bootstrap.bzb.O
const field_5032 = 3;
// 789 obf: bootstrap.bzb.g
let field_5033: number[] | null = null;
// 789 obf: bootstrap.bzb.G
let field_5034: (Js5Index | null)[] | null = null;

// 789 obf: bootstrap.bzb.H
const method_4417 = (arg0: {
    // 789 obf: bootstrap.data
    data: {
        field_1278: number;
        field_480: number;
        messageType: number;
        field_1279: unknown[];
        field_1280: unknown;
        field_1281: boolean;
        available: number;
        field_1282: { totalBytesRead: number };
        ticksPerSecond: unknown;
        activity: unknown;
        logMessage: unknown;
        field_1283: ArrayBuffer;
        field_1284: ArrayBuffer;
        field_1285: number;
    };
}): void => {
    const var1 = arg0.data;
    const var2 = var1.messageType;
    if (var2 === Js5WorkerMessageType.field_1262) {
        if (var1.field_1279 !== null) {
            const var3 = var1.field_1278;
            const var4 = var1.field_480;
            const var5 = var1.field_1279[0];
            const var6 = field_5034![var3];
            if (var1.field_1280 !== var6!.method_1152(var4)) {
                throw new Error('1176 ' + var1.field_1278 + '1176 ' + var1.field_480);
            }
            const var7 = (field_5010 as typeof field_5010 & { getByID: (arg0: number) => unknown }).getByID(var3);
            if (var1.field_1281 === true) {
                (method_4423 as ((arg0: typeof var7) => Js5MemoryCache) & typeof method_4423)(var7).method_1156(
                    var3,
                    var4,
                    var6!.method_1151(var4),
                    var1.field_1280,
                    var5 as ArrayBuffer
                );
            }
            (
                field_5014.method_1156 as ((arg0: typeof var7, arg1: number, arg2: typeof var5, arg3: number, arg4: number) => void) &
                    typeof field_5014.method_1156
            )(var7, var4, var5, var6!.method_1152(var4), var6!.method_1151(var4));
        }
        field_5019--;
        delete field_5017[arg0.data.field_1278][arg0.data.field_480];
    } else if (var2 === Js5WorkerMessageType.field_1255) {
        if (var1.available !== -1) {
            field_5021 = Math.floor(var1.field_1282.totalBytesRead / 1024) + 'KB Read';
        } else {
            field_5021 = 'Disconnected';
        }
        {
            const var8 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5lps');
            const var9 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5active');
            const var10 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('js5activity');
            if (var8 !== null && var9 !== null && var10 !== null) {
                (var8 as typeof var8 & { textContent: unknown }).textContent = var1.ticksPerSecond;
                (var9 as typeof var9 & { textContent: string }).textContent = var1.activity + '%';
                if (var1.available !== -1) {
                    let var11 = Math.floor(var1.field_1282.totalBytesRead / 1024) + 'KB Read';
                    var11 += ' ' + field_5016[Priority.HIGH] + ',' + field_5016[Priority.LOW];
                    (var10 as typeof var10 & { textContent: string }).textContent = var11;
                } else {
                    (var10 as typeof var10 & { textContent: string }).textContent = 'Disconnected';
                }
            }
        }
    } else if (var2 === Js5WorkerMessageType.LOG) {
        console.log(var1.logMessage);
    } else if (var2 === Js5WorkerMessageType.field_1261) {
        if (var1.field_1283 !== null) {
            const var12 = field_5024!.method_1177(var1.field_1278);
            if (var1.field_1280 !== var12.field_1237) {
                throw new Error('1177 ' + var1.field_1278);
            }
            field_5034![var1.field_1278] = new Js5Index({
                field_1237: var12.field_1237,
                field_1238: var12.field_1238,
                field_1239: var12.field_1239,
                packet: new Packet(undefined, var1.field_1283)
            });
            (
                field_5014.method_1156 as ((arg0: unknown, arg1: number, arg2: ArrayBuffer, arg3: unknown, arg4: unknown) => void) &
                    typeof field_5014.method_1156
            )(
                (field_5010 as typeof field_5010 & { getByID: (arg0: number) => unknown }).getByID(var1.field_1278),
                field_5028,
                var1.field_1283,
                var12.field_1237,
                var12.field_1239
            );
            field_5033![var1.field_1278] = field_5032;
        } else {
            field_5033![var1.field_1278] = field_5029;
        }
    } else if (var2 === Js5WorkerMessageType.field_1260) {
        if (var1.field_1284 !== null) {
            field_5024 = new class_176({
                field_1274: null,
                field_1275: null,
                packet: new Packet(undefined, var1.field_1284)
            });
            try {
                method_4420();
            } catch ($ex) {
                field_5024 = null;
                field_5023 = false;
            }
        } else {
            field_5023 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_1263) {
        if (var1.field_1284 !== null) {
            field_5026 = new class_176({
                field_1274: null,
                field_1275: null,
                packet: new Packet(undefined, var1.field_1284)
            });
            try {
                method_4418();
            } catch ($ex_2) {
                field_5026 = null;
                field_5025 = false;
            }
        } else {
            field_5025 = false;
        }
    } else if (var2 === Js5WorkerMessageType.field_1258) {
        field_5008 = var1.field_1285;
    } else {
        throw new Error('1178 ' + var2);
    }
};

// 789 obf: bootstrap.bzb.E
const method_4418 = (): void => {
    method_4419();
};

// 789 obf: bootstrap.bzb.o
const method_4419 = (): void => {
    for (
        let var1 = (field_5010 as typeof field_5010 & { method_150: () => unknown }).method_150();
        var1 !== undefined;
        var1 = (field_5010 as typeof field_5010 & { method_151: () => unknown }).method_151()
    ) {
        const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
        if ((var1 as typeof var1 & { method_216: () => unknown }).method_216() && (field_5026!.method_1177 as (arg0: typeof var2) => { field_1237: number; field_1239: number; field_1238: Packet; field_1276: number; field_1277: number; })(var2) !== undefined && (field_5024!.method_1177 as (arg0: typeof var2) => { field_1237: number; field_1239: number; field_1238: Packet; field_1276: number; field_1277: number; })(var2) !== undefined) {
            const var3 = (
                field_5024!.method_1177 as (arg0: typeof var2) => {
                    field_1237: number;
                    field_1239: number;
                    field_1238: Packet;
                    field_1276: number;
                    field_1277: number;
                }
            )(var2);
            const var4 = (
                field_5026!.method_1177 as (arg0: typeof var2) => {
                    field_1237: number;
                    field_1239: number;
                    field_1238: Packet;
                    field_1276: number;
                    field_1277: number;
                }
            )(var2);
            if (var3.field_1237 !== var4.field_1237 || var3.field_1239 !== var4.field_1239) {
                (var1 as typeof var1 & { method_222: (arg0: boolean) => void }).method_222(false);
            } else {
                (var1 as typeof var1 & { method_222: (arg0: boolean) => void }).method_222(true);
            }
        }
    }
};

// 789 obf: bootstrap.bzb.af
const method_4420 = (): void => {
    const var1 = field_5024!.method_1176();
    for (
        let var2 = (field_5010 as typeof field_5010 & { method_150: () => unknown }).method_150();
        var2 !== undefined;
        var2 = (field_5010 as typeof field_5010 & { method_151: () => unknown }).method_151()
    ) {
        const var3 = (var2 as typeof var2 & { getID: () => unknown }).getID();
        if ((field_5024!.method_1177 as (arg0: typeof var3) => { field_1237: number; field_1239: number; field_1238: Packet; field_1276: number; field_1277: number; })(var3) !== undefined) {
            (var2 as typeof var2 & { method_219: (arg0: unknown) => void }).method_219(
                (
                    (
                        field_5024!.method_1177 as (arg0: typeof var3) => {
                            field_1237: number;
                            field_1239: number;
                            field_1238: Packet;
                            field_1276: number;
                            field_1277: number;
                        }
                    )(var3) as {
                        field_1276: unknown;
                    }
                ).field_1276
            );
            (var2 as typeof var2 & { method_221: (arg0: unknown) => void }).method_221(
                (
                    (
                        field_5024!.method_1177 as (arg0: typeof var3) => {
                            field_1237: number;
                            field_1239: number;
                            field_1238: Packet;
                            field_1276: number;
                            field_1277: number;
                        }
                    )(var3) as {
                        field_1277: unknown;
                    }
                ).field_1277
            );
        }
    }
    (field_5010 as typeof field_5010 & { method_147: () => void }).method_147();
    if (field_5033 === null) {
        field_5033 = new Array<number>(var1);
        field_5034 = new Array<Js5Index | null>(var1);
        for (let var4 = 0; var4 < var1; var4++) {
            field_5033[var4] = field_5029;
            field_5034[var4] = null;
        }
        field_5012 = new Js5MemoryCache({
            cacheSize: field_5004,
            field_1233: field_5005
        });
        field_5013 = new Js5MemoryCache({
            cacheSize: 0xffffffff,
            field_1233: field_5005
        });
        let var5: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var5 = new FileSystemFileAPI(field_5009 as string | undefined, GameShell.method_962().method_834());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var5 = new IndexedDBFileAPI(field_5009, field_5003);
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var5 = new class_144(field_5009, GameShell.method_962().method_834());
        } else {
            throw new Error('1179 ');
        }

        field_5014 = (
            Js5DiskCache as ((arg0: { field_1268: unknown; field_1269: unknown; field_1270: {} }) => {
                method_1126: () => string;
                method_1159: (
                    arg0: { getID: () => number; method_217: () => unknown; method_214: () => unknown },
                    arg1: number,
                    arg2: { method_1162: () => number }
                ) => void;
                method_147: () => void;
                ready: () => boolean;
                method_138: () => undefined;
                method_1156: (
                    arg0: { getID: () => number; method_217: () => unknown; method_214: () => unknown },
                    arg1: number,
                    arg2: ArrayBuffer,
                    arg3: number,
                    arg4: number
                ) => void;
                method_1171: (
                    arg0: { getID: () => number; method_217: () => unknown; method_214: () => unknown },
                    arg1: number,
                    arg2: { method_1152: (arg0: number) => number; method_1151: (arg0: number) => number; method_1162: () => number }
                ) => number;
                method_1172: (
                    arg0: { getID: () => number; method_217: () => unknown; method_214: () => unknown },
                    arg1: number,
                    arg2: { method_1152: (arg0: number) => number; method_1151: (arg0: number) => number; method_1162: () => number },
                    arg3: (
                        arg0: { getID: () => unknown; method_217: () => unknown; method_214: () => unknown },
                        arg1: number,
                        arg2: unknown
                    ) => void,
                    arg4: (arg0: { getID: () => unknown; method_217: () => unknown; method_214: () => unknown }, arg1: number) => void
                ) => undefined;
                method_1160: () => void;
                method_25: () => void;
                resetPool: () => void;
            }) &
                typeof Js5DiskCache
        )({
            field_1268: var5,
            field_1269: field_5011,
            field_1270: field_5010
        });
        field_5015 = new Array<number[]>((field_5010 as typeof field_5010 & { method_145: () => number }).method_145() + 1);
        for (let var6 = 0; var6 < field_5015.length; var6++) {
            (field_5015[var6] as number[] | Record<number, number>) = {};
        }
        field_5017 = new Array<
            {
                messageType: number;
                field_1278: number;
                field_480: number;
                field_1287: unknown;
                field_1288: boolean;
                field_1289: boolean;
                field_1290: number | undefined;
                field_1281: boolean;
                field_1291: boolean;
                field_1236: unknown;
                field_1235: unknown;
                priority: number;
                unlink: () => void;
            }[]
        >(field_5015.length);
        for (let var7 = 0; var7 < field_5015.length; var7++) {
            (field_5017[var7] as
                | {
                      messageType: number;
                      field_1278: number;
                      field_480: number;
                      field_1287: unknown;
                      field_1288: boolean;
                      field_1289: boolean;
                      field_1290: number | undefined;
                      field_1281: boolean;
                      field_1291: boolean;
                      field_1236: unknown;
                      field_1235: unknown;
                      priority: number;
                      unlink: () => void;
                  }[]
                | Record<
                      number,
                      {
                          messageType: number;
                          field_1278: number;
                          field_480: number;
                          field_1287: unknown;
                          field_1288: boolean;
                          field_1289: boolean;
                          field_1290: number | undefined;
                          field_1281: boolean;
                          field_1291: boolean;
                          field_1236: unknown;
                          field_1235: unknown;
                          priority: number;
                          unlink: () => void;
                      }
                  >) = {};
        }
    } else {
        for (let var8 = 0; var8 < var1; var8++) {
            if (field_5034![var8] !== null) {
                const var9 = field_5024!.method_1177(var8);
                if (field_5034![var8]!.method_1161() !== var9.field_1239 || field_5034![var8]!.method_1163() !== var9.field_1237) {
                    field_5034![var8] = null;
                    field_5033[var8] = field_5029;
                }
            }
        }
        method_4414();
    }
    field_5026 = null;
    field_5025 = false;
};

// 789 obf: bootstrap.bzb.D
const method_4421 = function method_4434(): void {
    throw new (Error as (new (arg0: string, arg1: typeof arguments) => Error) & typeof Error)('1180 ', arguments);
};

// 789 obf: bootstrap.bzb.m
const method_4422 = (arg0: class_25): void => {
    if ((field_5010 as typeof field_5010 & { getByID: (arg0: unknown) => unknown }).getByID(arg0.getID()) !== arg0) {
        throw new Error('1181 ');
    }
};

// 789 obf: bootstrap.bzb.Z
const method_4423 = (arg0: class_25) => {
    if (arg0.method_217() === undefined) {
        return field_5012;
    } else {
        return field_5013;
    }
};

// 789 obf: bootstrap.bzb.u
method_4414 = Js5ResourceProvider.method_147;

// 789 obf: bootstrap.bzb.n
const method_4424 = Js5ResourceProvider.method_129;

// 789 obf: bootstrap.bzb.k
const method_4425 = Js5ResourceProvider.method_858;

// 789 obf: bootstrap.bzb.h
const method_4426 = Js5ResourceProvider.method_130;

// 789 obf: bootstrap.bzb.Y
const method_4427 = Js5ResourceProvider.getFile;

// 789 obf: bootstrap.bzb.q
const method_4428 = (arg0: class_25, arg1: number, arg2: { data: ArrayBuffer; field_942: unknown; crc: unknown }[]): void => {
    let var1: unknown;

    const var2 = arg0.getID();
    if (arg1 === field_5028) {
        for (var1 in arg2) {
            const var3 = parseInt(var1 as string);
            const var4: {
                // 789 obf: bootstrap.data
                data: ArrayBuffer;
                // 789 obf: bootstrap._jbn
                field_942: unknown;
                // 789 obf: bootstrap.crc
                crc: unknown;
            } = arg2[var3];
            if (var3 === field_5028) {
                const var5 = field_5024!.method_1177(var2);
                field_5034![var2] = new Js5Index({
                    field_1237: var5.field_1237,
                    field_1238: var5.field_1238,
                    field_1239: var5.field_1239,
                    packet: new Packet(undefined, var4.data)
                });
                field_5033![var2] = field_5032;
                break;
            }
        }
    }
    for (var1 in arg2) {
        const var6 = parseInt(var1 as string);
        const var7: {
            // 789 obf: bootstrap.data
            data: ArrayBuffer;
            // 789 obf: bootstrap._jbn
            field_942: unknown;
            // 789 obf: bootstrap.crc
            crc: unknown;
        } = arg2[var6];
        if (var6 === field_5028) {
            continue;
        }

        const var8 = field_5034![var2];
        method_4423(arg0).method_1156(var2, var6, var7.field_942, var7.crc, var7.data);
    }
    field_5016[field_5015[var2][arg1]]--;
    delete field_5015[var2][arg1];
};

// 789 obf: bootstrap.bzb.M
const method_4429 = (
    arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    },
    arg1: number
): void => {
    const var1 = arg0.getID();
    if (arg1 === field_5028) {
        field_5007!.postMessage({
            messageType: Js5WorkerMessageType.field_1261,
            field_1278: var1,
            field_1237: field_5024!.method_1177(var1).field_1237
        });
        field_5033![var1] = field_5031;
    }
    field_5016[field_5015[var1][arg1]]--;
    delete field_5015[var1][arg1];
};

// 789 obf: bootstrap.bzb.y
method_4415 = (arg0, arg1: number, arg2?: number) => {
    if (!field_5014.ready()) {
        return true;
    }
    const var1 = arg0.getID();
    let var2:
        | Js5Index
        | { method_1153: (arg0?: number) => number; method_1152: (arg0?: number) => number; method_1151: (arg0?: number) => number }
        | null;
    if (arg1 === field_5028) {
        var2 = {
            // 789 obf: bootstrap.bzb._mvr
            method_1153(arg0?: unknown): number {
                return 1;
            },

            // 789 obf: bootstrap.bzb._mvw
            method_1152(arg0?: unknown) {
                return field_5024!.method_1177(var1).field_1237;
            },

            // 789 obf: bootstrap.bzb._mvy
            method_1151(arg0?: unknown) {
                return field_5024!.method_1177(var1).field_1239;
            }
        };
    } else {
        var2 = field_5034![var1];
    }
    const var3 = (
        field_5014.method_1171 as ((arg0_2: typeof arg0, arg1: number, arg2: typeof var2) => number) & typeof field_5014.method_1171
    )(arg0, arg1, var2);
    if (var3 === class_95.field_1266) {
        return false;
    } else if (var3 === class_95.field_1267) {
        return true;
    }

    let var4: number = Priority.LOW;
    if (arg2 !== undefined && arg2 !== null) {
        var4 = arg2;
    }
    let var5 = 0;
    for (let var6 = 0; var6 <= var4; var6++) {
        var5 += field_5016[var6];
    }
    if (var5 >= field_5001) {
        return;
    }
    if (field_5015[var1][arg1] !== undefined) {
        return true;
    }
    field_5015[var1][arg1] = var4;
    field_5016[var4]++;
    if (arg1 === field_5028) {
        field_5033![var1] = field_5030;
    }
    (
        field_5014.method_1172 as ((
            arg0_2: typeof arg0,
            arg1: number,
            arg2: typeof var2,
            arg3: typeof method_4428,
            arg4: typeof method_4429
        ) => ReturnType<typeof field_5014.method_1172>) &
            typeof field_5014.method_1172
    )(arg0, arg1, var2, method_4428, method_4429);
    return true;
};

// 789 obf: bootstrap.bzb.X
method_4416 = (arg0, arg1: number, arg2: number, arg3?: number, arg4?: boolean) => {
    let var1: number = Priority.LOW;
    if (arg3 !== undefined && arg3 !== null) {
        var1 = arg3;
    }
    if (field_5019 >= field_5002) {
        return;
    }
    if (arg0.method_216() && !arg0.method_223()) {
        return;
    }
    const var2 = arg0.getID();
    const var3 = field_5017[var2][arg1];
    if (var3 !== undefined) {
        if (var3.field_1291) {
            return;
        }
        if (var1 >= var3.priority) {
            return;
        }
        var3.unlink();
    }
    const var4 = field_5034![var2];
    const var5 = {
        messageType: Js5WorkerMessageType.field_1262,
        field_1278: var2,
        field_480: arg1,
        field_1287: field_5034![var2]!.method_1153(arg1),
        field_1288: arg0.method_215() === true,
        field_1289: arg0.method_216() === true,
        field_1290: arg0.method_216() === true ? arg2 : undefined,
        field_1281: arg4 ?? true,
        field_1291: false,
        field_1236: var4!.method_1152(arg1),
        field_1235: var4!.method_1151(arg1)
    };
    (field_5018.add as ((arg0: typeof var5, arg1: number) => boolean) & typeof field_5018.add)(var5, field_5020 - var1);
    (field_5017[var2][arg1] as
        | {
              messageType: number;
              field_1278: number;
              field_480: number;
              field_1287: unknown;
              field_1288: boolean;
              field_1289: boolean;
              field_1290: number | undefined;
              field_1281: boolean;
              field_1291: boolean;
              field_1236: unknown;
              field_1235: unknown;
              priority: number;
              unlink: () => void;
          }
        | {
              messageType: 30;
              field_1278: number;
              field_480: number;
              field_1287: number;
              field_1288: boolean;
              field_1289: boolean;
              field_1290: number | undefined;
              field_1281: boolean;
              field_1291: boolean;
              field_1236: number;
              field_1235: number;
          }) = var5;
};

// 789 obf: bootstrap.bzb.z
const method_4430 = Js5ResourceProvider.method_138;

// 789 obf: bootstrap.bzb.a
const method_4431 = Js5ResourceProvider.method_1185;

// 789 obf: bootstrap.bzb.T
const method_4432 = Js5ResourceProvider.method_1187;

// 789 obf: bootstrap.bzb.R
const method_4433 = Js5ResourceProvider.method_1188;

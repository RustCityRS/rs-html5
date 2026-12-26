import type { Js5ArchiveSettings } from '../Js5ArchiveSettings';
import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { DiskCache } from './DiskCache';
import { Js5CacheStatus } from './Js5CacheStatus';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 858 obf: bootstrap.bqs

// 858 obf: bootstrap.bqs

// 858 obf: bootstrap.bqs.v
const field_3530 = 1;
// 858 obf: bootstrap.bqs.k
const field_3531 = 0xffffffff;
// 858 obf: bootstrap.bqs.u
const field_3532 = field_3531 - field_3530;
// 858 obf: bootstrap.bqs.i
const field_3533 = false;
// 858 obf: bootstrap.bqs.x
const field_3534 = false;
// 858 mapped synthetic binding
const indexFlushDelay = 1500;
// 858 obf: bootstrap.bqs.t
const field_3535 = 1e3;
// 858 obf: bootstrap.bqs.s
const field_3536 = 5242880;
// 858 obf: bootstrap.bqs.n
const field_3537 = 300;
// 858 obf: bootstrap.bqs.b
const field_3538 = 2;
// 858 obf: bootstrap.bqs.o
const field_3539 = 'version';
// 858 obf: bootstrap.bqs.g
const field_3540 = 1;
// 858 obf: bootstrap.bqs.a
const field_3541 = 0;
// 858 obf: bootstrap.bqs.m
const field_3542 = 1;
// 858 obf: bootstrap.bqs.q
const field_3543 = 2;
// 858 obf: bootstrap.bqs.e
const field_3544 = 3;
// 858 obf: bootstrap.bqs.h
const field_3545 = 4;
// 858 obf: bootstrap.bqs.j
const field_3546 = 5;
// 858 obf: bootstrap.bqs.r
const field_3547 = 6;

// 858 obf: bootstrap.bqs.d
// 858 obf: bootstrap.bqs
export const Js5DiskCache = ((arg0) => {
    let var1: {
        method_959: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_958: (arg0: number) => unknown;
        method_960: (arg0: number) => void;
        serialize: () => unknown;
        getGroupCount: () => number;
        getSize: () => number;
        getFirst: () => unknown;
        getNext: () => unknown;
        getHighestGroupId: () => number;
    }[];
    let var2: {
        // 858 obf: bootstrap.getByID
        getByID: (arg0: number) => unknown;

        // 858 obf: bootstrap._ual
        method_382: () => number;

        // 858 obf: bootstrap._bmi
        getFirst: () => unknown;

        // 858 obf: bootstrap._bmk
        getNext: () => unknown;
    };
    let method_6531: (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;

        // 858 obf: bootstrap._nja
        isLocalised: () => unknown;
    }) => void;
    let method_6538: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => number;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_6539: (
        arg0: { method_374: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._nhj
            getHighestGroupId: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var6: ReturnType<NonNullable<typeof DiskCache>>;
    let var7: unknown;
    let var8: {
        // 858 obf: bootstrap._lql
        code: unknown;
    };

    let var9: number;
    let var10 = false;

    const dirtyIndexes = new Set();
    let flushAt = Infinity;
    let var11 = 0;
    let var12 = field_3541;
    let var13: number;

    const method_6517 = (arg0: number): number => {
        let var1 = (var2.getByID(arg0) as { method_375: () => unknown }).method_375();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_3530;
    };

    const method_6518 = (arg0: { method_374: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_374());

    const method_6519 = (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => unknown;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_374() !== undefined) {
            var1 +=
                (method_6518 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_6518)(arg0, arg1) + '-' + arg0.method_374();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.isLocalised()) {
            var1 += '-' + var8.code;
        }
        return var1;
    };

    const method_6520 = (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => unknown;

        // 858 obf: bootstrap._nja
        isLocalised: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.isLocalised()) {
            var1 += '-' + var8.code;
        }
        return var1;
    };

    const method_6521 = (): void => {
        var1 = new Array<{
            // 858 obf: bootstrap._xof
            method_959: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 858 obf: bootstrap._xod
            method_958: (arg0: number) => unknown;

            // 858 obf: bootstrap._xog
            method_960: (arg0: number) => void;

            // 858 obf: bootstrap._bdb
            serialize: () => unknown;

            // 858 obf: bootstrap._nhh
            getGroupCount: () => number;

            // 858 obf: bootstrap.getSize
            getSize: () => number;

            // 858 obf: bootstrap._bmi
            getFirst: () => unknown;

            // 858 obf: bootstrap._bmk
            getNext: () => unknown;

            // 858 obf: bootstrap._nhj
            getHighestGroupId: () => number;
        }>(var2.method_382() + 1);
        dirtyIndexes.clear();
        flushAt = Infinity;
    };

    const method_6522 = (arg0: number, arg1: number): number => {
        if (arg1 > field_3532) {
            return method_6517(arg0) - 1 + (arg1 - field_3531);
        }
        return arg1;
    };

    const method_6523 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        let var1_2 = var1[arg0];
        if (var1_2 === undefined) {
            method_6527(
                var2.getByID(arg0) as {
                    // 858 obf: bootstrap._bfv
                    getID: () => number;
                }
            );
            var1_2 = var1[arg0];
        }
        arg1 = method_6522(arg0, arg1);
        var1_2.method_959(arg1, arg2, arg3, arg4);
    };

    const method_6524 = (arg0: number, arg1: number) => {
        const var1_2 = var1[arg0];
        if (var1_2 === undefined) {
            return undefined;
        }
        arg1 = method_6522(arg0, arg1);
        return var1_2.method_958(arg1);
    };

    const method_6525 = (arg0: number, arg1: number): void => {
        const var1_2 = var1[arg0];
        if (var1_2 !== undefined) {
            arg1 = method_6522(arg0, arg1);
            var1_2.method_960(arg1);
        }
    };

    const method_6526 = (arg0: { getID: () => unknown }): void => {
        if (!dirtyIndexes.size) {
            flushAt = Date.now() + indexFlushDelay;
        }
        dirtyIndexes.add(arg0.getID());
    };

    const method_6527 = (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    }): void => {
        const var1_2 = arg0.getID();
        (var1[var1_2] as
            | {
                  method_959: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_958: (arg0: number) => unknown;
                  method_960: (arg0: number) => void;
                  serialize: () => unknown;
                  getGroupCount: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  getHighestGroupId: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_6517(var1_2));
        method_6526(arg0);
    };

    const method_6528 = (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1?: ArrayBuffer
    ) => {
        const var1_2 = arg0.getID();
        if (arg1 === undefined || arg1 === null || arg1.byteLength === 0) {
            return;
        }
        let var2: Js5DiskFileFormat = ((var1[var1_2] as
            | {
                  method_959: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_958: (arg0: number) => unknown;
                  method_960: (arg0: number) => void;
                  serialize: () => unknown;
                  getGroupCount: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  getHighestGroupId: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1297 ');
        }
        const var3 = var2.getGroupCount();
        const var4 = method_6517(var1_2);
        if (var3 < var4) {
            var2 = (var1[var1_2] as
                | {
                      method_959: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_958: (arg0: number) => unknown;
                      method_960: (arg0: number) => void;
                      serialize: () => unknown;
                      getGroupCount: () => number;
                      getSize: () => number;
                      getFirst: () => unknown;
                      getNext: () => unknown;
                      getHighestGroupId: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_3530; var5++) {
                const var6 = var2.method_958(var3 - 1 - var5);
                if (var6 !== undefined) {
                    var2.method_960(var3 - 1 - var5);
                    const var7 = method_6522(var1_2, field_3531 - var5);
                    (
                        var2.method_959 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_959
                    )(var7, var6.crc, var6.version, var6.bytes);
                }
            }
            method_6526(arg0);
        }
    };

    const method_6529 = (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => unknown;

        // 858 obf: bootstrap._nja
        isLocalised: () => unknown;
    }): void => {
        (
            var6.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var6.readFile>) &
                typeof var6.readFile
        )(
            method_6520(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_6528 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_6528)(arg0, arg1);
                } catch ($ex) {
                    var6.deleteFile(method_6520(arg0));
                    (method_6527 as ((arg0_2: typeof arg0) => void) & typeof method_6527)(arg0);
                }
                var9--;
            },
            (arg0?: unknown): void => {
                var9--;
            }
        );
    };

    const method_6530 = (): void => {
        method_6521();
        var9 = 0;
        for (let var1 = var2.getFirst(); var1 !== undefined; var1 = var2.getNext()) {
            var9++;
            method_6529(
                var1 as {
                    // 858 obf: bootstrap._bfv
                    getID: () => unknown;

                    // 858 obf: bootstrap._nja
                    isLocalised: () => unknown;
                }
            );
        }
    };

    method_6531 = (arg0): void => {
        const var1_2 = arg0.getID();
        const index = var1[var1_2];
        var6.writeFile(method_6520(arg0), index.serialize(), false, undefined, () => {
            if (var1[var1_2] === index) {
                method_6526(arg0);
            }
        });
    };

    const method_6532 = (
        arg0: {
            // 858 obf: bootstrap._njj
            method_377: () => number;

            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: { getSize: () => number; getFirst: () => unknown; getNext: () => unknown; getHighestGroupId: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_377();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3 = 0;
        for (let var4 = arg1.getFirst(); var4 !== undefined; var4 = arg1.getNext()) {
            if ((var6.method_878() as number) >= field_3537 || var2 <= var1 || (arg2 !== undefined && var3 >= arg2)) {
                break;
            }
            var14.method_707(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3;
    };

    const var14 = {
        // 858 obf: bootstrap.bqs._dry
        method_709() {
            if (var6 === undefined) {
                return 'No filesystem';
            } else {
                return var6.method_709();
            }
        },

        method_384(): void {
            for (let var1_2 = var2.getFirst(); var1_2 !== undefined; var1_2 = var2.getNext()) {
                const var2_2 = (var1_2 as typeof var1_2 & { getID: () => unknown }).getID();
                const var3 = var1[var2_2 as number];
                if (var3 === undefined) {
                    continue;
                }
                if ((method_6517 as ((arg0: typeof var2_2) => number) & typeof method_6517)(var2_2) > var3.getGroupCount()) {
                    (
                        method_6528 as ((
                            arg0: {
                                // 858 obf: bootstrap._bfv
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_6528
                    )(
                        var1_2 as {
                            // 858 obf: bootstrap._bfv
                            getID: () => number;
                        },
                        var3.serialize()
                    );
                }
            }
        },

        ready(): boolean {
            return var10 && var6.ready();
        },

        service() {
            if (var10) {
                const var1_2 = Date.now();
                if (var1_2 >= flushAt) {
                    flushIndexes();
                }
                if (var1_2 - var11 > field_3535) {
                    var11 = var1_2;
                    let var2_2 = field_3536;
                    for (let var3 = var2.getFirst(); var3 !== undefined && var2_2 > 0; var3 = var2.getNext()) {
                        const var4 = var1[(var3 as typeof var3 & { getID: () => number }).getID()];
                        if (var4 === undefined) {
                            continue;
                        }
                        var2_2 -= method_6532(
                            var3 as {
                                // 858 obf: bootstrap._njj
                                method_377: () => number;

                                // 858 obf: bootstrap._bfv
                                getID: () => number;

                                // 858 obf: bootstrap._njf
                                method_374: () => unknown;

                                // 858 obf: bootstrap._nja
                                isLocalised: () => unknown;
                            },
                            var4,
                            var2_2
                        );
                    }
                    if (var6 !== undefined) {
                        var6.method_876();
                    }
                }
                return;
            }
            if (var12 === field_3541) {
                var6 = DiskCache(
                    var7 as
                        | {
                              method_876: () => void;
                              method_709: () => unknown;
                              method_877: () => void;
                              ready: () => unknown;
                              writeFile: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: (arg0: unknown) => void,
                                  arg4: (arg0: unknown, arg1?: unknown) => void
                              ) => void;
                              readFile: (
                                  arg0: unknown,
                                  arg1: (arg0: unknown, arg1: unknown) => void,
                                  arg2: (arg0: unknown, arg1?: unknown) => void
                              ) => void;
                              deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;
                              reset: (arg0: () => void, arg1: unknown) => void;
                              listFiles: (arg0: unknown, arg1: unknown) => void;
                          }
                        | undefined
                );
                var13 = 0;
                (
                    var6.readFile as ((
                        arg0: string,
                        arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                        arg2: (arg0?: unknown, arg1?: unknown) => void
                    ) => ReturnType<typeof var6.readFile>) &
                        typeof var6.readFile
                )(
                    field_3539,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var13 = new Uint8Array(arg1)[0];
                        }
                        var12 = field_3545;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var12 = field_3545;
                    }
                );
                var12 = field_3544;
            }
            if (var12 === field_3544) {
                return;
            }
            if (var12 === field_3545) {
                const var5 = false;
                if (var13 > field_3538) {
                    throw new Error('1299 ' + var13);
                }
                if (var13 < 2) {
                    method_6534();
                    var13 = 2;
                }
                if (var5) {
                    method_6533();
                }
                var12 = field_3546;
            }
            if (var12 === field_3546) {
                method_6530();
                var12 = field_3547;
            }
            if (var12 === field_3547) {
                if (var9 === 0) {
                    var30();
                    var10 = true;
                }
            }
        },

        // 858 obf: bootstrap.bqs._how
        method_704(arg0: Js5ArchiveSettings, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): void {
            const var1 = arg0.getID();
            const var2 = 16 + arg2.byteLength + 8;
            const var3 = method_6519(arg0, arg1);
            const var4 = new Packet(var2);
            var4.p4(arg1);
            var4.p4(arg2.byteLength);
            var4.p4(arg3);
            var4.p4(arg4);
            var4.pArrayBuffer(arg2, 0, arg2.byteLength);
            var4.p4(arg3);
            var4.p4(arg4);
            var6.writeFile(
                method_6519(arg0, arg1),
                var4.getData(),
                arg0.method_374() !== undefined,
                (arg0_2?: unknown): void => {
                    method_6523(var1, arg1, arg3, arg4, var2);
                    method_6526(arg0);
                },
                method_6535
            );
        },

        // 858 obf: bootstrap.bqs._lli
        method_1041(arg0: Js5ArchiveSettings, arg1: number, arg2: Js5Index): number {
            const var1 = arg0.getID();
            const var2 = var6.getFileStatus(method_6519(arg0, arg1));
            if (var2 !== undefined) {
                return Js5CacheStatus.field_1077;
            }
            const var3 = method_6524(var1, arg1);
            if (var3 === undefined) {
                return Js5CacheStatus.field_1076;
            }
            if ((var3 as typeof var3 & { crc: unknown }).crc !== arg2.getCRC(arg1) || (var3 as typeof var3 & { version: unknown }).version !== arg2.getVersion(arg1)) {
                var14.method_707(arg0, arg1, arg2);
                return Js5CacheStatus.field_1076;
            }
            return Js5CacheStatus.field_1075;
        },

        method_1042(
            arg0: Js5ArchiveSettings,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 858 obf: bootstrap._bfv
                    getID: () => number;

                    // 858 obf: bootstrap._njf
                    method_374: () => unknown;

                    // 858 obf: bootstrap._nja
                    isLocalised: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 858 obf: bootstrap._bfv
                    getID: () => number;

                    // 858 obf: bootstrap._njf
                    method_374: () => unknown;

                    // 858 obf: bootstrap._nja
                    isLocalised: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1 = arg0.getID();
            const method_6536 = (): void => {
                method_6525(var1, arg1);
                method_6526(arg0);
                arg4(arg0, arg1);
            };

            const method_6537 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_6536();
                    return;
                }
                const var1 = new Packet(undefined, arg1_2);
                const var2_2 = {};
                while (var1.getPos() < var1.getSize()) {
                    try {
                        if (!method_6538(arg0, arg1, arg2, arg3, arg4, var1, var2_2 as { crc: number; version: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var14.method_707(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_374() === undefined) {
                        break;
                    }
                }
                method_6539(arg0, arg1, arg2, var2_2 as unknown[]);
                arg3(arg0, arg1, var2_2);
            };
            if (var6.method_879(method_6519(arg0, arg1), DiskCache.field_917)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var6.readFile as ((arg0: string, arg1: typeof method_6537, arg2: typeof method_6536) => ReturnType<typeof var6.readFile>) &
                    typeof var6.readFile
            )(method_6519(arg0, arg1), method_6537, method_6536);
        },

        method_707(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_374() === undefined || arg1 > field_3532) {
                method_6525(var1, arg1);
            } else {
                const var2 = (method_6518 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_6518)(arg0, arg1);
                const var3 = arg0.method_374();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.getHighestGroupId() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    method_6525(var1, var5);
                }
            }
            method_6526(arg0);
            var6.deleteFile(method_6519(arg0, arg1), method_6540, method_6541);
        },

        method_708(): void {
            method_6534();
        },

        method_5(): void {
            DiskCache.printStacks();
        }
    } as {
        // 858 obf: bootstrap.bqs._dry
        method_709: () => string;

        // 858 obf: bootstrap.bqs._hpd
        method_707: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => number;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number,
            arg2: {
                // 858 obf: bootstrap._nhj
                getHighestGroupId: () => number;
            }
        ) => void;

        // 858 obf: bootstrap.bqs._lle
        method_384: () => void;

        // 858 obf: bootstrap.bqs._jn
        ready: () => boolean;

        // 858 obf: bootstrap.bqs._pk
        service: () => undefined;

        // 858 obf: bootstrap.bqs._how
        method_704: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => number;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 858 obf: bootstrap.bqs._lli
        method_1041: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => number;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 858 obf: bootstrap.bqs._czk
        method_1042: (
            arg0: Js5ArchiveSettings,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 858 obf: bootstrap._bfv
                    getID: () => number;

                    // 858 obf: bootstrap._njf
                    method_374: () => unknown;

                    // 858 obf: bootstrap._nja
                    isLocalised: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 858 obf: bootstrap._bfv
                    getID: () => number;

                    // 858 obf: bootstrap._njf
                    method_374: () => unknown;

                    // 858 obf: bootstrap._nja
                    isLocalised: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 858 obf: bootstrap.bqs._hpf
        method_708: () => void;

        // 858 obf: bootstrap.bqs._hbb
        method_5: () => void;

        // 858 obf: bootstrap.bqs._jvz
        resetPool: () => void;
    };

    const var30 = var14.method_384;
    if (arg0.field_1078 === undefined || arg0.field_1079 === undefined || arg0.field_1080 === undefined) {
        throw new Error('1298 ');
    }
    var7 = arg0.field_1078;
    var8 = arg0.field_1079;
    var2 = arg0.field_1080;

    const method_6533 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_3538;
        var6.writeFile(field_3539, var1, false);
    };

    const method_6534 = (): void => {
        (var6.reset as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var6.reset>) & typeof var6.reset)(
            undefined,
            (arg0?: unknown): void => {}
        );
        method_6521();
        method_6533();
    };

    function flushIndexes(): void {
        const pending = Array.from(dirtyIndexes);
        dirtyIndexes.clear();
        flushAt = Infinity;
        for (const id of pending) {
            if (var1[id as number]) {
                method_6531(
                    var2.getByID(id as number) as {
                        // 858 obf: bootstrap._bfv
                        getID: () => number;

                        // 858 obf: bootstrap._nja
                        isLocalised: () => unknown;
                    }
                );
            }
        }
    }

    const method_6535 = (arg0?: unknown, arg1?: unknown): void => {};

    const var34 = var14.method_1041;

    const var35 = var14.method_1042;
    method_6538 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => number;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ): boolean => {
        const var1 = arg0.getID();
        const var2 = arg5.g4();
        const var3 = arg5.g4();
        const var4 = arg5.g4s();
        const var5 = arg5.g4s();
        const var6 = arg5.getPos();
        arg5.setPos(var6 + var3);
        const var7 = arg5.g4s();
        const var8 = arg5.g4s();
        if (var4 !== var7 || var5 !== var8) {
            var14.method_707(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.getCRC(var2)) {
            var14.method_707(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.getVersion(var2)) {
            var14.method_707(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.gArrayBuffer(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            version: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_6524(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_6523(var1, var2, var4, var5, var12);
            method_6526(arg0);
        } else if ((var11 as typeof var11 & { crc: number }).crc !== var4 || (var11 as typeof var11 & { version: number }).version !== var5 || (var11 as typeof var11 & { bytes: number }).bytes !== var12) {
            method_6523(var1, var2, var4, var5, var12);
            method_6526(arg0);
        }

        return true;
    };

    method_6539 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_374() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_3532) {
                method_6525(var1, arg1);
            } else {
                const var2 = (method_6518 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_6518)(arg0, arg1);
                const var3 = arg0.method_374();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.getHighestGroupId() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_6525(var1, var5);
                    }
                }
            }
            method_6526(arg0);
        }
    };

    const method_6540 = (arg0?: unknown): void => {};

    const method_6541 = (arg0?: unknown, arg1?: unknown): void => {};

    const var38 = var14.method_707;

    const var39 = var14.method_708;

    var14.resetPool = flushIndexes;
    return var14;
}) as ((arg0: {
    // 858 obf: bootstrap._llf
    field_1078: unknown;
    // 858 obf: bootstrap._qk
    field_1079: { code: unknown };
    // 858 obf: bootstrap._llh
    field_1080: { getByID: (arg0: number) => unknown; method_382: () => number; getFirst: () => unknown; getNext: () => unknown };
}) => {
    method_709: () => string;
    method_707: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._nhj
            getHighestGroupId: () => number;
        }
    ) => void;
    method_384: () => void;
    ready: () => boolean;
    service: () => undefined;
    method_704: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1041: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number,
        arg2: { getCRC: (arg0: number) => unknown; getVersion: (arg0: number) => unknown; getHighestGroupId: () => number }
    ) => number;
    method_1042: (
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._njf
            method_374: () => unknown;

            // 858 obf: bootstrap._nja
            isLocalised: () => unknown;
        },
        arg1: number,
        arg2: { getCRC: (arg0: number) => number; getVersion: (arg0: number) => number; getHighestGroupId: () => number },
        arg3: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => unknown;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 858 obf: bootstrap._bfv
                getID: () => unknown;

                // 858 obf: bootstrap._njf
                method_374: () => unknown;

                // 858 obf: bootstrap._nja
                isLocalised: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_708: () => void;
    method_5: () => void;
    resetPool: () => void;
}) & {
    // 858 obf: bootstrap.bqs._llk
    field_1081: number;
};
// 858 obf: bootstrap.bqs._llk
Js5DiskCache.field_1081 = field_3531;

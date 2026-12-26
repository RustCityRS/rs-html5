import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { DiskCache } from './DiskCache';
import { Js5CacheStatus } from './Js5CacheStatus';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 855 obf: bootstrap.yg

// 855 obf: bootstrap.yg

// 855 obf: bootstrap.yg.v
const field_5440 = 1;
// 855 obf: bootstrap.yg.g
const field_5441 = 0xffffffff;
// 855 obf: bootstrap.yg.u
const field_5442 = field_5441 - field_5440;
// 855 obf: bootstrap.yg.j
const field_5443 = false;
// 855 obf: bootstrap.yg.x
const field_5444 = false;
// 855 obf: bootstrap.yg.c
const field_5445 = 3e4;
// 855 obf: bootstrap.yg.t
const field_5446 = 1e3;
// 855 obf: bootstrap.yg.s
const field_5447 = 5242880;
// 855 obf: bootstrap.yg.n
const field_5448 = 300;
// 855 obf: bootstrap.yg.b
const field_5449 = 2;
// 855 obf: bootstrap.yg.o
const field_5450 = 'version';
// 855 obf: bootstrap.yg.h
const field_5451 = 1;
// 855 obf: bootstrap.yg.a
const field_5452 = 0;
// 855 obf: bootstrap.yg.m
const field_5453 = 1;
// 855 obf: bootstrap.yg.q
const field_5454 = 2;
// 855 obf: bootstrap.yg.e
const field_5455 = 3;
// 855 obf: bootstrap.yg.i
const field_5456 = 4;
// 855 obf: bootstrap.yg.k
const field_5457 = 5;
// 855 obf: bootstrap.yg.r
const field_5458 = 6;

// 855 obf: bootstrap.yg.d
// 855 obf: bootstrap.yg
export const Js5DiskCache = ((arg0) => {
    let method_7808: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7809: (
        arg0: { method_161: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._nhy
            method_1591: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 855 obf: bootstrap._lqv
        code: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_1604: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1603: (arg0: number) => unknown;
        method_1605: (arg0: number) => void;
        method_1590: () => number;
        getSize: () => number;
        getFirst: () => unknown;
        getNext: () => unknown;
        method_1591: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 855 obf: bootstrap.getByID
        getByID: (arg0: number) => unknown;

        // 855 obf: bootstrap._ubt
        method_125: () => number;

        // 855 obf: bootstrap._blk
        getFirst: () => unknown;

        // 855 obf: bootstrap._blm
        getNext: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_5452;
    let var14: number;

    const method_7786 = (arg0: number): number => {
        let var1 = (var9.getByID(arg0) as { method_162: () => unknown }).method_162();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_5440;
    };

    const method_7787 = (arg0: { method_161: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_161());

    const method_7788 = (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => unknown;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_161() !== undefined) {
            var1 +=
                (method_7787 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7787)(arg0, arg1) + '-' + arg0.method_161();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_158()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7789 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => unknown;

        // 855 obf: bootstrap._njk
        method_158: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_158()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7790 = (): void => {
        var6 = new Array<{
            // 855 obf: bootstrap._bcq
            serialize: () => unknown;

            // 855 obf: bootstrap._xpc
            method_1604: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._xpa
            method_1603: (arg0: number) => unknown;

            // 855 obf: bootstrap._xpd
            method_1605: (arg0: number) => void;

            // 855 obf: bootstrap._nhx
            method_1590: () => number;

            // 855 obf: bootstrap.getSize
            getSize: () => number;

            // 855 obf: bootstrap._blk
            getFirst: () => unknown;

            // 855 obf: bootstrap._blm
            getNext: () => unknown;

            // 855 obf: bootstrap._nhy
            method_1591: () => number;
        }>(var9.method_125() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7791 = (arg0: number, arg1: number): number => {
        if (arg1 > field_5442) {
            return method_7786(arg0) - 1 + (arg1 - field_5441);
        }
        return arg1;
    };

    const method_7792 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        let var1 = var6[arg0];
        if (var1 === undefined) {
            method_7796(
                var9.getByID(arg0) as {
                    // 855 obf: bootstrap._bfd
                    getID: () => number;
                }
            );
            var1 = var6[arg0];
        }
        arg1 = method_7791(arg0, arg1);
        var1.method_1604(arg1, arg2, arg3, arg4);
    };

    const method_7793 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        if (var1 === undefined) {
            return undefined;
        }
        arg1 = method_7791(arg0, arg1);
        return var1.method_1603(arg1);
    };

    const method_7794 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        if (var1 !== undefined) {
            arg1 = method_7791(arg0, arg1);
            var1.method_1605(arg1);
        }
    };

    const method_7795 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7796 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1604: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1603: (arg0: number) => unknown;
                  method_1605: (arg0: number) => void;
                  method_1590: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  method_1591: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7786(var1));
        method_7795(arg0);
    };

    const method_7797 = (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1?: ArrayBuffer
    ) => {
        const var1 = arg0.getID();
        if (arg1 === undefined || arg1 === null || arg1.byteLength === 0) {
            return;
        }
        let var2:
            | {
                  // 855 obf: bootstrap._nhx
                  method_1590: () => number;

                  // 855 obf: bootstrap._xpa
                  method_1603: (arg0: number) => { crc: unknown; version: unknown; bytes: unknown };

                  // 855 obf: bootstrap._xpd
                  method_1605: (arg0: number) => void;

                  // 855 obf: bootstrap._xpc
                  method_1604: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1604: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1603: (arg0: number) => unknown;
                  method_1605: (arg0: number) => void;
                  method_1590: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  method_1591: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1224 ');
        }
        const var3 = var2.method_1590();
        const var4 = method_7786(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_1604: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_1603: (arg0: number) => unknown;
                      method_1605: (arg0: number) => void;
                      method_1590: () => number;
                      getSize: () => number;
                      getFirst: () => unknown;
                      getNext: () => unknown;
                      method_1591: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_5440; var5++) {
                const var6_2 = var2.method_1603(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_1605(var3 - 1 - var5);
                    const var7 = method_7791(var1, field_5441 - var5);
                    (
                        var2.method_1604 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_1604
                    )(var7, var6_2.crc, var6_2.version, var6_2.bytes);
                }
            }
            method_7795(arg0);
        }
    };

    const method_7798 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => unknown;

        // 855 obf: bootstrap._njk
        method_158: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7789(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7797 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7797)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7789(arg0));
                    (method_7796 as ((arg0_2: typeof arg0) => void) & typeof method_7796)(arg0);
                }
                var7--;
            },
            (arg0?: unknown): void => {
                var7--;
            }
        );
    };

    const method_7799 = (): void => {
        method_7790();
        var7 = 0;
        for (let var1 = var9.getFirst(); var1 !== undefined; var1 = var9.getNext()) {
            var7++;
            method_7798(
                var1 as {
                    // 855 obf: bootstrap._bfd
                    getID: () => unknown;

                    // 855 obf: bootstrap._njk
                    method_158: () => unknown;
                }
            );
        }
    };

    const method_7800 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;

        // 855 obf: bootstrap._njk
        method_158: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7789(arg0), var6[var1].serialize(), false);
    };

    const method_7801 = (
        arg0: {
            // 855 obf: bootstrap._njv
            method_129: () => number;

            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: { getSize: () => number; getFirst: () => unknown; getNext: () => unknown; method_1591: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_129();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.getFirst(); var4 !== undefined; var4 = arg1.getNext()) {
            if ((var3.method_1587() as number) >= field_5448 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_1585(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 855 obf: bootstrap.yg._dri
        method_1542: () => string;

        // 855 obf: bootstrap.yg._hpx
        method_1585: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: {
                // 855 obf: bootstrap._nhy
                method_1591: () => number;
            }
        ) => void;

        // 855 obf: bootstrap.yg._lll
        method_127: () => void;

        // 855 obf: bootstrap.yg._jw
        ready: () => boolean;

        // 855 obf: bootstrap.yg._pn
        service: () => undefined;

        // 855 obf: bootstrap.yg._hpo
        method_1582: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 855 obf: bootstrap.yg._llr
        method_1606: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 855 obf: bootstrap.yg._cyq
        method_1607: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 855 obf: bootstrap._bfd
                    getID: () => number;

                    // 855 obf: bootstrap._njq
                    method_161: () => unknown;

                    // 855 obf: bootstrap._njk
                    method_158: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 855 obf: bootstrap._bfd
                    getID: () => number;

                    // 855 obf: bootstrap._njq
                    method_161: () => unknown;

                    // 855 obf: bootstrap._njk
                    method_158: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 855 obf: bootstrap.yg._hpz
        method_1586: () => void;

        // 855 obf: bootstrap.yg._hcj
        method_13: () => void;

        // 855 obf: bootstrap.yg._jvq
        resetPool: () => void;
    } = {
        // 855 obf: bootstrap.yg._dri
        method_1542() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_1542();
            }
        },

        method_127(): void {
            for (let var1 = var9.getFirst(); var1 !== undefined; var1 = var9.getNext()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    continue;
                }
                if ((method_7786 as ((arg0: typeof var2) => number) & typeof method_7786)(var2) > var3.method_1590()) {
                    (
                        method_7797 as ((
                            arg0: {
                                // 855 obf: bootstrap._bfd
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7797
                    )(
                        var1 as {
                            // 855 obf: bootstrap._bfd
                            getID: () => number;
                        },
                        var3.serialize()
                    );
                }
            }
        },

        ready(): boolean {
            return var8 && var3.ready();
        },

        service() {
            if (var8) {
                const var1 = Date.now();
                if (var1 - var11 > field_5445) {
                    var11 = var1;
                    method_7804();
                }
                if (var1 - var12 > field_5446) {
                    var12 = var1;
                    let var2 = field_5447;
                    for (let var3_2 = var9.getFirst(); var3_2 !== undefined && var2 > 0; var3_2 = var9.getNext()) {
                        const var4_2 = var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()];
                        if (var4_2 === undefined) {
                            continue;
                        }
                        var2 -= method_7801(
                            var3_2 as {
                                // 855 obf: bootstrap._njv
                                method_129: () => number;

                                // 855 obf: bootstrap._bfd
                                getID: () => number;

                                // 855 obf: bootstrap._njq
                                method_161: () => unknown;

                                // 855 obf: bootstrap._njk
                                method_158: () => unknown;
                            },
                            var4_2,
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_1544();
                    }
                }
                return;
            }
            if (var13 === field_5452) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_1544: () => void;
                              method_1542: () => unknown;
                              method_1543: () => void;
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
                              method_380: (arg0: () => void, arg1: unknown) => void;
                              method_1545: (arg0: unknown, arg1: unknown) => void;
                          }
                        | undefined
                );
                var14 = 0;
                (
                    var3.readFile as ((
                        arg0: string,
                        arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                        arg2: (arg0?: unknown, arg1?: unknown) => void
                    ) => ReturnType<typeof var3.readFile>) &
                        typeof var3.readFile
                )(
                    field_5450,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_5456;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_5456;
                    }
                );
                var13 = field_5455;
            }
            if (var13 === field_5455) {
                return;
            }
            if (var13 === field_5456) {
                const var5 = false;
                if (var14 > field_5449) {
                    throw new Error('1226 ' + var14);
                }
                if (var14 < 2) {
                    method_7803();
                    var14 = 2;
                }
                if (var5) {
                    method_7802();
                }
                var13 = field_5457;
            }
            if (var13 === field_5457) {
                method_7799();
                var13 = field_5458;
            }
            if (var13 === field_5458) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 855 obf: bootstrap.yg._hpo
        method_1582(
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7788(arg0, arg1);
            const var4 = Packet(var2);
            var4.method_188(arg1);
            var4.method_188(arg2.byteLength);
            var4.method_188(arg3);
            var4.method_188(arg4);
            var4.pArrayBuffer(arg2, 0, arg2.byteLength);
            var4.method_188(arg3);
            var4.method_188(arg4);
            var3.writeFile(
                method_7788(arg0, arg1),
                var4.getData(),
                arg0.method_161() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7792(var1, arg1, arg3, arg4, var2);
                    method_7795(arg0);
                },
                method_7805
            );
        },

        // 855 obf: bootstrap.yg._llr
        method_1606(
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7788(arg0, arg1));
            if (var2 !== undefined) {
                return Js5CacheStatus.field_1847;
            }
            const var3_2 = method_7793(var1, arg1);
            if (var3_2 === undefined) {
                return Js5CacheStatus.field_1846;
            }
            if ((var3_2 as typeof var3_2 & { crc: unknown }).crc !== arg2.method_1578(arg1) || (var3_2 as typeof var3_2 & { version: unknown }).version !== arg2.method_1577(arg1)) {
                var15.method_1585(arg0, arg1, arg2);
                return Js5CacheStatus.field_1846;
            }
            return Js5CacheStatus.field_1845;
        },

        method_1607(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 855 obf: bootstrap._bfd
                    getID: () => number;

                    // 855 obf: bootstrap._njq
                    method_161: () => unknown;

                    // 855 obf: bootstrap._njk
                    method_158: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 855 obf: bootstrap._bfd
                    getID: () => number;

                    // 855 obf: bootstrap._njq
                    method_161: () => unknown;

                    // 855 obf: bootstrap._njk
                    method_158: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7806 = (): void => {
                method_7794(var1_2, arg1);
                method_7795(arg0);
                arg4(arg0, arg1);
            };

            const method_7807 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7806();
                    return;
                }
                const var1_2 = Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7808(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; version: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_1585(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_161() === undefined) {
                        break;
                    }
                }
                method_7809(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_1588(method_7788(arg0, arg1), DiskCache.field_1819)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7807, arg2: typeof method_7806) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7788(arg0, arg1), method_7807, method_7806);
        },

        method_1585(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_161() === undefined || arg1 > field_5442) {
                method_7794(var1, arg1);
            } else {
                const var2 = (method_7787 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7787)(arg0, arg1);
                const var3_2 = arg0.method_161();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_1591() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7794(var1, var5);
                }
            }
            method_7795(arg0);
            var3.deleteFile(method_7788(arg0, arg1), method_7810, method_7811);
        },

        method_1586(): void {
            method_7803();
        },

        // 855 obf: bootstrap.yg._hcj
        method_13(): void {
            DiskCache.printStacks();
        },

        // 855 obf: bootstrap.yg._jvq
        resetPool(): void {
            method_7804();
        }
    };

    const var32 = var15.method_127;
    if (arg0.field_1848 === undefined || arg0.field_1849 === undefined || arg0.field_1850 === undefined) {
        throw new Error('1225 ');
    }
    var4 = arg0.field_1848;
    var5 = arg0.field_1849;
    var9 = arg0.field_1850;

    const method_7802 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_5449;
        var3.writeFile(field_5450, var1, false);
    };

    const method_7803 = (): void => {
        (
            var3.method_380 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_380>) &
                typeof var3.method_380
        )(undefined, (arg0?: unknown): void => {});
        method_7790();
        method_7802();
    };

    const method_7804 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7800(
                    var9.getByID(var1) as {
                        // 855 obf: bootstrap._bfd
                        getID: () => number;

                        // 855 obf: bootstrap._njk
                        method_158: () => unknown;
                    }
                );
            }
        }
    };

    const method_7805 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_1606;

    const var38 = var15.method_1607;
    method_7808 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => number;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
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
            var15.method_1585(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_1578(var2)) {
            var15.method_1585(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_1577(var2)) {
            var15.method_1585(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new (Packet as typeof Packet & (new (arg0: number) => unknown))(var3);
        arg5.setPos(var6);
        arg5.method_664((var10 as { getData: () => ArrayBuffer }).getData(), 0, var3);
        (var10 as { setPos: (arg0: number) => void }).setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            version: var5,
            data: (var10 as { getData: () => { slice: (arg0: number) => unknown } }).getData().slice(0)
        };
        const var11 = method_7793(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7792(var1, var2, var4, var5, var12);
            method_7795(arg0);
        } else if ((var11 as typeof var11 & { crc: number }).crc !== var4 || (var11 as typeof var11 & { version: number }).version !== var5 || (var11 as typeof var11 & { bytes: number }).bytes !== var12) {
            method_7792(var1, var2, var4, var5, var12);
            method_7795(arg0);
        }

        return true;
    };

    method_7809 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_161() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_5442) {
                method_7794(var1, arg1);
            } else {
                const var2 = (method_7787 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7787)(arg0, arg1);
                const var3 = arg0.method_161();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_1591() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7794(var1, var5);
                    }
                }
            }
            method_7795(arg0);
        }
    };

    const method_7810 = (arg0?: unknown): void => {};

    const method_7811 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_1585;

    const var42 = var15.method_1586;

    return var15;
}) as ((arg0: {
    // 855 obf: bootstrap._lln
    field_1848: unknown;
    // 855 obf: bootstrap._qo
    field_1849: { code: unknown };
    // 855 obf: bootstrap._llp
    field_1850: { getByID: (arg0: number) => unknown; method_125: () => number; getFirst: () => unknown; getNext: () => unknown };
}) => {
    method_1542: () => string;
    method_1585: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._nhy
            method_1591: () => number;
        }
    ) => void;
    method_127: () => void;
    ready: () => boolean;
    service: () => undefined;
    method_1582: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1606: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number,
        arg2: { method_1578: (arg0: number) => unknown; method_1577: (arg0: number) => unknown; method_1591: () => number }
    ) => number;
    method_1607: (
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._njq
            method_161: () => unknown;

            // 855 obf: bootstrap._njk
            method_158: () => unknown;
        },
        arg1: number,
        arg2: { method_1578: (arg0: number) => number; method_1577: (arg0: number) => number; method_1591: () => number },
        arg3: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => unknown;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 855 obf: bootstrap._bfd
                getID: () => unknown;

                // 855 obf: bootstrap._njq
                method_161: () => unknown;

                // 855 obf: bootstrap._njk
                method_158: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_1586: () => void;
    method_13: () => void;
    resetPool: () => void;
}) & {
    // 855 obf: bootstrap.yg._llt
    field_1851: number;
};
// 855 obf: bootstrap.yg._llt
Js5DiskCache.field_1851 = field_5441;

import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { DiskCache } from './DiskCache';
import { Js5CacheStatus } from './Js5CacheStatus';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 854 obf: bootstrap.bpu

// 854 obf: bootstrap.bpu

// 854 obf: bootstrap.bpu.v
const field_5047 = 1;
// 854 obf: bootstrap.bpu.i
const field_5048 = 0xffffffff;
// 854 obf: bootstrap.bpu.u
const field_5049 = field_5048 - field_5047;
// 854 obf: bootstrap.bpu.j
const field_5050 = false;
// 854 obf: bootstrap.bpu.x
const field_5051 = false;
// 854 obf: bootstrap.bpu.c
const field_5052 = 3e4;
// 854 obf: bootstrap.bpu.t
const field_5053 = 1e3;
// 854 obf: bootstrap.bpu.s
const field_5054 = 5242880;
// 854 obf: bootstrap.bpu.n
const field_5055 = 300;
// 854 obf: bootstrap.bpu.b
const field_5056 = 2;
// 854 obf: bootstrap.bpu.o
const field_5057 = 'version';
// 854 obf: bootstrap.bpu.g
const field_5058 = 1;
// 854 obf: bootstrap.bpu.a
const field_5059 = 0;
// 854 obf: bootstrap.bpu.m
const field_5060 = 1;
// 854 obf: bootstrap.bpu.q
const field_5061 = 2;
// 854 obf: bootstrap.bpu.e
const field_5062 = 3;
// 854 obf: bootstrap.bpu.h
const field_5063 = 4;
// 854 obf: bootstrap.bpu.k
const field_5064 = 5;
// 854 obf: bootstrap.bpu.r
const field_5065 = 6;

// 854 obf: bootstrap.bpu.d
// 854 obf: bootstrap.bpu
export const Js5DiskCache = ((arg0) => {
    let method_7767: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7768: (
        arg0: { method_535: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._nid
            method_1007: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 854 obf: bootstrap._lqp
        code: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_1151: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1150: (arg0: number) => unknown;
        method_1152: (arg0: number) => void;
        method_1006: () => number;
        getSize: () => number;
        method_517: () => unknown;
        method_518: () => unknown;
        method_1007: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 854 obf: bootstrap.getByID
        getByID: (arg0: number) => unknown;

        // 854 obf: bootstrap._ubw
        method_545: () => number;

        // 854 obf: bootstrap._blp
        method_517: () => unknown;

        // 854 obf: bootstrap._blr
        method_518: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_5059;
    let var14: number;

    const method_7745 = (arg0: number): number => {
        let var1 = (var9.getByID(arg0) as { method_536: () => unknown }).method_536();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_5047;
    };

    const method_7746 = (arg0: { method_535: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_535());

    const method_7747 = (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => unknown;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_535() !== undefined) {
            var1 +=
                (method_7746 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7746)(arg0, arg1) + '-' + arg0.method_535();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_532()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7748 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => unknown;

        // 854 obf: bootstrap._njo
        method_532: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_532()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7749 = (): void => {
        var6 = new Array<{
            // 854 obf: bootstrap._bcw
            serialize: () => unknown;

            // 854 obf: bootstrap._xot
            method_1151: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._xor
            method_1150: (arg0: number) => unknown;

            // 854 obf: bootstrap._xov
            method_1152: (arg0: number) => void;

            // 854 obf: bootstrap._nib
            method_1006: () => number;

            // 854 obf: bootstrap.getSize
            getSize: () => number;

            // 854 obf: bootstrap._blp
            method_517: () => unknown;

            // 854 obf: bootstrap._blr
            method_518: () => unknown;

            // 854 obf: bootstrap._nid
            method_1007: () => number;
        }>(var9.method_545() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7750 = (arg0: number, arg1: number): number => {
        if (arg1 > field_5049) {
            return method_7745(arg0) - 1 + (arg1 - field_5048);
        }
        return arg1;
    };

    const method_7751 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        let var1 = var6[arg0];
        if (var1 === undefined) {
            method_7755(
                var9.getByID(arg0) as {
                    // 854 obf: bootstrap._bfe
                    getID: () => number;
                }
            );
            var1 = var6[arg0];
        }
        arg1 = method_7750(arg0, arg1);
        var1.method_1151(arg1, arg2, arg3, arg4);
    };

    const method_7752 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        if (var1 === undefined) {
            return undefined;
        }
        arg1 = method_7750(arg0, arg1);
        return var1.method_1150(arg1);
    };

    const method_7753 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        if (var1 !== undefined) {
            arg1 = method_7750(arg0, arg1);
            var1.method_1152(arg1);
        }
    };

    const method_7754 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7755 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1151: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1150: (arg0: number) => unknown;
                  method_1152: (arg0: number) => void;
                  method_1006: () => number;
                  getSize: () => number;
                  method_517: () => unknown;
                  method_518: () => unknown;
                  method_1007: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7745(var1));
        method_7754(arg0);
    };

    const method_7756 = (
        arg0: {
            // 854 obf: bootstrap._bfe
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
                  // 854 obf: bootstrap._nib
                  method_1006: () => number;

                  // 854 obf: bootstrap._xor
                  method_1150: (arg0: number) => { crc: unknown; version: unknown; bytes: unknown };

                  // 854 obf: bootstrap._xov
                  method_1152: (arg0: number) => void;

                  // 854 obf: bootstrap._xot
                  method_1151: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1151: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1150: (arg0: number) => unknown;
                  method_1152: (arg0: number) => void;
                  method_1006: () => number;
                  getSize: () => number;
                  method_517: () => unknown;
                  method_518: () => unknown;
                  method_1007: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1433 ');
        }
        const var3 = var2.method_1006();
        const var4 = method_7745(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_1151: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_1150: (arg0: number) => unknown;
                      method_1152: (arg0: number) => void;
                      method_1006: () => number;
                      getSize: () => number;
                      method_517: () => unknown;
                      method_518: () => unknown;
                      method_1007: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_5047; var5++) {
                const var6_2 = var2.method_1150(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_1152(var3 - 1 - var5);
                    const var7 = method_7750(var1, field_5048 - var5);
                    (
                        var2.method_1151 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_1151
                    )(var7, var6_2.crc, var6_2.version, var6_2.bytes);
                }
            }
            method_7754(arg0);
        }
    };

    const method_7757 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => unknown;

        // 854 obf: bootstrap._njo
        method_532: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7748(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7756 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7756)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7748(arg0));
                    (method_7755 as ((arg0_2: typeof arg0) => void) & typeof method_7755)(arg0);
                }
                var7--;
            },
            (arg0?: unknown): void => {
                var7--;
            }
        );
    };

    const method_7758 = (): void => {
        method_7749();
        var7 = 0;
        for (let var1 = var9.method_517(); var1 !== undefined; var1 = var9.method_518()) {
            var7++;
            method_7757(
                var1 as {
                    // 854 obf: bootstrap._bfe
                    getID: () => unknown;

                    // 854 obf: bootstrap._njo
                    method_532: () => unknown;
                }
            );
        }
    };

    const method_7759 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;

        // 854 obf: bootstrap._njo
        method_532: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7748(arg0), var6[var1].serialize(), false);
    };

    const method_7760 = (
        arg0: {
            // 854 obf: bootstrap._njx
            method_538: () => number;

            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: { getSize: () => number; method_517: () => unknown; method_518: () => unknown; method_1007: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_538();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.method_517(); var4 !== undefined; var4 = arg1.method_518()) {
            if ((var3.method_1221() as number) >= field_5055 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_1161(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 854 obf: bootstrap.bpu._dru
        method_1021: () => string;

        // 854 obf: bootstrap.bpu._hph
        method_1161: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: {
                // 854 obf: bootstrap._nid
                method_1007: () => number;
            }
        ) => void;

        // 854 obf: bootstrap.bpu._lli
        method_547: () => void;

        // 854 obf: bootstrap.bpu._kd
        ready: () => boolean;

        // 854 obf: bootstrap.bpu._pu
        service: () => undefined;

        // 854 obf: bootstrap.bpu._hpb
        method_1158: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 854 obf: bootstrap.bpu._lln
        method_1223: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 854 obf: bootstrap.bpu._cyz
        method_1224: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 854 obf: bootstrap._bfe
                    getID: () => number;

                    // 854 obf: bootstrap._njs
                    method_535: () => unknown;

                    // 854 obf: bootstrap._njo
                    method_532: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 854 obf: bootstrap._bfe
                    getID: () => number;

                    // 854 obf: bootstrap._njs
                    method_535: () => unknown;

                    // 854 obf: bootstrap._njo
                    method_532: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 854 obf: bootstrap.bpu._hpj
        method_1162: () => void;

        // 854 obf: bootstrap.bpu._hbx
        method_13: () => void;

        // 854 obf: bootstrap.bpu._jvh
        resetPool: () => void;
    } = {
        // 854 obf: bootstrap.bpu._dru
        method_1021() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_1021();
            }
        },

        method_547(): void {
            for (let var1 = var9.method_517(); var1 !== undefined; var1 = var9.method_518()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    continue;
                }
                if ((method_7745 as ((arg0: typeof var2) => number) & typeof method_7745)(var2) > var3.method_1006()) {
                    (
                        method_7756 as ((
                            arg0: {
                                // 854 obf: bootstrap._bfe
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7756
                    )(
                        var1 as {
                            // 854 obf: bootstrap._bfe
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
                if (var1 - var11 > field_5052) {
                    var11 = var1;
                    method_7763();
                }
                if (var1 - var12 > field_5053) {
                    var12 = var1;
                    let var2 = field_5054;
                    for (let var3_2 = var9.method_517(); var3_2 !== undefined && var2 > 0; var3_2 = var9.method_518()) {
                        const var4_2 = var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()];
                        if (var4_2 === undefined) {
                            continue;
                        }
                        var2 -= method_7760(
                            var3_2 as {
                                // 854 obf: bootstrap._njx
                                method_538: () => number;

                                // 854 obf: bootstrap._bfe
                                getID: () => number;

                                // 854 obf: bootstrap._njs
                                method_535: () => unknown;

                                // 854 obf: bootstrap._njo
                                method_532: () => unknown;
                            },
                            var4_2,
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_1023();
                    }
                }
                return;
            }
            if (var13 === field_5059) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_1023: () => void;
                              method_1021: () => unknown;
                              method_1022: () => void;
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
                              method_64: (arg0: () => void, arg1: unknown) => void;
                              method_1024: (arg0: unknown, arg1: unknown) => void;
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
                    field_5057,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_5063;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_5063;
                    }
                );
                var13 = field_5062;
            }
            if (var13 === field_5062) {
                return;
            }
            if (var13 === field_5063) {
                const var5 = false;
                if (var14 > field_5056) {
                    throw new Error('1435 ' + var14);
                }
                if (var14 < 2) {
                    method_7762();
                    var14 = 2;
                }
                if (var5) {
                    method_7761();
                }
                var13 = field_5064;
            }
            if (var13 === field_5064) {
                method_7758();
                var13 = field_5065;
            }
            if (var13 === field_5065) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 854 obf: bootstrap.bpu._hpb
        method_1158(
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7747(arg0, arg1);
            const var4 = Packet(var2);
            var4.method_153(arg1);
            var4.method_153(arg2.byteLength);
            var4.method_153(arg3);
            var4.method_153(arg4);
            var4.pArrayBuffer(arg2, 0, arg2.byteLength);
            var4.method_153(arg3);
            var4.method_153(arg4);
            var3.writeFile(
                method_7747(arg0, arg1),
                var4.getData(),
                arg0.method_535() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7751(var1, arg1, arg3, arg4, var2);
                    method_7754(arg0);
                },
                method_7764
            );
        },

        // 854 obf: bootstrap.bpu._lln
        method_1223(
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7747(arg0, arg1));
            if (var2 !== undefined) {
                return Js5CacheStatus.field_1333;
            }
            const var3_2 = method_7752(var1, arg1);
            if (var3_2 === undefined) {
                return Js5CacheStatus.field_1332;
            }
            if ((var3_2 as typeof var3_2 & { crc: unknown }).crc !== arg2.method_1010(arg1) || (var3_2 as typeof var3_2 & { version: unknown }).version !== arg2.method_1011(arg1)) {
                var15.method_1161(arg0, arg1, arg2);
                return Js5CacheStatus.field_1332;
            }
            return Js5CacheStatus.field_1331;
        },

        method_1224(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 854 obf: bootstrap._bfe
                    getID: () => number;

                    // 854 obf: bootstrap._njs
                    method_535: () => unknown;

                    // 854 obf: bootstrap._njo
                    method_532: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 854 obf: bootstrap._bfe
                    getID: () => number;

                    // 854 obf: bootstrap._njs
                    method_535: () => unknown;

                    // 854 obf: bootstrap._njo
                    method_532: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7765 = (): void => {
                method_7753(var1_2, arg1);
                method_7754(arg0);
                arg4(arg0, arg1);
            };

            const method_7766 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7765();
                    return;
                }
                const var1_2 = Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7767(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; version: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_1161(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_535() === undefined) {
                        break;
                    }
                }
                method_7768(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_1222(method_7747(arg0, arg1), DiskCache.field_1334)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7766, arg2: typeof method_7765) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7747(arg0, arg1), method_7766, method_7765);
        },

        method_1161(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_535() === undefined || arg1 > field_5049) {
                method_7753(var1, arg1);
            } else {
                const var2 = (method_7746 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7746)(arg0, arg1);
                const var3_2 = arg0.method_535();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_1007() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7753(var1, var5);
                }
            }
            method_7754(arg0);
            var3.deleteFile(method_7747(arg0, arg1), method_7769, method_7770);
        },

        method_1162(): void {
            method_7762();
        },

        // 854 obf: bootstrap.bpu._hbx
        method_13(): void {
            DiskCache.printStacks();
        },

        // 854 obf: bootstrap.bpu._jvh
        resetPool(): void {
            method_7763();
        }
    };

    const var32 = var15.method_547;
    if (arg0.field_1336 === undefined || arg0.field_1337 === undefined || arg0.field_1338 === undefined) {
        throw new Error('1434 ');
    }
    var4 = arg0.field_1336;
    var5 = arg0.field_1337;
    var9 = arg0.field_1338;

    const method_7761 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_5056;
        var3.writeFile(field_5057, var1, false);
    };

    const method_7762 = (): void => {
        (
            var3.method_64 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_64>) &
                typeof var3.method_64
        )(undefined, (arg0?: unknown): void => {});
        method_7749();
        method_7761();
    };

    const method_7763 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7759(
                    var9.getByID(var1) as {
                        // 854 obf: bootstrap._bfe
                        getID: () => number;

                        // 854 obf: bootstrap._njo
                        method_532: () => unknown;
                    }
                );
            }
        }
    };

    const method_7764 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_1223;

    const var38 = var15.method_1224;
    method_7767 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => number;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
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
            var15.method_1161(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_1010(var2)) {
            var15.method_1161(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_1011(var2)) {
            var15.method_1161(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new (Packet as typeof Packet & (new (arg0: number) => unknown))(var3);
        arg5.setPos(var6);
        arg5.method_177((var10 as { getData: () => ArrayBuffer }).getData(), 0, var3);
        (var10 as { setPos: (arg0: number) => void }).setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            version: var5,
            data: (var10 as { getData: () => { slice: (arg0: number) => unknown } }).getData().slice(0)
        };
        const var11 = method_7752(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7751(var1, var2, var4, var5, var12);
            method_7754(arg0);
        } else if ((var11 as typeof var11 & { crc: number }).crc !== var4 || (var11 as typeof var11 & { version: number }).version !== var5 || (var11 as typeof var11 & { bytes: number }).bytes !== var12) {
            method_7751(var1, var2, var4, var5, var12);
            method_7754(arg0);
        }

        return true;
    };

    method_7768 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_535() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_5049) {
                method_7753(var1, arg1);
            } else {
                const var2 = (method_7746 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7746)(arg0, arg1);
                const var3 = arg0.method_535();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_1007() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7753(var1, var5);
                    }
                }
            }
            method_7754(arg0);
        }
    };

    const method_7769 = (arg0?: unknown): void => {};

    const method_7770 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_1161;

    const var42 = var15.method_1162;

    return var15;
}) as ((arg0: {
    // 854 obf: bootstrap._llj
    field_1336: unknown;
    // 854 obf: bootstrap._qu
    field_1337: { code: unknown };
    // 854 obf: bootstrap._lll
    field_1338: { getByID: (arg0: number) => unknown; method_545: () => number; method_517: () => unknown; method_518: () => unknown };
}) => {
    method_1021: () => string;
    method_1161: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._nid
            method_1007: () => number;
        }
    ) => void;
    method_547: () => void;
    ready: () => boolean;
    service: () => undefined;
    method_1158: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1223: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number,
        arg2: { method_1010: (arg0: number) => unknown; method_1011: (arg0: number) => unknown; method_1007: () => number }
    ) => number;
    method_1224: (
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._njs
            method_535: () => unknown;

            // 854 obf: bootstrap._njo
            method_532: () => unknown;
        },
        arg1: number,
        arg2: { method_1010: (arg0: number) => number; method_1011: (arg0: number) => number; method_1007: () => number },
        arg3: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => unknown;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 854 obf: bootstrap._bfe
                getID: () => unknown;

                // 854 obf: bootstrap._njs
                method_535: () => unknown;

                // 854 obf: bootstrap._njo
                method_532: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_1162: () => void;
    method_13: () => void;
    resetPool: () => void;
}) & {
    // 854 obf: bootstrap.bpu._llp
    field_1339: number;
};
// 854 obf: bootstrap.bpu._llp
Js5DiskCache.field_1339 = field_5048;

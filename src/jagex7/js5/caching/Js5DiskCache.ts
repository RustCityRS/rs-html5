import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { DiskCache } from './DiskCache';
import { Js5CacheStatus } from './Js5CacheStatus';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 822 obf: bootstrap.bxe

// 822 obf: bootstrap.bxe

// 822 obf: bootstrap.bxe.v
const field_5198 = 1;
// 822 obf: bootstrap.bxe.k
const field_5199 = 0xffffffff;
// 822 obf: bootstrap.bxe.u
const field_5200 = field_5199 - field_5198;
// 822 obf: bootstrap.bxe.i
const field_5201 = false;
// 822 obf: bootstrap.bxe.x
const field_5202 = false;
// 822 obf: bootstrap.bxe.c
const field_5203 = 3e4;
// 822 obf: bootstrap.bxe.t
const field_5204 = 1e3;
// 822 obf: bootstrap.bxe.s
const field_5205 = 5242880;
// 822 obf: bootstrap.bxe.n
const field_5206 = 300;
// 822 obf: bootstrap.bxe.b
const field_5207 = 2;
// 822 obf: bootstrap.bxe.o
const field_5208 = 'version';
// 822 obf: bootstrap.bxe.g
const field_5209 = 1;
// 822 obf: bootstrap.bxe.a
const field_5210 = 0;
// 822 obf: bootstrap.bxe.m
const field_5211 = 1;
// 822 obf: bootstrap.bxe.q
const field_5212 = 2;
// 822 obf: bootstrap.bxe.e
const field_5213 = 3;
// 822 obf: bootstrap.bxe.h
const field_5214 = 4;
// 822 obf: bootstrap.bxe.j
const field_5215 = 5;
// 822 obf: bootstrap.bxe.r
const field_5216 = 6;

// 822 obf: bootstrap.bxe.d
// 822 obf: bootstrap.bxe
export const Js5DiskCache = ((arg0) => {
    let method_7714: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7715: (
        arg0: { method_443: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._ncj
            method_1286: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 822 obf: bootstrap._lln
        code: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_1283: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1282: (arg0: number) => unknown;
        method_1284: (arg0: number) => void;
        method_1285: () => number;
        getSize: () => number;
        method_474: () => unknown;
        method_475: () => unknown;
        method_1286: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 822 obf: bootstrap.getByID
        getByID: (arg0: number) => unknown;

        // 822 obf: bootstrap._tpt
        method_471: () => number;

        // 822 obf: bootstrap._bls
        method_474: () => unknown;

        // 822 obf: bootstrap._blt
        method_475: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_5210;
    let var14: number;

    const method_7692 = (arg0: number): number => {
        let var1 = (var9.getByID(arg0) as { method_444: () => unknown }).method_444();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_5198;
    };

    const method_7693 = (arg0: { method_443: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_443());

    const method_7694 = (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => unknown;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_443() !== undefined) {
            var1 +=
                (method_7693 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7693)(arg0, arg1) + '-' + arg0.method_443();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_440()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7695 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => unknown;

        // 822 obf: bootstrap._nds
        method_440: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_440()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7696 = (): void => {
        var6 = new Array<{
            // 822 obf: bootstrap._bdd
            serialize: () => unknown;

            // 822 obf: bootstrap._xah
            method_1283: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._xaf
            method_1282: (arg0: number) => unknown;

            // 822 obf: bootstrap._xaj
            method_1284: (arg0: number) => void;

            // 822 obf: bootstrap._nci
            method_1285: () => number;

            // 822 obf: bootstrap.getSize
            getSize: () => number;

            // 822 obf: bootstrap._bls
            method_474: () => unknown;

            // 822 obf: bootstrap._blt
            method_475: () => unknown;

            // 822 obf: bootstrap._ncj
            method_1286: () => number;
        }>(var9.method_471() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7697 = (arg0: number, arg1: number): number => {
        if (arg1 > field_5200) {
            return method_7692(arg0) - 1 + (arg1 - field_5199);
        }
        return arg1;
    };

    const method_7698 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        let var1 = var6[arg0];
        if (var1 === undefined) {
            method_7702(
                var9.getByID(arg0) as {
                    // 822 obf: bootstrap._bfm
                    getID: () => number;
                }
            );
            var1 = var6[arg0];
        }
        arg1 = method_7697(arg0, arg1);
        var1.method_1283(arg1, arg2, arg3, arg4);
    };

    const method_7699 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        if (var1 === undefined) {
            return undefined;
        }
        arg1 = method_7697(arg0, arg1);
        return var1.method_1282(arg1);
    };

    const method_7700 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        if (var1 !== undefined) {
            arg1 = method_7697(arg0, arg1);
            var1.method_1284(arg1);
        }
    };

    const method_7701 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7702 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1283: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1282: (arg0: number) => unknown;
                  method_1284: (arg0: number) => void;
                  method_1285: () => number;
                  getSize: () => number;
                  method_474: () => unknown;
                  method_475: () => unknown;
                  method_1286: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7692(var1));
        method_7701(arg0);
    };

    const method_7703 = (
        arg0: {
            // 822 obf: bootstrap._bfm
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
                  // 822 obf: bootstrap._nci
                  method_1285: () => number;

                  // 822 obf: bootstrap._xaf
                  method_1282: (arg0: number) => { crc: unknown; version: unknown; bytes: unknown };

                  // 822 obf: bootstrap._xaj
                  method_1284: (arg0: number) => void;

                  // 822 obf: bootstrap._xah
                  method_1283: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1283: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1282: (arg0: number) => unknown;
                  method_1284: (arg0: number) => void;
                  method_1285: () => number;
                  getSize: () => number;
                  method_474: () => unknown;
                  method_475: () => unknown;
                  method_1286: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1169 ');
        }
        const var3 = var2.method_1285();
        const var4 = method_7692(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_1283: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_1282: (arg0: number) => unknown;
                      method_1284: (arg0: number) => void;
                      method_1285: () => number;
                      getSize: () => number;
                      method_474: () => unknown;
                      method_475: () => unknown;
                      method_1286: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_5198; var5++) {
                const var6_2 = var2.method_1282(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_1284(var3 - 1 - var5);
                    const var7 = method_7697(var1, field_5199 - var5);
                    (
                        var2.method_1283 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_1283
                    )(var7, var6_2.crc, var6_2.version, var6_2.bytes);
                }
            }
            method_7701(arg0);
        }
    };

    const method_7704 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => unknown;

        // 822 obf: bootstrap._nds
        method_440: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7695(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7703 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7703)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7695(arg0));
                    (method_7702 as ((arg0_2: typeof arg0) => void) & typeof method_7702)(arg0);
                }
                var7--;
            },
            (arg0?: unknown): void => {
                var7--;
            }
        );
    };

    const method_7705 = (): void => {
        method_7696();
        var7 = 0;
        for (let var1 = var9.method_474(); var1 !== undefined; var1 = var9.method_475()) {
            var7++;
            method_7704(
                var1 as {
                    // 822 obf: bootstrap._bfm
                    getID: () => unknown;

                    // 822 obf: bootstrap._nds
                    method_440: () => unknown;
                }
            );
        }
    };

    const method_7706 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;

        // 822 obf: bootstrap._nds
        method_440: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7695(arg0), var6[var1].serialize(), false);
    };

    const method_7707 = (
        arg0: {
            // 822 obf: bootstrap._nea
            method_446: () => number;

            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: { getSize: () => number; method_474: () => unknown; method_475: () => unknown; method_1286: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_446();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.method_474(); var4 !== undefined; var4 = arg1.method_475()) {
            if ((var3.method_1279() as number) >= field_5206 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_1287(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 822 obf: bootstrap.bxe._dud
        method_35: () => string;

        // 822 obf: bootstrap.bxe._hpc
        method_1287: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: {
                // 822 obf: bootstrap._ncj
                method_1286: () => number;
            }
        ) => void;

        // 822 obf: bootstrap.bxe._lgn
        method_473: () => void;

        // 822 obf: bootstrap.bxe._kb
        ready: () => boolean;

        // 822 obf: bootstrap.bxe._pj
        service: () => undefined;

        // 822 obf: bootstrap.bxe._how
        method_1288: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 822 obf: bootstrap.bxe._lgq
        method_1289: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 822 obf: bootstrap.bxe._lgs
        method_1290: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 822 obf: bootstrap._bfm
                    getID: () => number;

                    // 822 obf: bootstrap._ndw
                    method_443: () => unknown;

                    // 822 obf: bootstrap._nds
                    method_440: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 822 obf: bootstrap._bfm
                    getID: () => number;

                    // 822 obf: bootstrap._ndw
                    method_443: () => unknown;

                    // 822 obf: bootstrap._nds
                    method_440: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 822 obf: bootstrap.bxe._hpd
        method_1291: () => void;

        // 822 obf: bootstrap.bxe._hbw
        method_13: () => void;

        // 822 obf: bootstrap.bxe._jrx
        resetPool: () => void;
    } = {
        // 822 obf: bootstrap.bxe._dud
        method_35() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_35();
            }
        },

        method_473(): void {
            for (let var1 = var9.method_474(); var1 !== undefined; var1 = var9.method_475()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    continue;
                }
                if ((method_7692 as ((arg0: typeof var2) => number) & typeof method_7692)(var2) > var3.method_1285()) {
                    (
                        method_7703 as ((
                            arg0: {
                                // 822 obf: bootstrap._bfm
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7703
                    )(
                        var1 as {
                            // 822 obf: bootstrap._bfm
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
                if (var1 - var11 > field_5203) {
                    var11 = var1;
                    method_7710();
                }
                if (var1 - var12 > field_5204) {
                    var12 = var1;
                    let var2 = field_5205;
                    for (let var3_2 = var9.method_474(); var3_2 !== undefined && var2 > 0; var3_2 = var9.method_475()) {
                        const var4_2 = var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()];
                        if (var4_2 === undefined) {
                            continue;
                        }
                        var2 -= method_7707(
                            var3_2 as {
                                // 822 obf: bootstrap._nea
                                method_446: () => number;

                                // 822 obf: bootstrap._bfm
                                getID: () => number;

                                // 822 obf: bootstrap._ndw
                                method_443: () => unknown;

                                // 822 obf: bootstrap._nds
                                method_440: () => unknown;
                            },
                            var4_2,
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_37();
                    }
                }
                return;
            }
            if (var13 === field_5210) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_37: () => void;
                              method_35: () => unknown;
                              method_36: () => void;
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
                              method_33: (arg0: () => void, arg1: unknown) => void;
                              method_38: (arg0: unknown, arg1: unknown) => void;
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
                    field_5208,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_5214;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_5214;
                    }
                );
                var13 = field_5213;
            }
            if (var13 === field_5213) {
                return;
            }
            if (var13 === field_5214) {
                const var5 = false;
                if (var14 > field_5207) {
                    throw new Error('1171 ' + var14);
                }
                if (var14 < 2) {
                    method_7709();
                    var14 = 2;
                }
                if (var5) {
                    method_7708();
                }
                var13 = field_5215;
            }
            if (var13 === field_5215) {
                method_7705();
                var13 = field_5216;
            }
            if (var13 === field_5216) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 822 obf: bootstrap.bxe._how
        method_1288(
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7694(arg0, arg1);
            const var4 = new Packet(var2);
            var4.method_120(arg1);
            var4.method_120(arg2.byteLength);
            var4.method_120(arg3);
            var4.method_120(arg4);
            var4.pArrayBuffer(arg2, 0, arg2.byteLength);
            var4.method_120(arg3);
            var4.method_120(arg4);
            var3.writeFile(
                method_7694(arg0, arg1),
                var4.getData(),
                arg0.method_443() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7698(var1, arg1, arg3, arg4, var2);
                    method_7701(arg0);
                },
                method_7711
            );
        },

        // 822 obf: bootstrap.bxe._lgq
        method_1289(
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7694(arg0, arg1));
            if (var2 !== undefined) {
                return Js5CacheStatus.field_1288;
            }
            const var3_2 = method_7699(var1, arg1);
            if (var3_2 === undefined) {
                return Js5CacheStatus.field_1287;
            }
            if ((var3_2 as typeof var3_2 & { crc: unknown }).crc !== arg2.method_1292(arg1) || (var3_2 as typeof var3_2 & { version: unknown }).version !== arg2.method_1293(arg1)) {
                var15.method_1287(arg0, arg1, arg2);
                return Js5CacheStatus.field_1287;
            }
            return Js5CacheStatus.field_1286;
        },

        method_1290(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 822 obf: bootstrap._bfm
                    getID: () => number;

                    // 822 obf: bootstrap._ndw
                    method_443: () => unknown;

                    // 822 obf: bootstrap._nds
                    method_440: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 822 obf: bootstrap._bfm
                    getID: () => number;

                    // 822 obf: bootstrap._ndw
                    method_443: () => unknown;

                    // 822 obf: bootstrap._nds
                    method_440: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7712 = (): void => {
                method_7700(var1_2, arg1);
                method_7701(arg0);
                arg4(arg0, arg1);
            };

            const method_7713 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7712();
                    return;
                }
                const var1_2 = new Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7714(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; version: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_1287(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_443() === undefined) {
                        break;
                    }
                }
                method_7715(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_1280(method_7694(arg0, arg1), DiskCache.field_1289)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7713, arg2: typeof method_7712) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7694(arg0, arg1), method_7713, method_7712);
        },

        method_1287(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_443() === undefined || arg1 > field_5200) {
                method_7700(var1, arg1);
            } else {
                const var2 = (method_7693 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7693)(arg0, arg1);
                const var3_2 = arg0.method_443();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_1286() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7700(var1, var5);
                }
            }
            method_7701(arg0);
            var3.deleteFile(method_7694(arg0, arg1), method_7716, method_7717);
        },

        method_1291(): void {
            method_7709();
        },

        // 822 obf: bootstrap.bxe._hbw
        method_13(): void {
            DiskCache.printStacks();
        },

        // 822 obf: bootstrap.bxe._jrx
        resetPool(): void {
            method_7710();
        }
    };

    const var32 = var15.method_473;
    if (arg0.field_1308 === undefined || arg0.field_1309 === undefined || arg0.field_1310 === undefined) {
        throw new Error('1170 ');
    }
    var4 = arg0.field_1308;
    var5 = arg0.field_1309;
    var9 = arg0.field_1310;

    const method_7708 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_5207;
        var3.writeFile(field_5208, var1, false);
    };

    const method_7709 = (): void => {
        (
            var3.method_33 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_33>) &
                typeof var3.method_33
        )(undefined, (arg0?: unknown): void => {});
        method_7696();
        method_7708();
    };

    const method_7710 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7706(
                    var9.getByID(var1) as {
                        // 822 obf: bootstrap._bfm
                        getID: () => number;

                        // 822 obf: bootstrap._nds
                        method_440: () => unknown;
                    }
                );
            }
        }
    };

    const method_7711 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_1289;

    const var38 = var15.method_1290;
    method_7714 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => number;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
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
            var15.method_1287(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_1292(var2)) {
            var15.method_1287(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_1293(var2)) {
            var15.method_1287(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.method_584(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            version: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_7699(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7698(var1, var2, var4, var5, var12);
            method_7701(arg0);
        } else if ((var11 as typeof var11 & { crc: number }).crc !== var4 || (var11 as typeof var11 & { version: number }).version !== var5 || (var11 as typeof var11 & { bytes: number }).bytes !== var12) {
            method_7698(var1, var2, var4, var5, var12);
            method_7701(arg0);
        }

        return true;
    };

    method_7715 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_443() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_5200) {
                method_7700(var1, arg1);
            } else {
                const var2 = (method_7693 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7693)(arg0, arg1);
                const var3 = arg0.method_443();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_1286() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7700(var1, var5);
                    }
                }
            }
            method_7701(arg0);
        }
    };

    const method_7716 = (arg0?: unknown): void => {};

    const method_7717 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_1287;

    const var42 = var15.method_1291;

    return var15;
}) as ((arg0: {
    // 822 obf: bootstrap._lgo
    field_1308: unknown;
    // 822 obf: bootstrap._qk
    field_1309: { code: unknown };
    // 822 obf: bootstrap._lgp
    field_1310: { getByID: (arg0: number) => unknown; method_471: () => number; method_474: () => unknown; method_475: () => unknown };
}) => {
    method_35: () => string;
    method_1287: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._ncj
            method_1286: () => number;
        }
    ) => void;
    method_473: () => void;
    ready: () => boolean;
    service: () => undefined;
    method_1288: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1289: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number,
        arg2: { method_1292: (arg0: number) => unknown; method_1293: (arg0: number) => unknown; method_1286: () => number }
    ) => number;
    method_1290: (
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._ndw
            method_443: () => unknown;

            // 822 obf: bootstrap._nds
            method_440: () => unknown;
        },
        arg1: number,
        arg2: { method_1292: (arg0: number) => number; method_1293: (arg0: number) => number; method_1286: () => number },
        arg3: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => unknown;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 822 obf: bootstrap._bfm
                getID: () => unknown;

                // 822 obf: bootstrap._ndw
                method_443: () => unknown;

                // 822 obf: bootstrap._nds
                method_440: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_1291: () => void;
    method_13: () => void;
    resetPool: () => void;
}) & {
    // 822 obf: bootstrap.bxe._lgu
    field_1311: number;
};
// 822 obf: bootstrap.bxe._lgu
Js5DiskCache.field_1311 = field_5199;

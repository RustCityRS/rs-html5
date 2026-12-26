import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { class_32 } from '../../unidentified/class_32';
import { DiskCache } from './DiskCache';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 780 obf: bootstrap.td

// 780 obf: bootstrap.td

// 780 obf: bootstrap.td.t
const field_4472 = 1;
// 780 obf: bootstrap.td.b
const field_4473 = 0xffffffff;
// 780 obf: bootstrap.td.s
const field_4474 = field_4473 - field_4472;
// 780 obf: bootstrap.td.i
const field_4475 = false;
// 780 obf: bootstrap.td.u
const field_4476 = false;
// 780 obf: bootstrap.td.d
const field_4477 = 3e4;
// 780 obf: bootstrap.td.r
const field_4478 = 1e3;
// 780 obf: bootstrap.td.q
const field_4479 = 5242880;
// 780 obf: bootstrap.td.m
const field_4480 = 300;
// 780 obf: bootstrap.td.c
const field_4481 = 2;
// 780 obf: bootstrap.td.n
const field_4482 = 'version';
// 780 obf: bootstrap.td.g
const field_4483 = 1;
// 780 obf: bootstrap.td.a
const field_4484 = 0;
// 780 obf: bootstrap.td.k
const field_4485 = 1;
// 780 obf: bootstrap.td.o
const field_4486 = 2;
// 780 obf: bootstrap.td.f
const field_4487 = 3;
// 780 obf: bootstrap.td.h
const field_4488 = 4;
// 780 obf: bootstrap.td.j
const field_4489 = 5;
// 780 obf: bootstrap.td.p
const field_4490 = 6;

// 780 obf: bootstrap.td.e
// 780 obf: bootstrap.td
export const Js5DiskCache = ((arg0: {
    // 780 obf: bootstrap._kyp
    field_728: unknown;
    // 780 obf: bootstrap._qg
    field_729: { field_558: unknown };
    // 780 obf: bootstrap._kyr
    field_730: {
        getByID: (arg0: number) => { method_427: () => number } | { getID: () => number; method_423: () => unknown };
        method_508: () => number;
        method_382: () => unknown;
        method_383: () => unknown;
    };
}) => {
    let method_7351: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_536: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7352: (
        arg0: { method_426: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._moj
            method_490: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 780 obf: bootstrap._lcy
        field_558: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_379: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_378: (arg0: number) => { crc: number; field_536: number; bytes: number };
        method_380: (arg0: number) => void;
        method_381: () => number;
        getSize: () => number;
        method_382: () => unknown;
        method_383: () => unknown;
        method_490: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 780 obf: bootstrap.getByID
        getByID: (arg0: number) => { method_427: () => number } | { getID: () => number; method_423: () => unknown };

        // 780 obf: bootstrap._sqq
        method_508: () => number;

        // 780 obf: bootstrap._blo
        method_382: () => unknown;

        // 780 obf: bootstrap._blq
        method_383: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_4484;
    let var14: number;

    const method_7329 = (arg0: number): number => {
        let var1 = (
            var9.getByID(arg0) as ({ method_427: () => number } | { getID: () => number; method_423: () => unknown }) & {
                method_427: () => unknown;
            }
        ).method_427();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_4472;
    };

    const method_7330 = (arg0: { method_426: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_426());

    const method_7331 = (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => unknown;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_426() !== undefined) {
            var1 +=
                (method_7330 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7330)(arg0, arg1) + '-' + arg0.method_426();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_423()) {
            var1 += '-' + var5.field_558;
        }
        return var1;
    };

    const method_7332 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => unknown;

        // 780 obf: bootstrap._mpt
        method_423: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_423()) {
            var1 += '-' + var5.field_558;
        }
        return var1;
    };

    const method_7333 = (): void => {
        var6 = new Array<{
            // 780 obf: bootstrap._bcy
            serialize: () => unknown;

            // 780 obf: bootstrap._vtw
            method_379: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._vtv
            method_378: (arg0: number) => { crc: number; field_536: number; bytes: number };

            // 780 obf: bootstrap._vtx
            method_380: (arg0: number) => void;

            // 780 obf: bootstrap._moi
            method_381: () => number;

            // 780 obf: bootstrap.getSize
            getSize: () => number;

            // 780 obf: bootstrap._blo
            method_382: () => unknown;

            // 780 obf: bootstrap._blq
            method_383: () => unknown;

            // 780 obf: bootstrap._moj
            method_490: () => number;
        }>(var9.method_508() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7334 = (arg0: number, arg1: number): number => {
        if (arg1 > field_4474) {
            return method_7329(arg0) - 1 + (arg1 - field_4473);
        }
        return arg1;
    };

    const method_7335 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7334(arg0, arg1);
        var1.method_379(arg1, arg2, arg3, arg4);
    };

    const method_7336 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        arg1 = method_7334(arg0, arg1);
        return var1.method_378(arg1);
    };

    const method_7337 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7334(arg0, arg1);
        var1.method_380(arg1);
    };

    const method_7338 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7339 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_379: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_378: (arg0: number) => { crc: number; field_536: number; bytes: number };
                  method_380: (arg0: number) => void;
                  method_381: () => number;
                  getSize: () => number;
                  method_382: () => unknown;
                  method_383: () => unknown;
                  method_490: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7329(var1));
        method_7338(arg0);
    };

    const method_7340 = (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1?: ArrayBuffer
    ) => {
        const var1 = arg0.getID();
        if (arg1 === undefined || arg1 === null || arg1.byteLength === 0) {
            method_7339(arg0);
            return;
        }
        let var2:
            | {
                  // 780 obf: bootstrap._moi
                  method_381: () => number;

                  // 780 obf: bootstrap._vtv
                  method_378: (arg0: number) => { crc: unknown; field_536: unknown; bytes: unknown };

                  // 780 obf: bootstrap._vtx
                  method_380: (arg0: number) => void;

                  // 780 obf: bootstrap._vtw
                  method_379: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_379: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_378: (arg0: number) => { crc: number; field_536: number; bytes: number };
                  method_380: (arg0: number) => void;
                  method_381: () => number;
                  getSize: () => number;
                  method_382: () => unknown;
                  method_383: () => unknown;
                  method_490: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1045 ');
        }
        const var3 = var2.method_381();
        const var4 = method_7329(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_379: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_378: (arg0: number) => { crc: number; field_536: number; bytes: number };
                      method_380: (arg0: number) => void;
                      method_381: () => number;
                      getSize: () => number;
                      method_382: () => unknown;
                      method_383: () => unknown;
                      method_490: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_4472; var5++) {
                const var6_2 = var2.method_378(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_380(var3 - 1 - var5);
                    const var7 = method_7334(var1, field_4473 - var5);
                    (
                        var2.method_379 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_379
                    )(var7, var6_2.crc, var6_2.field_536, var6_2.bytes);
                }
            }
            method_7338(arg0);
        }
    };

    const method_7341 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => unknown;

        // 780 obf: bootstrap._mpt
        method_423: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7332(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7340 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7340)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7332(arg0));
                    (method_7339 as ((arg0_2: typeof arg0) => void) & typeof method_7339)(arg0);
                }
                var7--;
            },
            (arg0_2?: unknown): void => {
                (method_7339 as ((arg0_2: typeof arg0) => void) & typeof method_7339)(arg0);
                var7--;
            }
        );
    };

    const method_7342 = (): void => {
        method_7333();
        var7 = 0;
        for (let var1 = var9.method_382(); var1 !== undefined; var1 = var9.method_383()) {
            var7++;
            method_7341(
                var1 as {
                    // 780 obf: bootstrap._bfj
                    getID: () => unknown;

                    // 780 obf: bootstrap._mpt
                    method_423: () => unknown;
                }
            );
        }
    };

    const method_7343 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;

        // 780 obf: bootstrap._mpt
        method_423: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7332(arg0), var6[var1].serialize(), false);
    };

    const method_7344 = (
        arg0: {
            // 780 obf: bootstrap._mqe
            method_429: () => number;

            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: { getSize: () => number; method_382: () => unknown; method_383: () => unknown; method_490: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_429();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.method_382(); var4 !== undefined; var4 = arg1.method_383()) {
            if ((var3.method_506() as number) >= field_4480 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_509(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 780 obf: bootstrap.td._drw
        method_436: () => string;

        // 780 obf: bootstrap.td._hjj
        method_509: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: {
                // 780 obf: bootstrap._moj
                method_490: () => number;
            }
        ) => void;

        // 780 obf: bootstrap.td._kyo
        method_510: () => void;

        // 780 obf: bootstrap.td._ji
        ready: () => boolean;

        // 780 obf: bootstrap.td._oy
        method_452: () => undefined;

        // 780 obf: bootstrap.td._hjd
        method_511: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 780 obf: bootstrap.td._kyt
        method_512: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 780 obf: bootstrap.td._kyu
        method_513: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 780 obf: bootstrap._bfj
                    getID: () => number;

                    // 780 obf: bootstrap._mpy
                    method_426: () => unknown;

                    // 780 obf: bootstrap._mpt
                    method_423: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 780 obf: bootstrap._bfj
                    getID: () => number;

                    // 780 obf: bootstrap._mpy
                    method_426: () => unknown;

                    // 780 obf: bootstrap._mpt
                    method_423: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 780 obf: bootstrap.td._hjk
        method_514: () => void;

        // 780 obf: bootstrap.td._gvw
        method_5: () => void;

        // 780 obf: bootstrap.td._jkr
        method_258: () => void;
    } = {
        // 780 obf: bootstrap.td._drw
        method_436() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_436();
            }
        },

        method_510(): void {
            for (let var1 = var9.method_382(); var1 !== undefined; var1 = var9.method_383()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    throw new Error('1046 ');
                }
                if ((method_7329 as ((arg0: typeof var2) => number) & typeof method_7329)(var2) > var3.method_381()) {
                    (
                        method_7340 as ((
                            arg0: {
                                // 780 obf: bootstrap._bfj
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7340
                    )(
                        var1 as {
                            // 780 obf: bootstrap._bfj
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

        method_452() {
            if (var8) {
                const var1 = Date.now();
                if (var1 - var11 > field_4477) {
                    var11 = var1;
                    method_7347();
                }
                if (var1 - var12 > field_4478) {
                    var12 = var1;
                    let var2 = field_4479;
                    for (let var3_2 = var9.method_382(); var3_2 !== undefined && var2 > 0; var3_2 = var9.method_383()) {
                        var2 -= method_7344(
                            var3_2 as {
                                // 780 obf: bootstrap._mqe
                                method_429: () => number;

                                // 780 obf: bootstrap._bfj
                                getID: () => number;

                                // 780 obf: bootstrap._mpy
                                method_426: () => unknown;

                                // 780 obf: bootstrap._mpt
                                method_423: () => unknown;
                            },
                            var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()],
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_438();
                    }
                }
                return;
            }
            if (var13 === field_4484) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_438: () => void;
                              method_436: () => unknown;
                              method_437: () => void;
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
                              method_179: (arg0: () => void, arg1: unknown) => void;
                              method_439: (arg0: unknown, arg1: unknown) => void;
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
                    field_4482,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_4488;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_4488;
                    }
                );
                var13 = field_4487;
            }
            if (var13 === field_4487) {
                return;
            }
            if (var13 === field_4488) {
                const var4_2 = false;
                if (var14 > field_4481) {
                    throw new Error('1048 ' + var14);
                }
                if (var14 < 2) {
                    method_7346();
                    var14 = 2;
                }
                if (var4_2) {
                    method_7345();
                }
                var13 = field_4489;
            }
            if (var13 === field_4489) {
                method_7342();
                var13 = field_4490;
            }
            if (var13 === field_4490) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 780 obf: bootstrap.td._hjd
        method_511(
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            if (arg2.byteLength < 1) {
                throw new Error('1049 ' + var1 + '1049 ' + arg1 + '1049 ');
            }
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7331(arg0, arg1);
            const var4 = new Packet(var2);
            var4.method_290(arg1);
            var4.method_290(arg2.byteLength);
            var4.method_290(arg3);
            var4.method_290(arg4);
            var4.method_299(arg2, 0, arg2.byteLength);
            var4.method_290(arg3);
            var4.method_290(arg4);
            var3.writeFile(
                method_7331(arg0, arg1),
                var4.getData(),
                arg0.method_426() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7335(var1, arg1, arg3, arg4, var2);
                    method_7338(arg0);
                },
                method_7348
            );
        },

        // 780 obf: bootstrap.td._kyt
        method_512(
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7331(arg0, arg1));
            if (var2 !== undefined) {
                return class_32.field_727;
            }
            const var3_2 = method_7336(var1, arg1);
            if (var3_2 === undefined) {
                return class_32.field_726;
            }
            if (var3_2.crc !== arg2.method_494(arg1) || var3_2.field_536 !== arg2.method_495(arg1)) {
                var15.method_509(arg0, arg1, arg2);
                return class_32.field_726;
            }
            return class_32.field_725;
        },

        method_513(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 780 obf: bootstrap._bfj
                    getID: () => number;

                    // 780 obf: bootstrap._mpy
                    method_426: () => unknown;

                    // 780 obf: bootstrap._mpt
                    method_423: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 780 obf: bootstrap._bfj
                    getID: () => number;

                    // 780 obf: bootstrap._mpy
                    method_426: () => unknown;

                    // 780 obf: bootstrap._mpt
                    method_423: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7349 = (): void => {
                method_7337(var1_2, arg1);
                method_7338(arg0);
                arg4(arg0, arg1);
            };

            const method_7350 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7349();
                    return;
                }
                const var1_2 = new Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7351(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; field_536: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_509(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_426() === undefined) {
                        break;
                    }
                }
                method_7352(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_507(method_7331(arg0, arg1), DiskCache.field_722)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7350, arg2: typeof method_7349) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7331(arg0, arg1), method_7350, method_7349);
        },

        method_509(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_426() === undefined || arg1 > field_4474) {
                method_7337(var1, arg1);
            } else {
                const var2 = (method_7330 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7330)(arg0, arg1);
                const var3_2 = arg0.method_426();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_490() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7337(var1, var5);
                }
            }
            method_7338(arg0);
            var3.deleteFile(method_7331(arg0, arg1), method_7353, method_7354);
        },

        method_514(): void {
            method_7346();
        },

        // 780 obf: bootstrap.td._gvw
        method_5(): void {
            DiskCache.printStacks();
        },

        // 780 obf: bootstrap.td._jkr
        method_258(): void {
            method_7347();
        }
    };

    const var32 = var15.method_510;
    if (arg0.field_728 === undefined || arg0.field_729 === undefined || arg0.field_730 === undefined) {
        throw new Error('1047 ');
    }
    var4 = arg0.field_728;
    var5 = arg0.field_729;
    var9 = arg0.field_730;

    const method_7345 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_4481;
        var3.writeFile(field_4482, var1, false);
    };

    const method_7346 = (): void => {
        (
            var3.method_179 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_179>) &
                typeof var3.method_179
        )(undefined, (arg0?: unknown): void => {});
        method_7333();
        method_7345();
    };

    const method_7347 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7343(
                    var9.getByID(var1) as {
                        // 780 obf: bootstrap._bfj
                        getID: () => number;

                        // 780 obf: bootstrap._mpt
                        method_423: () => unknown;
                    }
                );
            }
        }
    };

    const method_7348 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_512;

    const var38 = var15.method_513;
    method_7351 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => number;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_536: number; data: unknown }[],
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
            var15.method_509(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_494(var2)) {
            var15.method_509(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_495(var2)) {
            var15.method_509(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.method_318(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            field_536: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_7336(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7335(var1, var2, var4, var5, var12);
            method_7338(arg0);
        } else if (var11.crc !== var4 || var11.field_536 !== var5 || var11.bytes !== var12) {
            method_7335(var1, var2, var4, var5, var12);
            method_7338(arg0);
        }

        return true;
    };

    method_7352 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_426() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_4474) {
                method_7337(var1, arg1);
            } else {
                const var2 = (method_7330 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7330)(arg0, arg1);
                const var3 = arg0.method_426();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_490() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7337(var1, var5);
                    }
                }
            }
            method_7338(arg0);
        }
    };

    const method_7353 = (arg0?: unknown): void => {};

    const method_7354 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_509;

    const var42 = var15.method_514;

    return var15;
}) as ((arg0: {
    field_728: unknown;
    field_729: { field_558: unknown };
    field_730: {
        getByID: (arg0: number) => { method_427: () => unknown } | { getID: () => unknown; method_423: () => unknown };
        method_508: () => number;
        method_382: () => unknown;
        method_383: () => unknown;
    };
}) => {
    method_436: () => string;
    method_509: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._moj
            method_490: () => number;
        }
    ) => void;
    method_510: () => void;
    ready: () => boolean;
    method_452: () => undefined;
    method_511: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_512: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number,
        arg2: { method_494: (arg0: number) => number; method_495: (arg0: number) => number; method_490: () => number }
    ) => number;
    method_513: (
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._mpy
            method_426: () => unknown;

            // 780 obf: bootstrap._mpt
            method_423: () => unknown;
        },
        arg1: number,
        arg2: { method_494: (arg0: number) => number; method_495: (arg0: number) => number; method_490: () => number },
        arg3: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => unknown;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 780 obf: bootstrap._bfj
                getID: () => unknown;

                // 780 obf: bootstrap._mpy
                method_426: () => unknown;

                // 780 obf: bootstrap._mpt
                method_423: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_514: () => void;
    method_5: () => void;
    method_258: () => void;
}) & {
    // 780 obf: bootstrap.td._kyv
    field_731: number;
};
// 780 obf: bootstrap.td._kyv
Js5DiskCache.field_731 = field_4473;

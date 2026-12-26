import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { class_58 } from '../../unidentified/class_58';
import { DiskCache } from './DiskCache';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 783 obf: bootstrap.baf

// 783 obf: bootstrap.baf

// 783 obf: bootstrap.baf.u
const field_4384 = 1;
// 783 obf: bootstrap.baf.j
const field_4385 = 0xffffffff;
// 783 obf: bootstrap.baf.t
const field_4386 = field_4385 - field_4384;
// 783 obf: bootstrap.baf.h
const field_4387 = false;
// 783 obf: bootstrap.baf.v
const field_4388 = false;
// 783 obf: bootstrap.baf.c
const field_4389 = 3e4;
// 783 obf: bootstrap.baf.s
const field_4390 = 1e3;
// 783 obf: bootstrap.baf.r
const field_4391 = 5242880;
// 783 obf: bootstrap.baf.m
const field_4392 = 300;
// 783 obf: bootstrap.baf.b
const field_4393 = 2;
// 783 obf: bootstrap.baf.n
const field_4394 = 'version';
// 783 obf: bootstrap.baf.f
const field_4395 = 1;
// 783 obf: bootstrap.baf.a
const field_4396 = 0;
// 783 obf: bootstrap.baf.k
const field_4397 = 1;
// 783 obf: bootstrap.baf.o
const field_4398 = 2;
// 783 obf: bootstrap.baf.e
const field_4399 = 3;
// 783 obf: bootstrap.baf.g
const field_4400 = 4;
// 783 obf: bootstrap.baf.i
const field_4401 = 5;
// 783 obf: bootstrap.baf.q
const field_4402 = 6;

// 783 obf: bootstrap.baf.d
// 783 obf: bootstrap.baf
export const Js5DiskCache = ((arg0: {
    // 783 obf: bootstrap._kya
    field_603: unknown;
    // 783 obf: bootstrap._qf
    field_604: { field_558: unknown };
    // 783 obf: bootstrap._kyc
    field_605: {
        getByID: (arg0: number) => { method_402: () => number } | { getID: () => number; method_398: () => unknown };
        method_552: () => number;
        method_386: () => unknown;
        method_387: () => unknown;
    };
}) => {
    let method_7386: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_592: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7387: (
        arg0: { method_401: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._mnp
            method_553: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 783 obf: bootstrap._lco
        field_558: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_546: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_545: (arg0: number) => { crc: number; field_592: number; bytes: number };
        method_547: (arg0: number) => void;
        method_548: () => number;
        getSize: () => number;
        method_386: () => unknown;
        method_387: () => unknown;
        method_553: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 783 obf: bootstrap.getByID
        getByID: (arg0: number) => { method_402: () => number } | { getID: () => number; method_398: () => unknown };

        // 783 obf: bootstrap._srn
        method_552: () => number;

        // 783 obf: bootstrap._blf
        method_386: () => unknown;

        // 783 obf: bootstrap._blh
        method_387: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_4396;
    let var14: number;

    const method_7364 = (arg0: number): number => {
        let var1 = (
            var9.getByID(arg0) as ({ method_402: () => number } | { getID: () => number; method_398: () => unknown }) & {
                method_402: () => unknown;
            }
        ).method_402();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_4384;
    };

    const method_7365 = (arg0: { method_401: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_401());

    const method_7366 = (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => unknown;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_401() !== undefined) {
            var1 +=
                (method_7365 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7365)(arg0, arg1) + '-' + arg0.method_401();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_398()) {
            var1 += '-' + var5.field_558;
        }
        return var1;
    };

    const method_7367 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => unknown;

        // 783 obf: bootstrap._mpd
        method_398: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_398()) {
            var1 += '-' + var5.field_558;
        }
        return var1;
    };

    const method_7368 = (): void => {
        var6 = new Array<{
            // 783 obf: bootstrap._bcp
            serialize: () => unknown;

            // 783 obf: bootstrap._vuw
            method_546: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: bootstrap._vuu
            method_545: (arg0: number) => { crc: number; field_592: number; bytes: number };

            // 783 obf: bootstrap._vux
            method_547: (arg0: number) => void;

            // 783 obf: bootstrap._mnn
            method_548: () => number;

            // 783 obf: bootstrap.getSize
            getSize: () => number;

            // 783 obf: bootstrap._blf
            method_386: () => unknown;

            // 783 obf: bootstrap._blh
            method_387: () => unknown;

            // 783 obf: bootstrap._mnp
            method_553: () => number;
        }>(var9.method_552() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7369 = (arg0: number, arg1: number): number => {
        if (arg1 > field_4386) {
            return method_7364(arg0) - 1 + (arg1 - field_4385);
        }
        return arg1;
    };

    const method_7370 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7369(arg0, arg1);
        var1.method_546(arg1, arg2, arg3, arg4);
    };

    const method_7371 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        arg1 = method_7369(arg0, arg1);
        return var1.method_545(arg1);
    };

    const method_7372 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7369(arg0, arg1);
        var1.method_547(arg1);
    };

    const method_7373 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7374 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_546: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_545: (arg0: number) => { crc: number; field_592: number; bytes: number };
                  method_547: (arg0: number) => void;
                  method_548: () => number;
                  getSize: () => number;
                  method_386: () => unknown;
                  method_387: () => unknown;
                  method_553: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7364(var1));
        method_7373(arg0);
    };

    const method_7375 = (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1?: ArrayBuffer
    ) => {
        const var1 = arg0.getID();
        if (arg1 === undefined || arg1 === null || arg1.byteLength === 0) {
            method_7374(arg0);
            return;
        }
        let var2:
            | {
                  // 783 obf: bootstrap._mnn
                  method_548: () => number;

                  // 783 obf: bootstrap._vuu
                  method_545: (arg0: number) => { crc: unknown; field_592: unknown; bytes: unknown };

                  // 783 obf: bootstrap._vux
                  method_547: (arg0: number) => void;

                  // 783 obf: bootstrap._vuw
                  method_546: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_546: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_545: (arg0: number) => { crc: number; field_592: number; bytes: number };
                  method_547: (arg0: number) => void;
                  method_548: () => number;
                  getSize: () => number;
                  method_386: () => unknown;
                  method_387: () => unknown;
                  method_553: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('1322 ');
        }
        const var3 = var2.method_548();
        const var4 = method_7364(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_546: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_545: (arg0: number) => { crc: number; field_592: number; bytes: number };
                      method_547: (arg0: number) => void;
                      method_548: () => number;
                      getSize: () => number;
                      method_386: () => unknown;
                      method_387: () => unknown;
                      method_553: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_4384; var5++) {
                const var6_2 = var2.method_545(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_547(var3 - 1 - var5);
                    const var7 = method_7369(var1, field_4385 - var5);
                    (
                        var2.method_546 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_546
                    )(var7, var6_2.crc, var6_2.field_592, var6_2.bytes);
                }
            }
            method_7373(arg0);
        }
    };

    const method_7376 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => unknown;

        // 783 obf: bootstrap._mpd
        method_398: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7367(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7375 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7375)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7367(arg0));
                    (method_7374 as ((arg0_2: typeof arg0) => void) & typeof method_7374)(arg0);
                }
                var7--;
            },
            (arg0_2?: unknown): void => {
                (method_7374 as ((arg0_2: typeof arg0) => void) & typeof method_7374)(arg0);
                var7--;
            }
        );
    };

    const method_7377 = (): void => {
        method_7368();
        var7 = 0;
        for (let var1 = var9.method_386(); var1 !== undefined; var1 = var9.method_387()) {
            var7++;
            method_7376(
                var1 as {
                    // 783 obf: bootstrap._bev
                    getID: () => unknown;

                    // 783 obf: bootstrap._mpd
                    method_398: () => unknown;
                }
            );
        }
    };

    const method_7378 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;

        // 783 obf: bootstrap._mpd
        method_398: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7367(arg0), var6[var1].serialize(), false);
    };

    const method_7379 = (
        arg0: {
            // 783 obf: bootstrap._mpm
            method_404: () => number;

            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: { getSize: () => number; method_386: () => unknown; method_387: () => unknown; method_553: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_404();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.method_386(); var4 !== undefined; var4 = arg1.method_387()) {
            if ((var3.method_394() as number) >= field_4392 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_554(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 783 obf: bootstrap.baf._drb
        method_391: () => string;

        // 783 obf: bootstrap.baf._hix
        method_554: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: {
                // 783 obf: bootstrap._mnp
                method_553: () => number;
            }
        ) => void;

        // 783 obf: bootstrap.baf._kxz
        method_555: () => void;

        // 783 obf: bootstrap.baf._jo
        ready: () => boolean;

        // 783 obf: bootstrap.baf._pf
        method_46: () => undefined;

        // 783 obf: bootstrap.baf._hip
        method_556: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 783 obf: bootstrap.baf._kyd
        method_557: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 783 obf: bootstrap.baf._kyf
        method_558: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 783 obf: bootstrap._bev
                    getID: () => number;

                    // 783 obf: bootstrap._mpi
                    method_401: () => unknown;

                    // 783 obf: bootstrap._mpd
                    method_398: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 783 obf: bootstrap._bev
                    getID: () => number;

                    // 783 obf: bootstrap._mpi
                    method_401: () => unknown;

                    // 783 obf: bootstrap._mpd
                    method_398: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 783 obf: bootstrap.baf._hiy
        method_559: () => void;

        // 783 obf: bootstrap.baf._gvl
        method_13: () => void;

        // 783 obf: bootstrap.baf._jkx
        method_329: () => void;
    } = {
        // 783 obf: bootstrap.baf._drb
        method_391() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_391();
            }
        },

        method_555(): void {
            for (let var1 = var9.method_386(); var1 !== undefined; var1 = var9.method_387()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    throw new Error('1323 ');
                }
                if ((method_7364 as ((arg0: typeof var2) => number) & typeof method_7364)(var2) > var3.method_548()) {
                    (
                        method_7375 as ((
                            arg0: {
                                // 783 obf: bootstrap._bev
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7375
                    )(
                        var1 as {
                            // 783 obf: bootstrap._bev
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

        method_46() {
            if (var8) {
                const var1 = Date.now();
                if (var1 - var11 > field_4389) {
                    var11 = var1;
                    method_7382();
                }
                if (var1 - var12 > field_4390) {
                    var12 = var1;
                    let var2 = field_4391;
                    for (let var3_2 = var9.method_386(); var3_2 !== undefined && var2 > 0; var3_2 = var9.method_387()) {
                        var2 -= method_7379(
                            var3_2 as {
                                // 783 obf: bootstrap._mpm
                                method_404: () => number;

                                // 783 obf: bootstrap._bev
                                getID: () => number;

                                // 783 obf: bootstrap._mpi
                                method_401: () => unknown;

                                // 783 obf: bootstrap._mpd
                                method_398: () => unknown;
                            },
                            var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()],
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_390();
                    }
                }
                return;
            }
            if (var13 === field_4396) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_390: () => void;
                              method_391: () => unknown;
                              method_392: () => void;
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
                              method_388: (arg0: () => void, arg1: unknown) => void;
                              method_389: (arg0: unknown, arg1: unknown) => void;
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
                    field_4394,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_4400;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_4400;
                    }
                );
                var13 = field_4399;
            }
            if (var13 === field_4399) {
                return;
            }
            if (var13 === field_4400) {
                const var4_2 = false;
                if (var14 > field_4393) {
                    throw new Error('1325 ' + var14);
                }
                if (var14 < 2) {
                    method_7381();
                    var14 = 2;
                }
                if (var4_2) {
                    method_7380();
                }
                var13 = field_4401;
            }
            if (var13 === field_4401) {
                method_7377();
                var13 = field_4402;
            }
            if (var13 === field_4402) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 783 obf: bootstrap.baf._hip
        method_556(
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            if (arg2.byteLength < 1) {
                throw new Error('1326 ' + var1 + '1326 ' + arg1 + '1326 ');
            }
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7366(arg0, arg1);
            const var4 = new Packet(var2);
            var4.method_458(arg1);
            var4.method_458(arg2.byteLength);
            var4.method_458(arg3);
            var4.method_458(arg4);
            var4.method_467(arg2, 0, arg2.byteLength);
            var4.method_458(arg3);
            var4.method_458(arg4);
            var3.writeFile(
                method_7366(arg0, arg1),
                var4.getData(),
                arg0.method_401() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7370(var1, arg1, arg3, arg4, var2);
                    method_7373(arg0);
                },
                method_7383
            );
        },

        // 783 obf: bootstrap.baf._kyd
        method_557(
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7366(arg0, arg1));
            if (var2 !== undefined) {
                return class_58.field_587;
            }
            const var3_2 = method_7371(var1, arg1);
            if (var3_2 === undefined) {
                return class_58.field_586;
            }
            if (var3_2.crc !== arg2.method_560(arg1) || var3_2.field_592 !== arg2.method_561(arg1)) {
                var15.method_554(arg0, arg1, arg2);
                return class_58.field_586;
            }
            return class_58.field_585;
        },

        method_558(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 783 obf: bootstrap._bev
                    getID: () => number;

                    // 783 obf: bootstrap._mpi
                    method_401: () => unknown;

                    // 783 obf: bootstrap._mpd
                    method_398: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 783 obf: bootstrap._bev
                    getID: () => number;

                    // 783 obf: bootstrap._mpi
                    method_401: () => unknown;

                    // 783 obf: bootstrap._mpd
                    method_398: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7384 = (): void => {
                method_7372(var1_2, arg1);
                method_7373(arg0);
                arg4(arg0, arg1);
            };

            const method_7385 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7384();
                    return;
                }
                const var1_2 = new Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7386(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; field_592: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_554(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_401() === undefined) {
                        break;
                    }
                }
                method_7387(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_395(method_7366(arg0, arg1), DiskCache.field_544)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7385, arg2: typeof method_7384) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7366(arg0, arg1), method_7385, method_7384);
        },

        method_554(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_401() === undefined || arg1 > field_4386) {
                method_7372(var1, arg1);
            } else {
                const var2 = (method_7365 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7365)(arg0, arg1);
                const var3_2 = arg0.method_401();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_553() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7372(var1, var5);
                }
            }
            method_7373(arg0);
            var3.deleteFile(method_7366(arg0, arg1), method_7388, method_7389);
        },

        method_559(): void {
            method_7381();
        },

        // 783 obf: bootstrap.baf._gvl
        method_13(): void {
            DiskCache.printStacks();
        },

        // 783 obf: bootstrap.baf._jkx
        method_329(): void {
            method_7382();
        }
    };

    const var32 = var15.method_555;
    if (arg0.field_603 === undefined || arg0.field_604 === undefined || arg0.field_605 === undefined) {
        throw new Error('1324 ');
    }
    var4 = arg0.field_603;
    var5 = arg0.field_604;
    var9 = arg0.field_605;

    const method_7380 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_4393;
        var3.writeFile(field_4394, var1, false);
    };

    const method_7381 = (): void => {
        (
            var3.method_388 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_388>) &
                typeof var3.method_388
        )(undefined, (arg0?: unknown): void => {});
        method_7368();
        method_7380();
    };

    const method_7382 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7378(
                    var9.getByID(var1) as {
                        // 783 obf: bootstrap._bev
                        getID: () => number;

                        // 783 obf: bootstrap._mpd
                        method_398: () => unknown;
                    }
                );
            }
        }
    };

    const method_7383 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_557;

    const var38 = var15.method_558;
    method_7386 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => number;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_592: number; data: unknown }[],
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
            var15.method_554(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_560(var2)) {
            var15.method_554(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_561(var2)) {
            var15.method_554(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.method_485(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            field_592: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_7371(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7370(var1, var2, var4, var5, var12);
            method_7373(arg0);
        } else if (var11.crc !== var4 || var11.field_592 !== var5 || var11.bytes !== var12) {
            method_7370(var1, var2, var4, var5, var12);
            method_7373(arg0);
        }

        return true;
    };

    method_7387 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_401() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_4386) {
                method_7372(var1, arg1);
            } else {
                const var2 = (method_7365 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7365)(arg0, arg1);
                const var3 = arg0.method_401();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_553() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7372(var1, var5);
                    }
                }
            }
            method_7373(arg0);
        }
    };

    const method_7388 = (arg0?: unknown): void => {};

    const method_7389 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_554;

    const var42 = var15.method_559;

    return var15;
}) as ((arg0: {
    field_603: unknown;
    field_604: { field_558: unknown };
    field_605: {
        getByID: (arg0: number) => { method_402: () => unknown } | { getID: () => unknown; method_398: () => unknown };
        method_552: () => number;
        method_386: () => unknown;
        method_387: () => unknown;
    };
}) => {
    method_391: () => string;
    method_554: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._mnp
            method_553: () => number;
        }
    ) => void;
    method_555: () => void;
    ready: () => boolean;
    method_46: () => undefined;
    method_556: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_557: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number,
        arg2: { method_560: (arg0: number) => number; method_561: (arg0: number) => number; method_553: () => number }
    ) => number;
    method_558: (
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._mpi
            method_401: () => unknown;

            // 783 obf: bootstrap._mpd
            method_398: () => unknown;
        },
        arg1: number,
        arg2: { method_560: (arg0: number) => number; method_561: (arg0: number) => number; method_553: () => number },
        arg3: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => unknown;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 783 obf: bootstrap._bev
                getID: () => unknown;

                // 783 obf: bootstrap._mpi
                method_401: () => unknown;

                // 783 obf: bootstrap._mpd
                method_398: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_559: () => void;
    method_13: () => void;
    method_329: () => void;
}) & {
    // 783 obf: bootstrap.baf._kyh
    field_606: number;
};
// 783 obf: bootstrap.baf._kyh
Js5DiskCache.field_606 = field_4385;

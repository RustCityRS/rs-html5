import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { DiskCache } from './DiskCache';
import { Js5CacheStatus } from './Js5CacheStatus';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 831 obf: bootstrap.ey

// 831 obf: bootstrap.ey

// 831 obf: bootstrap.ey.v
const field_5160 = 1;
// 831 obf: bootstrap.ey.k
const field_5161 = 0xffffffff;
// 831 obf: bootstrap.ey.u
const field_5162 = field_5161 - field_5160;
// 831 obf: bootstrap.ey.i
const field_5163 = false;
// 831 obf: bootstrap.ey.x
const field_5164 = false;
// 831 obf: bootstrap.ey.c
const field_5165 = 3e4;
// 831 obf: bootstrap.ey.t
const field_5166 = 1e3;
// 831 obf: bootstrap.ey.s
const field_5167 = 5242880;
// 831 obf: bootstrap.ey.n
const field_5168 = 300;
// 831 obf: bootstrap.ey.b
const field_5169 = 2;
// 831 obf: bootstrap.ey.o
const field_5170 = 'version';
// 831 obf: bootstrap.ey.g
const field_5171 = 1;
// 831 obf: bootstrap.ey.a
const field_5172 = 0;
// 831 obf: bootstrap.ey.m
const field_5173 = 1;
// 831 obf: bootstrap.ey.q
const field_5174 = 2;
// 831 obf: bootstrap.ey.e
const field_5175 = 3;
// 831 obf: bootstrap.ey.h
const field_5176 = 4;
// 831 obf: bootstrap.ey.j
const field_5177 = 5;
// 831 obf: bootstrap.ey.r
const field_5178 = 6;

// 831 obf: bootstrap.ey.d
// 831 obf: bootstrap.ey
export const Js5DiskCache = ((arg0) => {
    let method_7663: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; version: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7664: (
        arg0: { method_463: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._njd
            method_1151: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 831 obf: bootstrap._lrx
        code: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_1142: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1141: (arg0: number) => unknown;
        method_1143: (arg0: number) => void;
        method_1144: () => number;
        getSize: () => number;
        getFirst: () => unknown;
        getNext: () => unknown;
        method_1151: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 831 obf: bootstrap.getByID
        getByID: (arg0: number) => unknown;

        // 831 obf: bootstrap._tzu
        method_473: () => number;

        // 831 obf: bootstrap._bmn
        getFirst: () => unknown;

        // 831 obf: bootstrap._bmo
        getNext: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_5172;
    let var14: number;

    const method_7641 = (arg0: number): number => {
        let var1 = (var9.getByID(arg0) as { method_464: () => unknown }).method_464();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_5160;
    };

    const method_7642 = (arg0: { method_463: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_463());

    const method_7643 = (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => unknown;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_463() !== undefined) {
            var1 +=
                (method_7642 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7642)(arg0, arg1) + '-' + arg0.method_463();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_460()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7644 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => unknown;

        // 831 obf: bootstrap._nkn
        method_460: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_460()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7645 = (): void => {
        var6 = new Array<{
            // 831 obf: bootstrap._bdo
            serialize: () => unknown;

            // 831 obf: bootstrap._xkq
            method_1142: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._xkp
            method_1141: (arg0: number) => unknown;

            // 831 obf: bootstrap._xkr
            method_1143: (arg0: number) => void;

            // 831 obf: bootstrap._njb
            method_1144: () => number;

            // 831 obf: bootstrap.getSize
            getSize: () => number;

            // 831 obf: bootstrap._bmn
            getFirst: () => unknown;

            // 831 obf: bootstrap._bmo
            getNext: () => unknown;

            // 831 obf: bootstrap._njd
            method_1151: () => number;
        }>(var9.method_473() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7646 = (arg0: number, arg1: number): number => {
        if (arg1 > field_5162) {
            return method_7641(arg0) - 1 + (arg1 - field_5161);
        }
        return arg1;
    };

    const method_7647 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        let var1 = var6[arg0];
        if (var1 === undefined) {
            method_7651(
                var9.getByID(arg0) as {
                    // 831 obf: bootstrap._bgb
                    getID: () => number;
                }
            );
            var1 = var6[arg0];
        }
        arg1 = method_7646(arg0, arg1);
        var1.method_1142(arg1, arg2, arg3, arg4);
    };

    const method_7648 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        if (var1 === undefined) {
            return undefined;
        }
        arg1 = method_7646(arg0, arg1);
        return var1.method_1141(arg1);
    };

    const method_7649 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        if (var1 !== undefined) {
            arg1 = method_7646(arg0, arg1);
            var1.method_1143(arg1);
        }
    };

    const method_7650 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7651 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1142: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1141: (arg0: number) => unknown;
                  method_1143: (arg0: number) => void;
                  method_1144: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  method_1151: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7641(var1));
        method_7650(arg0);
    };

    const method_7652 = (
        arg0: {
            // 831 obf: bootstrap._bgb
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
                  // 831 obf: bootstrap._njb
                  method_1144: () => number;

                  // 831 obf: bootstrap._xkp
                  method_1141: (arg0: number) => { crc: unknown; version: unknown; bytes: unknown };

                  // 831 obf: bootstrap._xkr
                  method_1143: (arg0: number) => void;

                  // 831 obf: bootstrap._xkq
                  method_1142: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1142: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1141: (arg0: number) => unknown;
                  method_1143: (arg0: number) => void;
                  method_1144: () => number;
                  getSize: () => number;
                  getFirst: () => unknown;
                  getNext: () => unknown;
                  method_1151: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('432 ');
        }
        const var3 = var2.method_1144();
        const var4 = method_7641(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_1142: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_1141: (arg0: number) => unknown;
                      method_1143: (arg0: number) => void;
                      method_1144: () => number;
                      getSize: () => number;
                      getFirst: () => unknown;
                      getNext: () => unknown;
                      method_1151: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_5160; var5++) {
                const var6_2 = var2.method_1141(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_1143(var3 - 1 - var5);
                    const var7 = method_7646(var1, field_5161 - var5);
                    (
                        var2.method_1142 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_1142
                    )(var7, var6_2.crc, var6_2.version, var6_2.bytes);
                }
            }
            method_7650(arg0);
        }
    };

    const method_7653 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => unknown;

        // 831 obf: bootstrap._nkn
        method_460: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7644(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7652 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7652)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7644(arg0));
                    (method_7651 as ((arg0_2: typeof arg0) => void) & typeof method_7651)(arg0);
                }
                var7--;
            },
            (arg0?: unknown): void => {
                var7--;
            }
        );
    };

    const method_7654 = (): void => {
        method_7645();
        var7 = 0;
        for (let var1 = var9.getFirst(); var1 !== undefined; var1 = var9.getNext()) {
            var7++;
            method_7653(
                var1 as {
                    // 831 obf: bootstrap._bgb
                    getID: () => unknown;

                    // 831 obf: bootstrap._nkn
                    method_460: () => unknown;
                }
            );
        }
    };

    const method_7655 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;

        // 831 obf: bootstrap._nkn
        method_460: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7644(arg0), var6[var1].serialize(), false);
    };

    const method_7656 = (
        arg0: {
            // 831 obf: bootstrap._nkw
            method_466: () => number;

            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: { getSize: () => number; getFirst: () => unknown; getNext: () => unknown; method_1151: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_466();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.getFirst(); var4 !== undefined; var4 = arg1.getNext()) {
            if ((var3.method_1149() as number) >= field_5168 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_1152(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 831 obf: bootstrap.ey._duf
        method_1147: () => string;

        // 831 obf: bootstrap.ey._hqx
        method_1152: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: {
                // 831 obf: bootstrap._njd
                method_1151: () => number;
            }
        ) => void;

        // 831 obf: bootstrap.ey._lml
        method_475: () => void;

        // 831 obf: bootstrap.ey._kb
        ready: () => boolean;

        // 831 obf: bootstrap.ey._pz
        service: () => undefined;

        // 831 obf: bootstrap.ey._hqr
        method_1153: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 831 obf: bootstrap.ey._lmq
        method_1154: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 831 obf: bootstrap.ey._lms
        method_1155: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 831 obf: bootstrap._bgb
                    getID: () => number;

                    // 831 obf: bootstrap._nks
                    method_463: () => unknown;

                    // 831 obf: bootstrap._nkn
                    method_460: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 831 obf: bootstrap._bgb
                    getID: () => number;

                    // 831 obf: bootstrap._nks
                    method_463: () => unknown;

                    // 831 obf: bootstrap._nkn
                    method_460: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 831 obf: bootstrap.ey._hqz
        method_1156: () => void;

        // 831 obf: bootstrap.ey._heb
        method_33: () => void;

        // 831 obf: bootstrap.ey._jxq
        resetPool: () => void;
    } = {
        // 831 obf: bootstrap.ey._duf
        method_1147() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_1147();
            }
        },

        method_475(): void {
            for (let var1 = var9.getFirst(); var1 !== undefined; var1 = var9.getNext()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    continue;
                }
                if ((method_7641 as ((arg0: typeof var2) => number) & typeof method_7641)(var2) > var3.method_1144()) {
                    (
                        method_7652 as ((
                            arg0: {
                                // 831 obf: bootstrap._bgb
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7652
                    )(
                        var1 as {
                            // 831 obf: bootstrap._bgb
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
                if (var1 - var11 > field_5165) {
                    var11 = var1;
                    method_7659();
                }
                if (var1 - var12 > field_5166) {
                    var12 = var1;
                    let var2 = field_5167;
                    for (let var3_2 = var9.getFirst(); var3_2 !== undefined && var2 > 0; var3_2 = var9.getNext()) {
                        const var4_2 = var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()];
                        if (var4_2 === undefined) {
                            continue;
                        }
                        var2 -= method_7656(
                            var3_2 as {
                                // 831 obf: bootstrap._nkw
                                method_466: () => number;

                                // 831 obf: bootstrap._bgb
                                getID: () => number;

                                // 831 obf: bootstrap._nks
                                method_463: () => unknown;

                                // 831 obf: bootstrap._nkn
                                method_460: () => unknown;
                            },
                            var4_2,
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_1146();
                    }
                }
                return;
            }
            if (var13 === field_5172) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_1146: () => void;
                              method_1147: () => unknown;
                              method_1148: () => void;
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
                              method_154: (arg0: () => void, arg1: unknown) => void;
                              method_1145: (arg0: unknown, arg1: unknown) => void;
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
                    field_5170,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_5176;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_5176;
                    }
                );
                var13 = field_5175;
            }
            if (var13 === field_5175) {
                return;
            }
            if (var13 === field_5176) {
                const var5 = false;
                if (var14 > field_5169) {
                    throw new Error('434 ' + var14);
                }
                if (var14 < 2) {
                    method_7658();
                    var14 = 2;
                }
                if (var5) {
                    method_7657();
                }
                var13 = field_5177;
            }
            if (var13 === field_5177) {
                method_7654();
                var13 = field_5178;
            }
            if (var13 === field_5178) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 831 obf: bootstrap.ey._hqr
        method_1153(
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7643(arg0, arg1);
            const var4 = new Packet(var2);
            var4.method_214(arg1);
            var4.method_214(arg2.byteLength);
            var4.method_214(arg3);
            var4.method_214(arg4);
            var4.pArrayBuffer(arg2, 0, arg2.byteLength);
            var4.method_214(arg3);
            var4.method_214(arg4);
            var3.writeFile(
                method_7643(arg0, arg1),
                var4.getData(),
                arg0.method_463() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7647(var1, arg1, arg3, arg4, var2);
                    method_7650(arg0);
                },
                method_7660
            );
        },

        // 831 obf: bootstrap.ey._lmq
        method_1154(
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7643(arg0, arg1));
            if (var2 !== undefined) {
                return Js5CacheStatus.field_1547;
            }
            const var3_2 = method_7648(var1, arg1);
            if (var3_2 === undefined) {
                return Js5CacheStatus.field_1546;
            }
            if ((var3_2 as typeof var3_2 & { crc: unknown }).crc !== arg2.method_1157(arg1) || (var3_2 as typeof var3_2 & { version: unknown }).version !== arg2.method_1158(arg1)) {
                var15.method_1152(arg0, arg1, arg2);
                return Js5CacheStatus.field_1546;
            }
            return Js5CacheStatus.field_1545;
        },

        method_1155(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 831 obf: bootstrap._bgb
                    getID: () => number;

                    // 831 obf: bootstrap._nks
                    method_463: () => unknown;

                    // 831 obf: bootstrap._nkn
                    method_460: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 831 obf: bootstrap._bgb
                    getID: () => number;

                    // 831 obf: bootstrap._nks
                    method_463: () => unknown;

                    // 831 obf: bootstrap._nkn
                    method_460: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7661 = (): void => {
                method_7649(var1_2, arg1);
                method_7650(arg0);
                arg4(arg0, arg1);
            };

            const method_7662 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7661();
                    return;
                }
                const var1_2 = new Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7663(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; version: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_1152(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_463() === undefined) {
                        break;
                    }
                }
                method_7664(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_1150(method_7643(arg0, arg1), DiskCache.field_1548)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7662, arg2: typeof method_7661) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7643(arg0, arg1), method_7662, method_7661);
        },

        method_1152(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_463() === undefined || arg1 > field_5162) {
                method_7649(var1, arg1);
            } else {
                const var2 = (method_7642 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7642)(arg0, arg1);
                const var3_2 = arg0.method_463();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_1151() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7649(var1, var5);
                }
            }
            method_7650(arg0);
            var3.deleteFile(method_7643(arg0, arg1), method_7665, method_7666);
        },

        method_1156(): void {
            method_7658();
        },

        // 831 obf: bootstrap.ey._heb
        method_33(): void {
            DiskCache.printStacks();
        },

        // 831 obf: bootstrap.ey._jxq
        resetPool(): void {
            method_7659();
        }
    };

    const var32 = var15.method_475;
    if (arg0.field_1550 === undefined || arg0.field_1551 === undefined || arg0.field_1552 === undefined) {
        throw new Error('433 ');
    }
    var4 = arg0.field_1550;
    var5 = arg0.field_1551;
    var9 = arg0.field_1552;

    const method_7657 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_5169;
        var3.writeFile(field_5170, var1, false);
    };

    const method_7658 = (): void => {
        (
            var3.method_154 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_154>) &
                typeof var3.method_154
        )(undefined, (arg0?: unknown): void => {});
        method_7645();
        method_7657();
    };

    const method_7659 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7655(
                    var9.getByID(var1) as {
                        // 831 obf: bootstrap._bgb
                        getID: () => number;

                        // 831 obf: bootstrap._nkn
                        method_460: () => unknown;
                    }
                );
            }
        }
    };

    const method_7660 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_1154;

    const var38 = var15.method_1155;
    method_7663 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => number;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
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
            var15.method_1152(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_1157(var2)) {
            var15.method_1152(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_1158(var2)) {
            var15.method_1152(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.method_244(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            version: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_7648(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7647(var1, var2, var4, var5, var12);
            method_7650(arg0);
        } else if ((var11 as typeof var11 & { crc: number }).crc !== var4 || (var11 as typeof var11 & { version: number }).version !== var5 || (var11 as typeof var11 & { bytes: number }).bytes !== var12) {
            method_7647(var1, var2, var4, var5, var12);
            method_7650(arg0);
        }

        return true;
    };

    method_7664 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_463() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_5162) {
                method_7649(var1, arg1);
            } else {
                const var2 = (method_7642 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7642)(arg0, arg1);
                const var3 = arg0.method_463();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_1151() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7649(var1, var5);
                    }
                }
            }
            method_7650(arg0);
        }
    };

    const method_7665 = (arg0?: unknown): void => {};

    const method_7666 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_1152;

    const var42 = var15.method_1156;

    return var15;
}) as ((arg0: {
    // 831 obf: bootstrap._lmn
    field_1550: unknown;
    // 831 obf: bootstrap._qv
    field_1551: { code: unknown };
    // 831 obf: bootstrap._lmo
    field_1552: { getByID: (arg0: number) => unknown; method_473: () => number; getFirst: () => unknown; getNext: () => unknown };
}) => {
    method_1147: () => string;
    method_1152: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._njd
            method_1151: () => number;
        }
    ) => void;
    method_475: () => void;
    ready: () => boolean;
    service: () => undefined;
    method_1153: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1154: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number,
        arg2: { method_1157: (arg0: number) => unknown; method_1158: (arg0: number) => unknown; method_1151: () => number }
    ) => number;
    method_1155: (
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._nks
            method_463: () => unknown;

            // 831 obf: bootstrap._nkn
            method_460: () => unknown;
        },
        arg1: number,
        arg2: { method_1157: (arg0: number) => number; method_1158: (arg0: number) => number; method_1151: () => number },
        arg3: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => unknown;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 831 obf: bootstrap._bgb
                getID: () => unknown;

                // 831 obf: bootstrap._nks
                method_463: () => unknown;

                // 831 obf: bootstrap._nkn
                method_460: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_1156: () => void;
    method_33: () => void;
    resetPool: () => void;
}) & {
    // 831 obf: bootstrap.ey._lmt
    field_1553: number;
};
// 831 obf: bootstrap.ey._lmt
Js5DiskCache.field_1553 = field_5161;

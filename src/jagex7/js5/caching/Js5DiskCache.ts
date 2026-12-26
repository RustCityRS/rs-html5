import type { Js5Index } from '../index/Js5Index';
import { Packet } from '../../bytepacking/Packet';
import { class_95 } from '../../unidentified/class_95';
import { DiskCache } from './DiskCache';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';

// 789 obf: bootstrap.caa

// 789 obf: bootstrap.caa

// 789 obf: bootstrap.caa.u
const field_4980 = 1;
// 789 obf: bootstrap.caa.j
const field_4981 = 0xffffffff;
// 789 obf: bootstrap.caa.t
const field_4982 = field_4981 - field_4980;
// 789 obf: bootstrap.caa.h
const field_4983 = false;
// 789 obf: bootstrap.caa.v
const field_4984 = false;
// 789 obf: bootstrap.caa.c
const field_4985 = 3e4;
// 789 obf: bootstrap.caa.s
const field_4986 = 1e3;
// 789 obf: bootstrap.caa.r
const field_4987 = 5242880;
// 789 obf: bootstrap.caa.m
const field_4988 = 300;
// 789 obf: bootstrap.caa.b
const field_4989 = 2;
// 789 obf: bootstrap.caa.n
const field_4990 = 'version';
// 789 obf: bootstrap.caa.f
const field_4991 = 1;
// 789 obf: bootstrap.caa.a
const field_4992 = 0;
// 789 obf: bootstrap.caa.k
const field_4993 = 1;
// 789 obf: bootstrap.caa.o
const field_4994 = 2;
// 789 obf: bootstrap.caa.e
const field_4995 = 3;
// 789 obf: bootstrap.caa.g
const field_4996 = 4;
// 789 obf: bootstrap.caa.i
const field_4997 = 5;
// 789 obf: bootstrap.caa.q
const field_4998 = 6;

// 789 obf: bootstrap.caa.d
// 789 obf: bootstrap.caa
export const Js5DiskCache = ((arg0: {
    // 789 obf: bootstrap._lbw
    field_1268: unknown;
    // 789 obf: bootstrap._qf
    field_1269: { code: unknown };
    // 789 obf: bootstrap._lby
    field_1270: {
        getByID: (arg0: number) => { method_218: () => number } | { getID: () => number; method_214: () => unknown };
        method_145: () => number;
        method_150: () => unknown;
        method_151: () => unknown;
    };
}) => {
    let method_7574: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_942: number; data: unknown }[],
        arg7?: unknown
    ) => boolean;
    let method_7575: (
        arg0: { method_217: () => unknown; getID: () => number },
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._mvq
            method_1162: () => number;
        },
        arg3: unknown[]
    ) => void;

    let var3: ReturnType<NonNullable<typeof DiskCache>>;
    let var4: unknown;
    let var5: {
        // 789 obf: bootstrap._lhd
        code: unknown;
    };
    let var6: {
        serialize: () => unknown;
        method_1091: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1090: (arg0: number) => { crc: number; field_942: number; bytes: number };
        method_1092: (arg0: number) => void;
        method_1093: () => number;
        getSize: () => number;
        method_150: () => unknown;
        method_151: () => unknown;
        method_1162: () => number;
    }[];
    let var7: number;
    let var8 = false;
    let var9: {
        // 789 obf: bootstrap.getByID
        getByID: (arg0: number) => { method_218: () => number } | { getID: () => number; method_214: () => unknown };

        // 789 obf: bootstrap._tbq
        method_145: () => number;

        // 789 obf: bootstrap._blg
        method_150: () => unknown;

        // 789 obf: bootstrap._blh
        method_151: () => unknown;
    };
    let var10: boolean[];
    let var11 = 0;
    let var12 = 0;
    let var13 = field_4992;
    let var14: number;

    const method_7552 = (arg0: number): number => {
        let var1 = (
            var9.getByID(arg0) as ({ method_218: () => number } | { getID: () => number; method_214: () => unknown }) & {
                method_218: () => unknown;
            }
        ).method_218();
        if (var1 === undefined) {
            var1 = 0;
        }
        return (var1 as number) + field_4980;
    };

    const method_7553 = (arg0: { method_217: () => number }, arg1: number): number => Math.floor(arg1 / arg0.method_217());

    const method_7554 = (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => unknown;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number
    ): string => {
        let var1 = arg0.getID() + '-';
        if (arg0.method_217() !== undefined) {
            var1 +=
                (method_7553 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7553)(arg0, arg1) + '-' + arg0.method_217();
        } else {
            var1 += arg1 + '-1';
        }
        if (arg0.method_214()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7555 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => unknown;

        // 789 obf: bootstrap._mwy
        method_214: () => unknown;
    }): string => {
        let var1 = arg0.getID() + '-index';
        if (arg0.method_214()) {
            var1 += '-' + var5.code;
        }
        return var1;
    };

    const method_7556 = (): void => {
        var6 = new Array<{
            // 789 obf: bootstrap._bch
            serialize: () => unknown;

            // 789 obf: bootstrap._wip
            method_1091: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._win
            method_1090: (arg0: number) => { crc: number; field_942: number; bytes: number };

            // 789 obf: bootstrap._wir
            method_1092: (arg0: number) => void;

            // 789 obf: bootstrap._mvo
            method_1093: () => number;

            // 789 obf: bootstrap.getSize
            getSize: () => number;

            // 789 obf: bootstrap._blg
            method_150: () => unknown;

            // 789 obf: bootstrap._blh
            method_151: () => unknown;

            // 789 obf: bootstrap._mvq
            method_1162: () => number;
        }>(var9.method_145() + 1);
        var10 = new Array<boolean>(var6.length);
        for (let var1 = 0; var1 < var10.length; var1++) {
            var10[var1] = false;
        }
    };

    const method_7557 = (arg0: number, arg1: number): number => {
        if (arg1 > field_4982) {
            return method_7552(arg0) - 1 + (arg1 - field_4981);
        }
        return arg1;
    };

    const method_7558 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7557(arg0, arg1);
        var1.method_1091(arg1, arg2, arg3, arg4);
    };

    const method_7559 = (arg0: number, arg1: number) => {
        const var1 = var6[arg0];
        arg1 = method_7557(arg0, arg1);
        return var1.method_1090(arg1);
    };

    const method_7560 = (arg0: number, arg1: number): void => {
        const var1 = var6[arg0];
        arg1 = method_7557(arg0, arg1);
        var1.method_1092(arg1);
    };

    const method_7561 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }): void => {
        var10[arg0.getID()] = true;
    };

    const method_7562 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }): void => {
        const var1 = arg0.getID();
        (var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1091: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1090: (arg0: number) => { crc: number; field_942: number; bytes: number };
                  method_1092: (arg0: number) => void;
                  method_1093: () => number;
                  getSize: () => number;
                  method_150: () => unknown;
                  method_151: () => unknown;
                  method_1162: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(undefined, method_7552(var1));
        method_7561(arg0);
    };

    const method_7563 = (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1?: ArrayBuffer
    ) => {
        const var1 = arg0.getID();
        if (arg1 === undefined || arg1 === null || arg1.byteLength === 0) {
            method_7562(arg0);
            return;
        }
        let var2:
            | {
                  // 789 obf: bootstrap._mvo
                  method_1093: () => number;

                  // 789 obf: bootstrap._win
                  method_1090: (arg0: number) => { crc: unknown; field_942: unknown; bytes: unknown };

                  // 789 obf: bootstrap._wir
                  method_1092: (arg0: number) => void;

                  // 789 obf: bootstrap._wip
                  method_1091: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => void;
              }
            | Js5DiskFileFormat = ((var6[var1] as
            | {
                  serialize: () => unknown;
                  method_1091: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_1090: (arg0: number) => { crc: number; field_942: number; bytes: number };
                  method_1092: (arg0: number) => void;
                  method_1093: () => number;
                  getSize: () => number;
                  method_150: () => unknown;
                  method_151: () => unknown;
                  method_1162: () => number;
              }
            | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1));
        if (var2 === undefined) {
            throw new Error('860 ');
        }
        const var3 = var2.method_1093();
        const var4 = method_7552(var1);
        if (var3 < var4) {
            var2 = (var6[var1] as
                | {
                      serialize: () => unknown;
                      method_1091: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_1090: (arg0: number) => { crc: number; field_942: number; bytes: number };
                      method_1092: (arg0: number) => void;
                      method_1093: () => number;
                      getSize: () => number;
                      method_150: () => unknown;
                      method_151: () => unknown;
                      method_1162: () => number;
                  }
                | Js5DiskFileFormat) = new Js5DiskFileFormat(arg1, var4);
            for (let var5 = 0; var5 < field_4980; var5++) {
                const var6_2 = var2.method_1090(var3 - 1 - var5);
                if (var6_2 !== undefined) {
                    var2.method_1092(var3 - 1 - var5);
                    const var7 = method_7557(var1, field_4981 - var5);
                    (
                        var2.method_1091 as ((
                            arg0: number,
                            arg1: number | undefined,
                            arg2: number | undefined,
                            arg3: number | undefined
                        ) => void) &
                            typeof var2.method_1091
                    )(var7, var6_2.crc, var6_2.field_942, var6_2.bytes);
                }
            }
            method_7561(arg0);
        }
    };

    const method_7564 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => unknown;

        // 789 obf: bootstrap._mwy
        method_214: () => unknown;
    }): void => {
        (
            var3.readFile as ((
                arg0: string,
                arg1: (arg0: unknown, arg1: ArrayBuffer) => void,
                arg2: (arg0?: unknown) => void
            ) => ReturnType<typeof var3.readFile>) &
                typeof var3.readFile
        )(
            method_7555(arg0),
            (arg0_2: unknown, arg1: ArrayBuffer): void => {
                try {
                    (method_7563 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7563)(arg0, arg1);
                } catch ($ex) {
                    var3.deleteFile(method_7555(arg0));
                    (method_7562 as ((arg0_2: typeof arg0) => void) & typeof method_7562)(arg0);
                }
                var7--;
            },
            (arg0_2?: unknown): void => {
                (method_7562 as ((arg0_2: typeof arg0) => void) & typeof method_7562)(arg0);
                var7--;
            }
        );
    };

    const method_7565 = (): void => {
        method_7556();
        var7 = 0;
        for (let var1 = var9.method_150(); var1 !== undefined; var1 = var9.method_151()) {
            var7++;
            method_7564(
                var1 as {
                    // 789 obf: bootstrap._ber
                    getID: () => unknown;

                    // 789 obf: bootstrap._mwy
                    method_214: () => unknown;
                }
            );
        }
    };

    const method_7566 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;

        // 789 obf: bootstrap._mwy
        method_214: () => unknown;
    }): void => {
        const var1 = arg0.getID();
        var3.writeFile(method_7555(arg0), var6[var1].serialize(), false);
    };

    const method_7567 = (
        arg0: {
            // 789 obf: bootstrap._mxi
            method_149: () => number;

            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: { getSize: () => number; method_150: () => unknown; method_151: () => unknown; method_1162: () => number },
        arg2?: number
    ): number => {
        const var1 = arg0.method_149();
        if (var1 === undefined) {
            return 0;
        }
        let var2 = arg1.getSize();
        let var3_2 = 0;
        for (let var4 = arg1.method_150(); var4 !== undefined; var4 = arg1.method_151()) {
            if ((var3.method_1128() as number) >= field_4988 || var2 <= var1 || (arg2 !== undefined && var3_2 >= arg2)) {
                break;
            }
            var15.method_1159(arg0, (var4 as typeof var4 & { id: number }).id, arg1);
            var2 -= (var4 as typeof var4 & { bytes: number }).bytes;
            var3_2 += (var4 as typeof var4 & { bytes: number }).bytes;
        }
        return var3_2;
    };

    const var15: {
        // 789 obf: bootstrap.caa._dsm
        method_1126: () => string;

        // 789 obf: bootstrap.caa._hll
        method_1159: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: {
                // 789 obf: bootstrap._mvq
                method_1162: () => number;
            }
        ) => void;

        // 789 obf: bootstrap.caa._lbv
        method_147: () => void;

        // 789 obf: bootstrap.caa._jv
        ready: () => boolean;

        // 789 obf: bootstrap.caa._ph
        method_138: () => undefined;

        // 789 obf: bootstrap.caa._hle
        method_1156: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ) => void;

        // 789 obf: bootstrap.caa._lbz
        method_1171: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ) => number;

        // 789 obf: bootstrap.caa._lcb
        method_1172: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 789 obf: bootstrap._ber
                    getID: () => number;

                    // 789 obf: bootstrap._mxd
                    method_217: () => unknown;

                    // 789 obf: bootstrap._mwy
                    method_214: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 789 obf: bootstrap._ber
                    getID: () => number;

                    // 789 obf: bootstrap._mxd
                    method_217: () => unknown;

                    // 789 obf: bootstrap._mwy
                    method_214: () => unknown;
                },
                arg1: number
            ) => void
        ) => undefined;

        // 789 obf: bootstrap.caa._hlm
        method_1160: () => void;

        // 789 obf: bootstrap.caa._gxp
        method_25: () => void;

        // 789 obf: bootstrap.caa._jnd
        resetPool: () => void;
    } = {
        // 789 obf: bootstrap.caa._dsm
        method_1126() {
            if (var3 === undefined) {
                return 'No filesystem';
            } else {
                return var3.method_1126();
            }
        },

        method_147(): void {
            for (let var1 = var9.method_150(); var1 !== undefined; var1 = var9.method_151()) {
                const var2 = (var1 as typeof var1 & { getID: () => unknown }).getID();
                const var3 = var6[var2 as number];
                if (var3 === undefined) {
                    throw new Error('861 ');
                }
                if ((method_7552 as ((arg0: typeof var2) => number) & typeof method_7552)(var2) > var3.method_1093()) {
                    (
                        method_7563 as ((
                            arg0: {
                                // 789 obf: bootstrap._ber
                                getID: () => number;
                            },
                            arg1: unknown
                        ) => void) &
                            typeof method_7563
                    )(
                        var1 as {
                            // 789 obf: bootstrap._ber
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

        method_138() {
            if (var8) {
                const var1 = Date.now();
                if (var1 - var11 > field_4985) {
                    var11 = var1;
                    method_7570();
                }
                if (var1 - var12 > field_4986) {
                    var12 = var1;
                    let var2 = field_4987;
                    for (let var3_2 = var9.method_150(); var3_2 !== undefined && var2 > 0; var3_2 = var9.method_151()) {
                        var2 -= method_7567(
                            var3_2 as {
                                // 789 obf: bootstrap._mxi
                                method_149: () => number;

                                // 789 obf: bootstrap._ber
                                getID: () => number;

                                // 789 obf: bootstrap._mxd
                                method_217: () => unknown;

                                // 789 obf: bootstrap._mwy
                                method_214: () => unknown;
                            },
                            var6[(var3_2 as typeof var3_2 & { getID: () => number }).getID()],
                            var2
                        );
                    }
                    if (var3 !== undefined) {
                        var3.method_1125();
                    }
                }
                return;
            }
            if (var13 === field_4992) {
                var3 = DiskCache(
                    var4 as
                        | {
                              method_1125: () => void;
                              method_1126: () => unknown;
                              method_1127: () => void;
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
                              method_444: (arg0: () => void, arg1: unknown) => void;
                              method_1124: (arg0: unknown, arg1: unknown) => void;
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
                    field_4990,
                    (arg0: unknown, arg1: ArrayBuffer): void => {
                        if (arg1 !== null && arg1.byteLength > 0) {
                            var14 = new Uint8Array(arg1)[0];
                        }
                        var13 = field_4996;
                    },
                    (arg0?: unknown, arg1?: unknown): void => {
                        var13 = field_4996;
                    }
                );
                var13 = field_4995;
            }
            if (var13 === field_4995) {
                return;
            }
            if (var13 === field_4996) {
                const var4_2 = false;
                if (var14 > field_4989) {
                    throw new Error('863 ' + var14);
                }
                if (var14 < 2) {
                    method_7569();
                    var14 = 2;
                }
                if (var4_2) {
                    method_7568();
                }
                var13 = field_4997;
            }
            if (var13 === field_4997) {
                method_7565();
                var13 = field_4998;
            }
            if (var13 === field_4998) {
                if (var7 === 0) {
                    var32();
                    var8 = true;
                }
            }
        },

        // 789 obf: bootstrap.caa._hle
        method_1156(
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: ArrayBuffer,
            arg3: number,
            arg4: number
        ): void {
            const var1 = arg0.getID();
            if (arg2.byteLength < 1) {
                throw new Error('864 ' + var1 + '864 ' + arg1 + '864 ');
            }
            const var2 = 16 + arg2.byteLength + 8;
            const var3_2 = method_7554(arg0, arg1);
            const var4 = new Packet(var2);
            var4.method_196(arg1);
            var4.method_196(arg2.byteLength);
            var4.method_196(arg3);
            var4.method_196(arg4);
            var4.method_289(arg2, 0, arg2.byteLength);
            var4.method_196(arg3);
            var4.method_196(arg4);
            var3.writeFile(
                method_7554(arg0, arg1),
                var4.getData(),
                arg0.method_217() !== undefined,
                (arg0_2?: unknown): void => {
                    method_7558(var1, arg1, arg3, arg4, var2);
                    method_7561(arg0);
                },
                method_7571
            );
        },

        // 789 obf: bootstrap.caa._lbz
        method_1171(
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: Js5Index
        ): number {
            const var1 = arg0.getID();
            const var2 = var3.getFileStatus(method_7554(arg0, arg1));
            if (var2 !== undefined) {
                return class_95.field_1267;
            }
            const var3_2 = method_7559(var1, arg1);
            if (var3_2 === undefined) {
                return class_95.field_1266;
            }
            if (var3_2.crc !== arg2.method_1152(arg1) || var3_2.field_942 !== arg2.method_1151(arg1)) {
                var15.method_1159(arg0, arg1, arg2);
                return class_95.field_1266;
            }
            return class_95.field_1265;
        },

        method_1172(
            arg0,
            arg1: number,
            arg2: Js5Index,
            arg3: (
                arg0: {
                    // 789 obf: bootstrap._ber
                    getID: () => number;

                    // 789 obf: bootstrap._mxd
                    method_217: () => unknown;

                    // 789 obf: bootstrap._mwy
                    method_214: () => unknown;
                },
                arg1: number,
                arg2: unknown
            ) => void,
            arg4: (
                arg0: {
                    // 789 obf: bootstrap._ber
                    getID: () => number;

                    // 789 obf: bootstrap._mxd
                    method_217: () => unknown;

                    // 789 obf: bootstrap._mwy
                    method_214: () => unknown;
                },
                arg1: number
            ) => void
        ) {
            const var1_2 = arg0.getID();
            const method_7572 = (): void => {
                method_7560(var1_2, arg1);
                method_7561(arg0);
                arg4(arg0, arg1);
            };

            const method_7573 = (arg0_2: unknown, arg1_2: ArrayBuffer) => {
                if (arg1_2 === null || arg1_2.byteLength <= 0) {
                    method_7572();
                    return;
                }
                const var1_2 = new Packet(undefined, arg1_2);
                const var2_3 = {};
                while (var1_2.getPos() < var1_2.getSize()) {
                    try {
                        if (!method_7574(arg0, arg1, arg2, arg3, arg4, var1_2, var2_3 as { crc: number; field_942: number; data: unknown }[], arg0_2)) {
                            return;
                        }
                    } catch ($ex) {
                        var15.method_1159(arg0, arg1, arg2);
                        arg4(arg0, arg1);
                        return;
                    }
                    if (arg0.method_217() === undefined) {
                        break;
                    }
                }
                method_7575(arg0, arg1, arg2, var2_3 as unknown[]);
                arg3(arg0, arg1, var2_3);
            };
            if (var3.method_1129(method_7554(arg0, arg1), DiskCache.field_1215)) {
                arg4(arg0, arg1);
                return;
            }
            (
                var3.readFile as ((arg0: string, arg1: typeof method_7573, arg2: typeof method_7572) => ReturnType<typeof var3.readFile>) &
                    typeof var3.readFile
            )(method_7554(arg0, arg1), method_7573, method_7572);
        },

        method_1159(arg0, arg1: number, arg2): void {
            const var1 = arg0.getID();
            if (arg0.method_217() === undefined || arg1 > field_4982) {
                method_7560(var1, arg1);
            } else {
                const var2 = (method_7553 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7553)(arg0, arg1);
                const var3_2 = arg0.method_217();
                const var4 = Math.min((var2 + 1) * (var3_2 as number), arg2.method_1162() + 1);
                for (let var5 = var2 * (var3_2 as number); var5 < var4; var5++) {
                    method_7560(var1, var5);
                }
            }
            method_7561(arg0);
            var3.deleteFile(method_7554(arg0, arg1), method_7576, method_7577);
        },

        method_1160(): void {
            method_7569();
        },

        // 789 obf: bootstrap.caa._gxp
        method_25(): void {
            DiskCache.printStacks();
        },

        // 789 obf: bootstrap.caa._jnd
        resetPool(): void {
            method_7570();
        }
    };

    const var32 = var15.method_147;
    if (arg0.field_1268 === undefined || arg0.field_1269 === undefined || arg0.field_1270 === undefined) {
        throw new Error('862 ');
    }
    var4 = arg0.field_1268;
    var5 = arg0.field_1269;
    var9 = arg0.field_1270;

    const method_7568 = (): void => {
        const var1 = new ArrayBuffer(1);
        new Uint8Array(var1)[0] = field_4989;
        var3.writeFile(field_4990, var1, false);
    };

    const method_7569 = (): void => {
        (
            var3.method_444 as ((arg0: undefined, arg1: (arg0?: unknown) => void) => ReturnType<typeof var3.method_444>) &
                typeof var3.method_444
        )(undefined, (arg0?: unknown): void => {});
        method_7556();
        method_7568();
    };

    const method_7570 = () => {
        if (var10 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < var10.length; var1++) {
            if (var10[var1] === true) {
                method_7566(
                    var9.getByID(var1) as {
                        // 789 obf: bootstrap._ber
                        getID: () => number;

                        // 789 obf: bootstrap._mwy
                        method_214: () => unknown;
                    }
                );
            }
        }
    };

    const method_7571 = (arg0?: unknown, arg1?: unknown): void => {};

    const var37 = var15.method_1171;

    const var38 = var15.method_1172;
    method_7574 = (
        arg0,
        arg1: number,
        arg2: Js5Index,
        arg3: unknown,
        arg4: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => number;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number
        ) => void,
        arg5: Packet,
        arg6: { crc: number; field_942: number; data: unknown }[],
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
            var15.method_1159(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var4 !== arg2.method_1152(var2)) {
            var15.method_1159(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }
        if (var5 !== arg2.method_1151(var2)) {
            var15.method_1159(arg0, arg1, arg2);
            arg4(arg0, arg1);
            return false;
        }

        const var9 = arg5.getPos();
        const var10 = new Packet(var3);
        arg5.setPos(var6);
        arg5.method_308(var10.getData(), 0, var3);
        var10.setPos(0);
        arg5.setPos(var9);
        arg6[var2] = {
            crc: var4,
            field_942: var5,
            data: var10.getData().slice(0)
        };
        const var11 = method_7559(var1, var2);
        const var12 = 16 + var3 + 8;
        if (var11 === undefined) {
            method_7558(var1, var2, var4, var5, var12);
            method_7561(arg0);
        } else if (var11.crc !== var4 || var11.field_942 !== var5 || var11.bytes !== var12) {
            method_7558(var1, var2, var4, var5, var12);
            method_7561(arg0);
        }

        return true;
    };

    method_7575 = (arg0, arg1: number, arg2, arg3: unknown[]): void => {
        if (arg0.method_217() !== undefined && arg3[arg1] === undefined) {
            const var1 = arg0.getID();
            if (arg1 > field_4982) {
                method_7560(var1, arg1);
            } else {
                const var2 = (method_7553 as ((arg0_2: typeof arg0, arg1: number) => number) & typeof method_7553)(arg0, arg1);
                const var3 = arg0.method_217();
                const var4 = Math.min((var2 + 1) * (var3 as number), arg2.method_1162() + 1);
                for (let var5 = var2 * (var3 as number); var5 < var4; var5++) {
                    if (arg3[var5] === undefined) {
                        method_7560(var1, var5);
                    }
                }
            }
            method_7561(arg0);
        }
    };

    const method_7576 = (arg0?: unknown): void => {};

    const method_7577 = (arg0?: unknown, arg1?: unknown): void => {};

    const var41 = var15.method_1159;

    const var42 = var15.method_1160;

    return var15;
}) as ((arg0: {
    field_1268: unknown;
    field_1269: { code: unknown };
    field_1270: {
        getByID: (arg0: number) => { method_218: () => unknown } | { getID: () => unknown; method_214: () => unknown };
        method_145: () => number;
        method_150: () => unknown;
        method_151: () => unknown;
    };
}) => {
    method_1126: () => string;
    method_1159: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._mvq
            method_1162: () => number;
        }
    ) => void;
    method_147: () => void;
    ready: () => boolean;
    method_138: () => undefined;
    method_1156: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number,
        arg2: ArrayBuffer,
        arg3: number,
        arg4: number
    ) => void;
    method_1171: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number,
        arg2: { method_1152: (arg0: number) => number; method_1151: (arg0: number) => number; method_1162: () => number }
    ) => number;
    method_1172: (
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;

            // 789 obf: bootstrap._mxd
            method_217: () => unknown;

            // 789 obf: bootstrap._mwy
            method_214: () => unknown;
        },
        arg1: number,
        arg2: { method_1152: (arg0: number) => number; method_1151: (arg0: number) => number; method_1162: () => number },
        arg3: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => unknown;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number,
            arg2: unknown
        ) => void,
        arg4: (
            arg0: {
                // 789 obf: bootstrap._ber
                getID: () => unknown;

                // 789 obf: bootstrap._mxd
                method_217: () => unknown;

                // 789 obf: bootstrap._mwy
                method_214: () => unknown;
            },
            arg1: number
        ) => void
    ) => undefined;
    method_1160: () => void;
    method_25: () => void;
    resetPool: () => void;
}) & {
    // 789 obf: bootstrap.caa._lcc
    field_1271: number;
};
// 789 obf: bootstrap.caa._lcc
Js5DiskCache.field_1271 = field_4981;

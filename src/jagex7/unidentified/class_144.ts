import { BrowserRuntime } from '../core/platform/BrowserRuntime';
type WebSqlTransaction = {
    // 789 obf: bootstrap.executeSql
    executeSql(
        query: string,
        values?: (string | number)[],
        success?: (
            tx: WebSqlTransaction,
            result: { rows: { length: number; item(index: number): { filename: string; data: string; updateTime: number } } }
        ) => void,
        failure?: (tx: WebSqlTransaction, error: Error) => void
    ): void;
};

// 789 obf: bootstrap.kc.b
const field_4958 = false;
// 789 obf: bootstrap.kc.a
const field_4959 = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
// 789 obf: bootstrap.kc.h
const field_4960 = 'SELECT data FROM cache WHERE filename=?;';
// 789 obf: bootstrap.kc.d
const field_4961 = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
// 789 obf: bootstrap.kc.f
const field_4962 = 'DELETE FROM cache WHERE filename=?;';
// 789 obf: bootstrap.kc.e
const field_4963 = 'DELETE FROM cache;';
// 789 obf: bootstrap.kc.g
const field_4964 = 'SELECT * FROM cache;';

// 789 obf: bootstrap.kc.c
// 789 obf: bootstrap.kc
export class class_144 {
    // 789 obf: bootstrap.kc._jv
    ready: () => boolean;

    // 789 obf: bootstrap.kc._dsm
    readonly method_1126: () => string;

    // 789 obf: bootstrap.kc._dso
    method_1127: (() => unknown) | undefined = undefined;

    // 789 obf: bootstrap.kc._dsq
    readonly method_1125: () => void;

    // 789 obf: bootstrap.kc.writeFile
    readonly writeFile: (
        arg0: string,
        arg1: {
            // 789 obf: bootstrap.byteLength
            byteLength: number;
        },
        arg2: unknown,
        arg3?: (arg0: string) => void,
        arg4?: (arg0: string, arg1: string) => void
    ) => void;

    // 789 obf: bootstrap.kc.readFile
    readonly readFile: (
        arg0: string,
        arg1?: (arg0?: string, arg1?: ArrayBuffer) => void,
        arg2?: (arg0?: string, arg1?: string) => void
    ) => void;

    // 789 obf: bootstrap.kc.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 789 obf: bootstrap.kc._bkh
    method_444: (arg0: () => void, arg1: unknown) => void;

    // 789 obf: bootstrap.kc._dsr
    readonly method_1124: (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => void;

    // 789 obf: bootstrap.kc.<init>
    constructor(arg0?: unknown, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('977 ');
        }
        let var1: unknown;
        let var2: {
            // 789 obf: bootstrap._jbn
            field_942: string;

            // 789 obf: bootstrap.changeVersion
            changeVersion: (
                arg0: string,
                arg1: string,
                arg2: (arg0: {
                    // 789 obf: bootstrap.executeSql
                    executeSql: (arg0: string) => void;
                }) => void,
                arg3: (arg0: {
                    // 789 obf: bootstrap._bwv
                    field_788: unknown;
                }) => void,
                arg4: () => void
            ) => void;

            // 789 obf: bootstrap.transaction
            transaction: (
                arg0:
                    | ((arg0: {
                          executeSql: (
                              arg0: string,
                              arg1: unknown[],
                              arg2: () => unknown,
                              arg3: (arg0: unknown, arg1: unknown) => unknown
                          ) => void;
                      }) => void)
                    | ((arg0: {
                          executeSql: (
                              arg0: string,
                              arg1: unknown[],
                              arg2: () => unknown,
                              arg3: (arg0?: unknown, arg1?: unknown) => unknown
                          ) => void;
                      }) => void)
                    | ((arg0: { executeSql: (arg0: string, arg1: unknown[], arg2: () => unknown, arg3: unknown) => void }) => void)
            ) => void;

            // 789 obf: bootstrap.readTransaction
            readTransaction: (
                arg0:
                    | ((arg0: {
                          executeSql: (
                              arg0: string,
                              arg1: unknown[],
                              arg2: (arg0: unknown, arg1: unknown) => unknown,
                              arg3: (arg0: unknown, arg1: unknown) => unknown
                          ) => void;
                      }) => void)
                    | ((arg0: {
                          executeSql: (
                              arg0: string,
                              arg1: unknown[],
                              arg2: (arg0: unknown, arg1: unknown) => unknown,
                              arg3: (arg0?: unknown, arg1?: unknown) => unknown
                          ) => void;
                      }) => void)
            ) => void;
        } | null = null;
        const var3 = '1.0';
        const var4 = 'RuneScape Cache';
        let var5 = false;
        let var6 = 'WebSQL';
        const method_7522 = (arg0: (arg0: number, arg1?: unknown) => void, arg1?: unknown): void => {
            if (BrowserRuntime.method_37(navigator, 'temporaryStorage') !== undefined) {
                BrowserRuntime.method_37(navigator, 'temporaryStorage')!.queryUsageAndQuota(
                    arg0,
                    arg1 as ((error: DOMException) => void) | undefined
                );
            } else if (BrowserRuntime.method_37(window, 'storageInfo') !== undefined) {
                BrowserRuntime.method_37(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_37(window, 'storageInfo')!.TEMPORARY,
                    arg0,
                    arg1 as ((error: DOMException) => void) | undefined
                );
            }
        };
        this.ready = () => {
            return var5;
        };
        this.method_1126 = () => {
            return var6;
        };
        this.method_1125 = () => {
            method_7522((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var6 = 'Disk:' + var1 + 'M';
            });
        };
        this.writeFile = (
            arg0: string,
            arg1: {
                // 789 obf: bootstrap.byteLength
                byteLength: number;
            },
            arg2: unknown,
            arg3?: (arg0: string) => void,
            arg4?: (arg0: string, arg1: string) => void
        ) => {
            if (!var5) {
                throw new Error('979 ');
            }
            const method_7525 = (): void => {
                if (arg3 !== undefined) {
                    arg3(arg0);
                }
            };

            const method_7526 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0: string, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7527 = (arg0_2: ArrayBuffer): void => {
                const var1_2 = method_7524(arg0_2);
                var2!.transaction(
                    (arg0_2: {
                        executeSql: (arg0: string, arg1: string[], arg2: () => void, arg3: (arg0: unknown, arg1: unknown) => void) => void;
                    }): void => {
                        (
                            arg0_2.executeSql as ((
                                arg0: string,
                                arg1: (string | number)[],
                                arg2: typeof method_7525,
                                arg3: (arg0: unknown, arg1: unknown) => void
                            ) => void) &
                                typeof arg0_2.executeSql
                        )(field_4961, [arg0, var1_2, Date.now()], method_7525, (arg0: unknown, arg1: unknown): void => {
                            method_7526(arg1);
                        });
                    }
                );
            };
            if (arg2) {
                this.readFile(
                    arg0,
                    (arg0?: string, arg1_2?: ArrayBuffer): void => {
                        let var1: typeof arg1;
                        if (arg1_2 === undefined || arg1_2 === null || arg1_2.byteLength === 0) {
                            var1 = arg1;
                        } else {
                            const var2 = new Uint8Array(arg1_2.byteLength + arg1.byteLength);
                            var2.set(new Uint8Array(arg1_2));
                            var2.set(
                                new (Uint8Array as (new (arg0: typeof arg1) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg1),
                                arg1_2.byteLength
                            );
                            var1 = var2.buffer;
                        }
                        (method_7527 as ((arg0: typeof var1) => void) & typeof method_7527)(var1);
                    },
                    (arg0?: string, arg1_2?: string): void => {
                        method_7527(arg1 as ArrayBuffer);
                    }
                );
            } else {
                method_7527(arg1 as ArrayBuffer);
            }
        };
        this.readFile = (
            arg0: string,
            arg1?: (arg0?: string, arg1?: ArrayBuffer) => void,
            arg2?: (arg0?: string, arg1?: string) => void
        ) => {
            if (!var5) {
                throw new Error('980 ');
            }
            let var1: string;
            const method_7528 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0: string, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };
            (
                var2!.readTransaction as (
                    arg0: (arg0: {
                        executeSql: (
                            arg0: string,
                            arg1: string[],
                            arg2: (arg0: unknown, arg1: { rows: { length: number; item: (arg0: unknown) => unknown } }) => undefined,
                            arg3: (arg0: unknown, arg1: unknown) => void
                        ) => void;
                    }) => void
                ) => void
            )((arg0_2): void => {
                (
                    arg0_2.executeSql as ((
                        arg0: string,
                        arg1: string[],
                        arg2: (
                            arg0: unknown,
                            arg1: {
                                // 789 obf: bootstrap.rows
                                rows: { length: number; item: (arg0: number) => { data: string } };
                            }
                        ) => undefined,
                        arg3: (arg0: unknown, arg1: unknown) => void
                    ) => void) &
                        typeof arg0_2.executeSql
                )(
                    field_4960,
                    [arg0],
                    (arg0_2: unknown, arg1_2) => {
                        if (arg1_2.rows.length < 1) {
                            if (arg2 !== undefined) {
                                (arg2 as ((arg0: string, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                            }
                            return;
                        }
                        if (arg1 !== undefined) {
                            const var1 = method_7523(arg1_2.rows.item(0).data);
                            (arg1 as ((arg0: string, arg1: typeof var1) => void) & typeof arg1)(arg0, var1);
                        }
                    },
                    (arg0: unknown, arg1: unknown): void => {
                        var1 = 'Error reading from database';
                        method_7528(arg1);
                    }
                );
            });
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('981 ');
            }
            var2!.transaction(
                (arg0_2: {
                    executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0?: unknown, arg1?: unknown) => void) => void;
                }): void => {
                    arg0_2.executeSql(
                        field_4962,
                        [arg0],
                        (): void => {
                            if (arg1 !== undefined) {
                                arg1(arg0);
                            }
                        },
                        (arg0_2?: unknown, arg1?: unknown): void => {
                            if (arg2 !== undefined) {
                                (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                            }
                        }
                    );
                }
            );
        };
        this.method_444 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('982 ');
            }
            var5 = false;
            var2!.transaction((arg0_2: { executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: unknown) => void }): void => {
                arg0_2.executeSql(
                    field_4963,
                    [],
                    (): void => {
                        var5 = true;
                        if (this.method_1127 !== undefined) {
                            this.method_1127();
                        }
                        if (arg0 !== undefined) {
                            arg0();
                        }
                    },
                    arg1
                );
            });
        };
        this.method_1124 = (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('983 ');
            }
            const var1: Record<number, { name: number; field_1224: unknown; size: number }> = {};
            (
                var2!.readTransaction as (
                    arg0: (arg0: {
                        executeSql: (
                            arg0: string,
                            arg1: unknown[],
                            arg2: (arg0: unknown, arg1: { rows: { length: number; item: (arg0: unknown) => unknown } }) => undefined,
                            arg3: (arg0?: unknown, arg1?: unknown) => void
                        ) => void;
                    }) => void
                ) => void
            )((arg0_2): void => {
                (
                    arg0_2.executeSql as ((
                        arg0: string,
                        arg1: unknown,
                        arg2: (
                            arg0: unknown,
                            arg1: {
                                // 789 obf: bootstrap.rows
                                rows: {
                                    length: number;
                                    item: (arg0: number) => { filename: number } | { updateTime: unknown } | { data: { length: number } };
                                };
                            }
                        ) => undefined,
                        arg3: (arg0?: unknown, arg1?: unknown) => void
                    ) => void) &
                        typeof arg0_2.executeSql
                )(
                    field_4964,
                    [],
                    (arg0_2: unknown, arg1) => {
                        if (arg1.rows.length === 0) {
                            arg0(var1);
                            return;
                        }
                        for (let var1_2 = 0; var1_2 < arg1.rows.length; var1_2++) {
                            const var2 = (
                                arg1.rows.item(var1_2) as (
                                    { filename: number } | { updateTime: unknown } | { data: { length: number } }
                                ) & {
                                    filename: unknown;
                                }
                            ).filename;
                            (var1[var2 as number] as
                                | { name: number; field_1224: unknown; size: number }
                                | { name: unknown; field_1224: unknown; size: number }) = {
                                name: var2,
                                field_1224: (
                                    arg1.rows.item(var1_2) as (
                                        { filename: number } | { updateTime: unknown } | { data: { length: number } }
                                    ) & {
                                        updateTime: unknown;
                                    }
                                ).updateTime,
                                size:
                                    (
                                        arg1.rows.item(var1_2) as (
                                            { filename: number } | { updateTime: unknown } | { data: { length: number } }
                                        ) & { data: { length: number } }
                                    ).data.length * 2
                            };
                        }
                        arg0(var1);
                    },
                    (arg0?: unknown, arg1_2?: unknown): void => {
                        if (arg1 !== undefined) {
                            (arg1 as ((arg0: string, arg1: string | {}) => void) & typeof arg1)(
                                (globalThis as typeof globalThis & { filename: string }).filename,
                                false ? {} : ''
                            );
                        }
                    }
                );
            });
        };

        var1 = arg0;
        const var9: unknown = arg1;
        (var2 as
            | {
                  // 789 obf: bootstrap._jbn
                  field_942: string;

                  // 789 obf: bootstrap.changeVersion
                  changeVersion: (
                      arg0: string,
                      arg1: string,
                      arg2: (arg0: {
                          // 789 obf: bootstrap.executeSql
                          executeSql: (arg0: string) => void;
                      }) => void,
                      arg3: (arg0: {
                          // 789 obf: bootstrap._bwv
                          field_788: unknown;
                      }) => void,
                      arg4: () => void
                  ) => void;

                  // 789 obf: bootstrap.transaction
                  transaction: (
                      arg0:
                          | ((arg0: {
                                executeSql: (
                                    arg0: string,
                                    arg1: unknown[],
                                    arg2: () => unknown,
                                    arg3: (arg0: unknown, arg1: unknown) => unknown
                                ) => void;
                            }) => void)
                          | ((arg0: {
                                executeSql: (
                                    arg0: string,
                                    arg1: unknown[],
                                    arg2: () => unknown,
                                    arg3: (arg0?: unknown, arg1?: unknown) => unknown
                                ) => void;
                            }) => void)
                          | ((arg0: { executeSql: (arg0: string, arg1: unknown[], arg2: () => unknown, arg3: unknown) => void }) => void)
                  ) => void;

                  // 789 obf: bootstrap.readTransaction
                  readTransaction: (
                      arg0:
                          | ((arg0: {
                                executeSql: (
                                    arg0: string,
                                    arg1: unknown[],
                                    arg2: (arg0: unknown, arg1: unknown) => unknown,
                                    arg3: (arg0: unknown, arg1: unknown) => unknown
                                ) => void;
                            }) => void)
                          | ((arg0: {
                                executeSql: (
                                    arg0: string,
                                    arg1: unknown[],
                                    arg2: (arg0: unknown, arg1: unknown) => unknown,
                                    arg3: (arg0?: unknown, arg1?: unknown) => unknown
                                ) => void;
                            }) => void)
                  ) => void;
              }
            | {
                  // 789 mapped synthetic member
                  version: string;

                  // 789 obf: bootstrap.changeVersion
                  changeVersion(
                      oldVersion: string,
                      newVersion: string,
                      update: (tx: WebSqlTransaction) => void,
                      failure: (error: Error) => void,
                      success: () => void
                  ): void;

                  // 789 obf: bootstrap.transaction
                  transaction(run: (tx: WebSqlTransaction) => void): void;

                  // 789 obf: bootstrap.readTransaction
                  readTransaction(run: (tx: WebSqlTransaction) => void): void;
              }
            | null) = (
            (
                globalThis as typeof globalThis & {
                    openDatabase: (
                        name: string,
                        version: string,
                        description: string,
                        quota: number
                    ) => {
                        // 789 mapped synthetic member
                        version: string;

                        // 789 obf: bootstrap.changeVersion
                        changeVersion(
                            oldVersion: string,
                            newVersion: string,
                            update: (tx: WebSqlTransaction) => void,
                            failure: (error: Error) => void,
                            success: () => void
                        ): void;

                        // 789 obf: bootstrap.transaction
                        transaction(run: (tx: WebSqlTransaction) => void): void;

                        // 789 obf: bootstrap.readTransaction
                        readTransaction(run: (tx: WebSqlTransaction) => void): void;
                    };
                }
            ).openDatabase as (
                arg0: typeof var1,
                arg1: string,
                arg2: string,
                arg3: number
            ) => {
                // 789 mapped synthetic member
                version: string;

                // 789 obf: bootstrap.changeVersion
                changeVersion(
                    oldVersion: string,
                    newVersion: string,
                    update: (tx: WebSqlTransaction) => void,
                    failure: (error: Error) => void,
                    success: () => void
                ): void;

                // 789 obf: bootstrap.transaction
                transaction(run: (tx: WebSqlTransaction) => void): void;

                // 789 obf: bootstrap.readTransaction
                readTransaction(run: (tx: WebSqlTransaction) => void): void;
            }
        )(var1, '', var4, 4194304);
        if (var2!.field_942 !== var3) {
            var2!.changeVersion(
                var2!.field_942,
                var3,
                (arg0): void => {
                    arg0.executeSql(field_4959);
                },
                (arg0): void => {
                    throw new Error('978 ' + arg0.field_788);
                },
                (): void => {
                    var5 = true;
                    if (this.method_1127 !== undefined) {
                        this.method_1127();
                    }
                }
            );
        } else {
            var5 = true;
            if (this.method_1127 !== undefined) {
                this.method_1127();
            }
        }
        const var10 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
        const method_7523 = (arg0: string) => {
            let var1 = (arg0.length / 4) * 3;
            const var2 = new ArrayBuffer(var1);
            const var3 = var10.indexOf(arg0.charAt(arg0.length - 1));
            const var4 = var10.indexOf(arg0.charAt(arg0.length - 2));
            var1 = (arg0.length / 4) * 3;
            if (var3 == 64) {
                var1--;
            }
            if (var4 == 64) {
                var1--;
            }
            let var5: Uint8Array;

            let var13 = 0;
            let var14 = 0;
            if (var2) {
                var5 = new Uint8Array(var2);
            } else {
                var5 = new Uint8Array(var1);
            }
            arg0 = arg0.replace(/[^A-Za-z0-9\+\/\=]/g, '');
            for (var13 = 0; var13 < var1; var13 += 3) {
                const var9 = var10.indexOf(arg0.charAt(var14++));
                const var10_2 = var10.indexOf(arg0.charAt(var14++));
                const var11 = var10.indexOf(arg0.charAt(var14++));
                const var12 = var10.indexOf(arg0.charAt(var14++));
                const var6 = (var9 << 2) | (var10_2 >> 4);
                const var7 = ((var10_2 & 15) << 4) | (var11 >> 2);
                const var8 = ((var11 & 3) << 6) | var12;
                var5[var13] = var6;
                if (var11 != 64) {
                    var5[var13 + 1] = var7;
                }
                if (var12 != 64) {
                    var5[var13 + 2] = var8;
                }
            }
            return var5.buffer;
        };
        const method_7524 = (arg0: ArrayBuffer): string => {
            let var1 = '';
            const var2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
            const var3 = new Uint8Array(arg0);
            const var4 = var3.byteLength;
            const var5 = var4 % 3;
            const var6 = var4 - var5;

            for (let var11 = 0; var11 < var6; var11 = var11 + 3) {
                const var12 = (var3[var11] << 16) | (var3[var11 + 1] << 8) | var3[var11 + 2];
                const var7 = (var12 & 0xfc0000) >> 18;
                const var8 = (var12 & 258048) >> 12;
                const var9 = (var12 & 4032) >> 6;
                const var10 = var12 & 63;
                var1 += var2[var7] + var2[var8] + var2[var9] + var2[var10];
            }
            if (var5 == 1) {
                const var13 = var3[var6];
                const var7 = (var13 & 252) >> 2;
                const var8 = (var13 & 3) << 4;
                var1 += var2[var7] + var2[var8] + '==';
            } else if (var5 == 2) {
                const var14 = (var3[var6] << 8) | var3[var6 + 1];
                const var7 = (var14 & 64512) >> 10;
                const var8 = (var14 & 1008) >> 4;
                const var9 = (var14 & 15) << 2;
                var1 += var2[var7] + var2[var8] + var2[var9] + '=';
            }

            return var1;
        };
    }
}

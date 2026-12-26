import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
type WebSqlTransaction = {
    // 855 obf: bootstrap.executeSql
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

import { Base64 } from '../../core/utils/Base64';

// 855 obf: bootstrap.qm.b
const field_5433 = false;
// 855 obf: bootstrap.qm.a
const field_5434 = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
// 855 obf: bootstrap.qm.i
const field_5435 = 'SELECT data FROM cache WHERE filename=?;';
// 855 obf: bootstrap.qm.e
const field_5436 = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
// 855 obf: bootstrap.qm.h
const field_5437 = 'DELETE FROM cache WHERE filename=?;';
// 855 obf: bootstrap.qm.g
const field_5438 = 'DELETE FROM cache;';
// 855 obf: bootstrap.qm.d
const field_5439 = 'SELECT * FROM cache;';

// 855 obf: bootstrap.qm.c
// 855 obf: bootstrap.qm
export class WebSQLFileAPI {
    // 855 obf: bootstrap.qm._jw
    readonly ready: () => boolean;

    // 855 obf: bootstrap.qm._dri
    readonly method_1542: () => string;

    // 855 obf: bootstrap.qm._drk
    method_1543: (() => unknown) | undefined = undefined;

    // 855 obf: bootstrap.qm._drm
    readonly method_1544: () => void;

    // 855 obf: bootstrap.qm.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap.byteLength
            byteLength: number;
        },
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 855 obf: bootstrap.qm.readFile
    readonly readFile: (
        arg0: unknown,
        arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
        arg2?: (arg0?: unknown, arg1?: string) => void
    ) => void;

    // 855 obf: bootstrap.qm.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 855 obf: bootstrap.qm._bel
    method_380: (arg0: () => void, arg1: unknown) => void;

    // 855 obf: bootstrap.qm._drn
    readonly method_1545: (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => void;

    // 855 obf: bootstrap.qm.<init>
    constructor(arg0?: unknown, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1342 ');
        }
        let var1: unknown;
        let var2: {
            // 855 obf: bootstrap.version
            version: string;

            // 855 obf: bootstrap.changeVersion
            changeVersion: (
                arg0: string,
                arg1: string,
                arg2: (arg0: {
                    // 855 obf: bootstrap.executeSql
                    executeSql: (arg0: string) => void;
                }) => void,
                arg3: (arg0: {
                    // 855 obf: bootstrap._bwk
                    field_581: unknown;
                }) => void,
                arg4: () => void
            ) => void;

            // 855 obf: bootstrap.transaction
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

            // 855 obf: bootstrap.readTransaction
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
        const method_7781 = (arg0: (arg0: number, arg1?: unknown) => void, arg1?: unknown): void => {
            if (BrowserRuntime.method_17(navigator, 'temporaryStorage') !== undefined) {
                BrowserRuntime.method_17(navigator, 'temporaryStorage')!.queryUsageAndQuota(
                    arg0,
                    arg1 as ((error: DOMException) => void) | undefined
                );
            } else if (BrowserRuntime.method_17(window, 'storageInfo') !== undefined) {
                BrowserRuntime.method_17(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_17(window, 'storageInfo')!.TEMPORARY,
                    arg0,
                    arg1 as ((error: DOMException) => void) | undefined
                );
            }
        };
        this.ready = () => {
            return var5;
        };
        this.method_1542 = () => {
            return var6;
        };
        this.method_1544 = () => {
            method_7781((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var6 = 'Disk:' + var1 + 'M';
            });
        };
        this.writeFile = (
            arg0: unknown,
            arg1: {
                // 855 obf: bootstrap.byteLength
                byteLength: number;
            },
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => {
            if (!var5) {
                throw new Error('1344 ');
            }
            const method_7782 = (): void => {
                if (arg3 !== undefined) {
                    arg3(arg0);
                }
            };

            const method_7783 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7784 = (arg0_2: ArrayBuffer): void => {
                const var1_2 = Base64.method_1602(arg0_2);
                var2!.transaction(
                    (arg0_2: {
                        executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0: unknown, arg1: unknown) => void) => void;
                    }): void => {
                        arg0_2.executeSql(field_5436, [arg0, var1_2, Date.now()], method_7782, (arg0: unknown, arg1: unknown): void => {
                            method_7783(arg1);
                        });
                    }
                );
            };
            if (arg2) {
                this.readFile(
                    arg0,
                    (arg0?: unknown, arg1_2?: ArrayBuffer): void => {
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
                        (method_7784 as ((arg0: typeof var1) => void) & typeof method_7784)(var1);
                    },
                    (arg0?: unknown, arg1_2?: string): void => {
                        method_7784(arg1 as ArrayBuffer);
                    }
                );
            } else {
                method_7784(arg1 as ArrayBuffer);
            }
        };
        this.readFile = (
            arg0: unknown,
            arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
            arg2?: (arg0?: unknown, arg1?: string) => void
        ) => {
            if (!var5) {
                throw new Error('1345 ');
            }
            let var1: string;
            const method_7785 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };
            (
                var2!.readTransaction as (
                    arg0: (arg0: {
                        executeSql: (
                            arg0: string,
                            arg1: unknown[],
                            arg2: (arg0: unknown, arg1: { rows: { length: number; item: (arg0: unknown) => unknown } }) => undefined,
                            arg3: (arg0: unknown, arg1: unknown) => void
                        ) => void;
                    }) => void
                ) => void
            )((arg0_2): void => {
                (
                    arg0_2.executeSql as ((
                        arg0: string,
                        arg1: unknown[],
                        arg2: (
                            arg0: unknown,
                            arg1: {
                                // 855 obf: bootstrap.rows
                                rows: { length: number; item: (arg0: number) => { data: string } };
                            }
                        ) => undefined,
                        arg3: (arg0: unknown, arg1: unknown) => void
                    ) => void) &
                        typeof arg0_2.executeSql
                )(
                    field_5435,
                    [arg0],
                    (arg0_2: unknown, arg1_2) => {
                        if (arg1_2.rows.length < 1) {
                            if (arg2 !== undefined) {
                                (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                            }
                            return;
                        }
                        if (arg1 !== undefined) {
                            const var1 = Base64.method_1601(arg1_2.rows.item(0).data);
                            (arg1 as ((arg0_2: typeof arg0, arg1: typeof var1) => void) & typeof arg1)(arg0, var1);
                        }
                    },
                    (arg0: unknown, arg1: unknown): void => {
                        var1 = 'Error reading from database';
                        method_7785(arg1);
                    }
                );
            });
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1346 ');
            }
            var2!.transaction(
                (arg0_2: {
                    executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0?: unknown, arg1?: unknown) => void) => void;
                }): void => {
                    arg0_2.executeSql(
                        field_5437,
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
        this.method_380 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1347 ');
            }
            var5 = false;
            var2!.transaction((arg0_2: { executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: unknown) => void }): void => {
                arg0_2.executeSql(
                    field_5438,
                    [],
                    (): void => {
                        var5 = true;
                        if (this.method_1543 !== undefined) {
                            this.method_1543();
                        }
                        if (arg0 !== undefined) {
                            arg0();
                        }
                    },
                    arg1
                );
            });
        };
        this.method_1545 = (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1348 ');
            }
            const var1: Record<number, { name: number; field_1821: unknown; size: number }> = {};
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
                                // 855 obf: bootstrap.rows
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
                    field_5439,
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
                                | { name: number; field_1821: unknown; size: number }
                                | { name: unknown; field_1821: unknown; size: number }) = {
                                name: var2,
                                field_1821: (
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
                  // 855 obf: bootstrap.version
                  version: string;

                  // 855 obf: bootstrap.changeVersion
                  changeVersion: (
                      arg0: string,
                      arg1: string,
                      arg2: (arg0: {
                          // 855 obf: bootstrap.executeSql
                          executeSql: (arg0: string) => void;
                      }) => void,
                      arg3: (arg0: {
                          // 855 obf: bootstrap._bwk
                          field_581: unknown;
                      }) => void,
                      arg4: () => void
                  ) => void;

                  // 855 obf: bootstrap.transaction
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

                  // 855 obf: bootstrap.readTransaction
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
                  // 855 obf: bootstrap.version
                  version: string;

                  // 855 obf: bootstrap.changeVersion
                  changeVersion(
                      oldVersion: string,
                      newVersion: string,
                      update: (tx: WebSqlTransaction) => void,
                      failure: (error: Error) => void,
                      success: () => void
                  ): void;

                  // 855 obf: bootstrap.transaction
                  transaction(run: (tx: WebSqlTransaction) => void): void;

                  // 855 obf: bootstrap.readTransaction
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
                        // 855 obf: bootstrap.version
                        version: string;

                        // 855 obf: bootstrap.changeVersion
                        changeVersion(
                            oldVersion: string,
                            newVersion: string,
                            update: (tx: WebSqlTransaction) => void,
                            failure: (error: Error) => void,
                            success: () => void
                        ): void;

                        // 855 obf: bootstrap.transaction
                        transaction(run: (tx: WebSqlTransaction) => void): void;

                        // 855 obf: bootstrap.readTransaction
                        readTransaction(run: (tx: WebSqlTransaction) => void): void;
                    };
                }
            ).openDatabase as (
                arg0: typeof var1,
                arg1: string,
                arg2: string,
                arg3: number
            ) => {
                // 855 obf: bootstrap.version
                version: string;

                // 855 obf: bootstrap.changeVersion
                changeVersion(
                    oldVersion: string,
                    newVersion: string,
                    update: (tx: WebSqlTransaction) => void,
                    failure: (error: Error) => void,
                    success: () => void
                ): void;

                // 855 obf: bootstrap.transaction
                transaction(run: (tx: WebSqlTransaction) => void): void;

                // 855 obf: bootstrap.readTransaction
                readTransaction(run: (tx: WebSqlTransaction) => void): void;
            }
        )(var1, '', var4, 4194304);
        if (var2!.version !== var3) {
            var2!.changeVersion(
                var2!.version,
                var3,
                (arg0): void => {
                    arg0.executeSql(field_5434);
                },
                (arg0): void => {
                    throw new Error('1343 ' + arg0.field_581);
                },
                (): void => {
                    var5 = true;
                    if (this.method_1543 !== undefined) {
                        this.method_1543();
                    }
                }
            );
        } else {
            var5 = true;
            if (this.method_1543 !== undefined) {
                this.method_1543();
            }
        }
    }
}

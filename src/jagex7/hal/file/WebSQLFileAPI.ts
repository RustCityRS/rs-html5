import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
type WebSqlTransaction = {
    // 822 obf: bootstrap.executeSql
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

// 822 obf: bootstrap.ng.d
const field_5309 = false;
// 822 obf: bootstrap.ng.c
const field_5310 = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
// 822 obf: bootstrap.ng.b
const field_5311 = 'SELECT data FROM cache WHERE filename=?;';
// 822 obf: bootstrap.ng.g
const field_5312 = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
// 822 obf: bootstrap.ng.i
const field_5313 = 'DELETE FROM cache WHERE filename=?;';
// 822 obf: bootstrap.ng.h
const field_5314 = 'DELETE FROM cache;';
// 822 obf: bootstrap.ng.a
const field_5315 = 'SELECT * FROM cache;';

// 822 obf: bootstrap.ng.e
// 822 obf: bootstrap.ng
export class WebSQLFileAPI {
    // 822 obf: bootstrap.ng._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.ng._dud
    readonly method_35: () => string;

    // 822 obf: bootstrap.ng._due
    method_36: (() => unknown) | undefined = undefined;

    // 822 obf: bootstrap.ng._dug
    readonly method_37: () => void;

    // 822 obf: bootstrap.ng.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap.byteLength
            byteLength: number;
        },
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 822 obf: bootstrap.ng.readFile
    readonly readFile: (
        arg0: unknown,
        arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
        arg2?: (arg0?: unknown, arg1?: string) => void
    ) => void;

    // 822 obf: bootstrap.ng.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 822 obf: bootstrap.ng._bkr
    method_33: (arg0: () => void, arg1: unknown) => void;

    // 822 obf: bootstrap.ng._duh
    readonly method_38: (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => void;

    // 822 obf: bootstrap.ng.<init>
    constructor(arg0?: unknown, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1286 ');
        }
        let var1: unknown;
        let var2: {
            // 822 obf: bootstrap.version
            version: string;

            // 822 obf: bootstrap.changeVersion
            changeVersion: (
                arg0: string,
                arg1: string,
                arg2: (arg0: {
                    // 822 obf: bootstrap.executeSql
                    executeSql: (arg0: string) => void;
                }) => void,
                arg3: (arg0: {
                    // 822 obf: bootstrap._bwr
                    field_970: unknown;
                }) => void,
                arg4: () => void
            ) => void;

            // 822 obf: bootstrap.transaction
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

            // 822 obf: bootstrap.readTransaction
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
        const method_7815 = (arg0: (arg0: number, arg1?: unknown) => void, arg1?: unknown): void => {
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
        this.method_35 = () => {
            return var6;
        };
        this.method_37 = () => {
            method_7815((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var6 = 'Disk:' + var1 + 'M';
            });
        };
        this.writeFile = (
            arg0: unknown,
            arg1: {
                // 822 obf: bootstrap.byteLength
                byteLength: number;
            },
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => {
            if (!var5) {
                throw new Error('1288 ');
            }
            const method_7816 = (): void => {
                if (arg3 !== undefined) {
                    arg3(arg0);
                }
            };

            const method_7817 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7818 = (arg0_2: ArrayBuffer): void => {
                const var1_2 = Base64.method_1130(arg0_2);
                var2!.transaction(
                    (arg0_2: {
                        executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0: unknown, arg1: unknown) => void) => void;
                    }): void => {
                        arg0_2.executeSql(field_5312, [arg0, var1_2, Date.now()], method_7816, (arg0: unknown, arg1: unknown): void => {
                            method_7817(arg1);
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
                        (method_7818 as ((arg0: typeof var1) => void) & typeof method_7818)(var1);
                    },
                    (arg0?: unknown, arg1_2?: string): void => {
                        method_7818(arg1 as ArrayBuffer);
                    }
                );
            } else {
                method_7818(arg1 as ArrayBuffer);
            }
        };
        this.readFile = (
            arg0: unknown,
            arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
            arg2?: (arg0?: unknown, arg1?: string) => void
        ) => {
            if (!var5) {
                throw new Error('1289 ');
            }
            let var1: string;
            const method_7819 = (arg0_2?: unknown): void => {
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
                                // 822 obf: bootstrap.rows
                                rows: { length: number; item: (arg0: number) => { data: string } };
                            }
                        ) => undefined,
                        arg3: (arg0: unknown, arg1: unknown) => void
                    ) => void) &
                        typeof arg0_2.executeSql
                )(
                    field_5311,
                    [arg0],
                    (arg0_2: unknown, arg1_2) => {
                        if (arg1_2.rows.length < 1) {
                            if (arg2 !== undefined) {
                                (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                            }
                            return;
                        }
                        if (arg1 !== undefined) {
                            const var1 = Base64.method_1129(arg1_2.rows.item(0).data);
                            (arg1 as ((arg0_2: typeof arg0, arg1: typeof var1) => void) & typeof arg1)(arg0, var1);
                        }
                    },
                    (arg0: unknown, arg1: unknown): void => {
                        var1 = 'Error reading from database';
                        method_7819(arg1);
                    }
                );
            });
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1290 ');
            }
            var2!.transaction(
                (arg0_2: {
                    executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0?: unknown, arg1?: unknown) => void) => void;
                }): void => {
                    arg0_2.executeSql(
                        field_5313,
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
        this.method_33 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1291 ');
            }
            var5 = false;
            var2!.transaction((arg0_2: { executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: unknown) => void }): void => {
                arg0_2.executeSql(
                    field_5314,
                    [],
                    (): void => {
                        var5 = true;
                        if (this.method_36 !== undefined) {
                            this.method_36();
                        }
                        if (arg0 !== undefined) {
                            arg0();
                        }
                    },
                    arg1
                );
            });
        };
        this.method_38 = (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1292 ');
            }
            const var1: Record<number, { name: number; field_1423: unknown; size: number }> = {};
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
                                // 822 obf: bootstrap.rows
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
                    field_5315,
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
                                | { name: number; field_1423: unknown; size: number }
                                | { name: unknown; field_1423: unknown; size: number }) = {
                                name: var2,
                                field_1423: (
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
                  // 822 obf: bootstrap.version
                  version: string;

                  // 822 obf: bootstrap.changeVersion
                  changeVersion: (
                      arg0: string,
                      arg1: string,
                      arg2: (arg0: {
                          // 822 obf: bootstrap.executeSql
                          executeSql: (arg0: string) => void;
                      }) => void,
                      arg3: (arg0: {
                          // 822 obf: bootstrap._bwr
                          field_970: unknown;
                      }) => void,
                      arg4: () => void
                  ) => void;

                  // 822 obf: bootstrap.transaction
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

                  // 822 obf: bootstrap.readTransaction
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
                  // 822 obf: bootstrap.version
                  version: string;

                  // 822 obf: bootstrap.changeVersion
                  changeVersion(
                      oldVersion: string,
                      newVersion: string,
                      update: (tx: WebSqlTransaction) => void,
                      failure: (error: Error) => void,
                      success: () => void
                  ): void;

                  // 822 obf: bootstrap.transaction
                  transaction(run: (tx: WebSqlTransaction) => void): void;

                  // 822 obf: bootstrap.readTransaction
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
                        // 822 obf: bootstrap.version
                        version: string;

                        // 822 obf: bootstrap.changeVersion
                        changeVersion(
                            oldVersion: string,
                            newVersion: string,
                            update: (tx: WebSqlTransaction) => void,
                            failure: (error: Error) => void,
                            success: () => void
                        ): void;

                        // 822 obf: bootstrap.transaction
                        transaction(run: (tx: WebSqlTransaction) => void): void;

                        // 822 obf: bootstrap.readTransaction
                        readTransaction(run: (tx: WebSqlTransaction) => void): void;
                    };
                }
            ).openDatabase as (
                arg0: typeof var1,
                arg1: string,
                arg2: string,
                arg3: number
            ) => {
                // 822 obf: bootstrap.version
                version: string;

                // 822 obf: bootstrap.changeVersion
                changeVersion(
                    oldVersion: string,
                    newVersion: string,
                    update: (tx: WebSqlTransaction) => void,
                    failure: (error: Error) => void,
                    success: () => void
                ): void;

                // 822 obf: bootstrap.transaction
                transaction(run: (tx: WebSqlTransaction) => void): void;

                // 822 obf: bootstrap.readTransaction
                readTransaction(run: (tx: WebSqlTransaction) => void): void;
            }
        )(var1, '', var4, 4194304);
        if (var2!.version !== var3) {
            var2!.changeVersion(
                var2!.version,
                var3,
                (arg0): void => {
                    arg0.executeSql(field_5310);
                },
                (arg0): void => {
                    throw new Error('1287 ' + arg0.field_970);
                },
                (): void => {
                    var5 = true;
                    if (this.method_36 !== undefined) {
                        this.method_36();
                    }
                }
            );
        } else {
            var5 = true;
            if (this.method_36 !== undefined) {
                this.method_36();
            }
        }
    }
}

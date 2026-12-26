import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
type WebSqlTransaction = {
    // 783 obf: bootstrap.executeSql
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

// 783 obf: bootstrap.dz.c
const field_4415 = false;
// 783 obf: bootstrap.dz.b
const field_4416 = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
// 783 obf: bootstrap.dz.d
const field_4417 = 'SELECT data FROM cache WHERE filename=?;';
// 783 obf: bootstrap.dz.f
const field_4418 = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
// 783 obf: bootstrap.dz.h
const field_4419 = 'DELETE FROM cache WHERE filename=?;';
// 783 obf: bootstrap.dz.g
const field_4420 = 'DELETE FROM cache;';
// 783 obf: bootstrap.dz.a
const field_4421 = 'SELECT * FROM cache;';

// 783 obf: bootstrap.dz.e
// 783 obf: bootstrap.dz
export class WebSQLFileAPI {
    // 783 obf: bootstrap.dz._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.dz._drb
    readonly method_391: () => string;

    // 783 obf: bootstrap.dz._drd
    method_392: (() => unknown) | undefined = undefined;

    // 783 obf: bootstrap.dz._drf
    readonly method_390: () => void;

    // 783 obf: bootstrap.dz.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap.byteLength
            byteLength: number;
        },
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 783 obf: bootstrap.dz.readFile
    readonly readFile: (
        arg0: unknown,
        arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
        arg2?: (arg0?: unknown, arg1?: string) => void
    ) => void;

    // 783 obf: bootstrap.dz.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.dz._bki
    method_388: (arg0: () => void, arg1: unknown) => void;

    // 783 obf: bootstrap.dz._drg
    readonly method_389: (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.dz.<init>
    constructor(arg0?: unknown, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1437 ');
        }
        let var1: unknown;
        let var2: unknown;
        let var3: {
            // 783 obf: bootstrap._izj
            field_592: string;

            // 783 obf: bootstrap.changeVersion
            changeVersion: (
                arg0: string,
                arg1: string,
                arg2: (arg0: {
                    // 783 obf: bootstrap.executeSql
                    executeSql: (arg0: string) => void;
                }) => void,
                arg3: (arg0: {
                    // 783 obf: bootstrap.message
                    message: unknown;
                }) => void,
                arg4: () => void
            ) => void;

            // 783 obf: bootstrap.transaction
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

            // 783 obf: bootstrap.readTransaction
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
        const var4 = '1.0';
        const var5 = 'RuneScape Cache';
        let var6 = false;
        let var7 = 'WebSQL';
        const method_7407 = (arg0: (arg0: number, arg1?: unknown) => void, arg1?: unknown): void => {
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
            return var6;
        };
        this.method_391 = () => {
            return var7;
        };
        this.method_390 = () => {
            method_7407((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var7 = 'Disk:' + var1 + 'M';
            });
        };
        this.writeFile = (
            arg0: unknown,
            arg1: {
                // 783 obf: bootstrap.byteLength
                byteLength: number;
            },
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => {
            if (!var6) {
                throw new Error('1439 ');
            }
            const method_7408 = (): void => {
                if (arg3 !== undefined) {
                    arg3(arg0);
                }
            };

            const method_7409 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7410 = (arg0_2: ArrayBuffer): void => {
                var3!.transaction(
                    (arg0_3: {
                        executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0: unknown, arg1: unknown) => void) => void;
                    }): void => {
                        const var1_2 = new Uint8Array(arg0_2);
                        let var2_2 = '';
                        for (let var3 = 0; var3 < var1_2.length; var3++) {
                            var2_2 += String.fromCharCode(var1_2[var3]);
                        }
                        arg0_3.executeSql(
                            field_4418,
                            [arg0, btoa(var2_2), Date.now()],
                            method_7408,
                            (arg0: unknown, arg1: unknown): void => {
                                method_7409(arg1);
                            }
                        );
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
                        (method_7410 as ((arg0: typeof var1) => void) & typeof method_7410)(var1);
                    },
                    (arg0?: unknown, arg1_2?: string): void => {
                        method_7410(arg1 as ArrayBuffer);
                    }
                );
            } else {
                method_7410(arg1 as ArrayBuffer);
            }
        };
        this.readFile = (
            arg0: unknown,
            arg1?: (arg0?: unknown, arg1?: ArrayBuffer) => void,
            arg2?: (arg0?: unknown, arg1?: string) => void
        ) => {
            if (!var6) {
                throw new Error('1440 ');
            }
            let var1: string;
            const method_7411 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };
            (
                var3!.readTransaction as (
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
                                // 783 obf: bootstrap.rows
                                rows: { length: number; item: (arg0: number) => { data: unknown } };
                            }
                        ) => undefined,
                        arg3: (arg0: unknown, arg1: unknown) => void
                    ) => void) &
                        typeof arg0_2.executeSql
                )(
                    field_4417,
                    [arg0],
                    (arg0_2: unknown, arg1_2) => {
                        if (arg1_2.rows.length < 1) {
                            if (arg2 !== undefined) {
                                (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                            }
                            return;
                        }
                        if (arg1 !== undefined) {
                            const var1 = atob(arg1_2.rows.item(0).data as string);
                            const var2 = new Uint8Array(var1.length);
                            for (let var3 = 0; var3 < var1.length; var3++) {
                                var2[var3] = var1.charCodeAt(var3);
                            }
                            arg1(arg0, var2.buffer);
                        }
                    },
                    (arg0: unknown, arg1: unknown): void => {
                        var1 = 'Error reading from database';
                        method_7411(arg1);
                    }
                );
            });
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var6) {
                throw new Error('1441 ');
            }
            var3!.transaction(
                (arg0_2: {
                    executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: (arg0?: unknown, arg1?: unknown) => void) => void;
                }): void => {
                    arg0_2.executeSql(
                        field_4419,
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
        this.method_388 = (arg0: () => void, arg1: unknown) => {
            if (!var6) {
                throw new Error('1442 ');
            }
            var6 = false;
            var3!.transaction((arg0_2: { executeSql: (arg0: string, arg1: unknown[], arg2: () => void, arg3: unknown) => void }): void => {
                arg0_2.executeSql(
                    field_4420,
                    [],
                    (): void => {
                        var6 = true;
                        if (this.method_392 !== undefined) {
                            this.method_392();
                        }
                        if (arg0 !== undefined) {
                            arg0();
                        }
                    },
                    arg1
                );
            });
        };
        this.method_389 = (arg0: (arg0: unknown) => void, arg1?: (arg0: unknown, arg1: string) => void) => {
            if (!var6) {
                throw new Error('1443 ');
            }
            const var1: Record<number, { name: number; field_632: unknown; size: number }> = {};
            (
                var3!.readTransaction as (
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
                                // 783 obf: bootstrap.rows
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
                    field_4421,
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
                                { name: number; field_632: unknown; size: number } | { name: unknown; field_632: unknown; size: number }) =
                                {
                                    name: var2,
                                    field_632: (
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
        var2 = arg1;
        (var3 as
            | {
                  // 783 obf: bootstrap._izj
                  field_592: string;

                  // 783 obf: bootstrap.changeVersion
                  changeVersion: (
                      arg0: string,
                      arg1: string,
                      arg2: (arg0: {
                          // 783 obf: bootstrap.executeSql
                          executeSql: (arg0: string) => void;
                      }) => void,
                      arg3: (arg0: {
                          // 783 obf: bootstrap.message
                          message: unknown;
                      }) => void,
                      arg4: () => void
                  ) => void;

                  // 783 obf: bootstrap.transaction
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

                  // 783 obf: bootstrap.readTransaction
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
                  // 783 mapped synthetic member
                  version: string;

                  // 783 obf: bootstrap.changeVersion
                  changeVersion(
                      oldVersion: string,
                      newVersion: string,
                      update: (tx: WebSqlTransaction) => void,
                      failure: (error: Error) => void,
                      success: () => void
                  ): void;

                  // 783 obf: bootstrap.transaction
                  transaction(run: (tx: WebSqlTransaction) => void): void;

                  // 783 obf: bootstrap.readTransaction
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
                        // 783 mapped synthetic member
                        version: string;

                        // 783 obf: bootstrap.changeVersion
                        changeVersion(
                            oldVersion: string,
                            newVersion: string,
                            update: (tx: WebSqlTransaction) => void,
                            failure: (error: Error) => void,
                            success: () => void
                        ): void;

                        // 783 obf: bootstrap.transaction
                        transaction(run: (tx: WebSqlTransaction) => void): void;

                        // 783 obf: bootstrap.readTransaction
                        readTransaction(run: (tx: WebSqlTransaction) => void): void;
                    };
                }
            ).openDatabase as (
                arg0: typeof var1,
                arg1: string,
                arg2: string,
                arg3: typeof var2
            ) => {
                // 783 mapped synthetic member
                version: string;

                // 783 obf: bootstrap.changeVersion
                changeVersion(
                    oldVersion: string,
                    newVersion: string,
                    update: (tx: WebSqlTransaction) => void,
                    failure: (error: Error) => void,
                    success: () => void
                ): void;

                // 783 obf: bootstrap.transaction
                transaction(run: (tx: WebSqlTransaction) => void): void;

                // 783 obf: bootstrap.readTransaction
                readTransaction(run: (tx: WebSqlTransaction) => void): void;
            }
        )(var1, '', var5, var2);
        if (var3!.field_592 !== var4) {
            var3!.changeVersion(
                var3!.field_592,
                var4,
                (arg0): void => {
                    arg0.executeSql(field_4416);
                },
                (arg0): void => {
                    throw new Error('1438 ' + arg0.message);
                },
                (): void => {
                    var6 = true;
                    if (this.method_392 !== undefined) {
                        this.method_392();
                    }
                }
            );
        } else {
            var6 = true;
            if (this.method_392 !== undefined) {
                this.method_392();
            }
        }
    }
}

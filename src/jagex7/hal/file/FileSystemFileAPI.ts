import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
// 783 obf: bootstrap.bud.c
const field_4412 = false;
// 783 obf: bootstrap.bud.a
const field_4413 = {
    // 783 obf: bootstrap.bud.create
    create: true
};
// 783 obf: bootstrap.bud.b
const field_4414 = [undefined];

// 783 obf: bootstrap.bud.d
// 783 obf: bootstrap.bud
export class FileSystemFileAPI {
    // 783 obf: bootstrap.bud._drb
    readonly method_391: () => string;

    // 783 obf: bootstrap.bud._drd
    method_392: (() => unknown) | undefined = undefined;

    // 783 obf: bootstrap.bud._drf
    readonly method_390: () => void;

    // 783 obf: bootstrap.bud._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.bud.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer | ArrayLike<number> | number,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 783 obf: bootstrap.bud.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.bud.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.bud._bki
    method_388: (arg0: () => void, arg1: unknown) => void;

    // 783 obf: bootstrap.bud._drg
    readonly method_389: (arg0: (arg0: unknown) => void, arg1: unknown) => void;

    // 783 obf: bootstrap.bud.<init>
    constructor(arg0?: string, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1410 ');
        }
        let var1: {
            // 783 obf: bootstrap.root
            root: unknown;
        } | null = null;
        let var2: string | null = null;
        let var3: {
            // 783 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2:
                    | ((arg0: { createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void),
                arg3: (arg0?: unknown) => void
            ) => void;

            // 783 obf: bootstrap.removeRecursively
            removeRecursively: (arg0: () => void, arg1: unknown) => void;

            // 783 obf: bootstrap.createReader
            createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
        } | null = null;
        const var4 = false;
        let var5 = false;
        let var6: unknown;
        let var7 = 'Wait...';
        const method_7390 = (arg0: unknown, arg1?: (arg0?: unknown) => void): void => {
            if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.method_17(navigator, 'persistentStorage')!.queryUsageAndQuota(
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else {
                BrowserRuntime.method_17(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            }
        };
        const method_7391 = (): void => {
            method_7394(
                var2!.split('/'),
                var1!.root as {
                    // 783 obf: bootstrap.getDirectory
                    getDirectory: (
                        arg0: undefined,
                        arg1: { create: boolean },
                        arg2: (arg0: {
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: (arg0: unknown) => unknown,
                                arg3: (arg0?: unknown) => unknown
                            ) => void;
                            removeRecursively: (arg0: () => unknown, arg1: unknown) => void;
                            createReader: () => { readEntries: unknown };
                            getDirectory: unknown;
                        }) => void
                    ) => void;
                }
            );
        };
        const method_7392 = (arg0: {
            // 783 obf: bootstrap.root
            root: unknown;
        }): void => {
            var1 = arg0;
            method_7391();
        };
        const method_7393 = (arg0: {
            // 783 obf: bootstrap._lco
            field_558: unknown;
        }): void => {
            throw new Error('1409 ' + arg0.field_558);
        };
        const method_7394 = (
            arg0: unknown[],
            arg1: {
                // 783 obf: bootstrap.getDirectory
                getDirectory: (
                    arg0: undefined,
                    arg1: { create: boolean },
                    arg2: (arg0: {
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: (arg0: unknown) => unknown,
                            arg3: (arg0?: unknown) => unknown
                        ) => void;
                        removeRecursively: (arg0: () => unknown, arg1: unknown) => void;
                        createReader: () => { readEntries: unknown };
                        getDirectory: unknown;
                    }) => void
                ) => void;
            }
        ): void => {
            const var1 = arg0.shift();
            (
                arg1.getDirectory as ((
                    arg0: typeof var1,
                    arg1: typeof field_4413,
                    arg2: (arg0: {
                        getFile: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2:
                                | ((arg0: {
                                      createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void;
                                  }) => void)
                                | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                                | ((arg0: {
                                      remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void;
                                  }) => void),
                            arg3: (arg0?: unknown) => void
                        ) => void;
                        removeRecursively: (arg0: () => void, arg1: unknown) => void;
                        createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
                        getDirectory: (arg0: undefined, arg1: { create: boolean }, arg2: (arg0: unknown) => void) => void;
                    }) => void
                ) => void) &
                    typeof arg1.getDirectory
            )(var1, field_4413, (arg0_2): void => {
                if (arg0.length > 0) {
                    (method_7394 as ((arg0_3: typeof arg0, arg1: typeof arg0_2) => void) & typeof method_7394)(arg0, arg0_2);
                } else {
                    var3 = arg0_2;
                    var5 = true;
                    if (this.method_392 !== undefined) {
                        this.method_392();
                    }
                }
            });
        };

        var2 = arg0;
        var6 = arg1;
        const method_7395 = (arg0: unknown, arg1: unknown): void => {
            if ((arg1 as number) >= (var6 as number)) {
                (
                    BrowserRuntime.method_17(window, 'requestFileSystem') as ((
                        arg0: number,
                        arg1: number,
                        arg2: typeof method_7392,
                        arg3: typeof method_7393
                    ) => void) &
                        ReturnType<
                            NonNullable<{
                                <
                                    K extends keyof {
                                        // 783 mapped synthetic member
                                        persistentStorage: {
                                            queryUsageAndQuota(
                                                ready: (used: number, quota: number) => void,
                                                fail?: (error: DOMException) => void
                                            ): void;
                                            requestQuota(
                                                bytes: number,
                                                ready: (granted: number) => void,
                                                fail: (error: DOMException) => void
                                            ): void;
                                        };
                                        // 783 mapped synthetic member
                                        storageInfo: {
                                            PERSISTENT: number;
                                            TEMPORARY: number;
                                            queryUsageAndQuota(
                                                storage: number,
                                                ready: (used: number, quota: number) => void,
                                                fail?: (error: DOMException) => void
                                            ): void;
                                            requestQuota(
                                                storage: number,
                                                bytes: number,
                                                ready: (granted: number) => void,
                                                fail: (error: DOMException) => void
                                            ): void;
                                        };

                                        // 783 obf: bootstrap.requestFileSystem
                                        requestFileSystem: (
                                            storage: number,
                                            bytes: number,
                                            ready: (arg0: FileSystem) => void,
                                            fail: (error: DOMException) => void
                                        ) => void;
                                    }
                                >(
                                    target: object,
                                    key: K
                                ):
                                    | {
                                          // 783 mapped synthetic member
                                          persistentStorage: {
                                              queryUsageAndQuota(
                                                  ready: (used: number, quota: number) => void,
                                                  fail?: (error: DOMException) => void
                                              ): void;
                                              requestQuota(
                                                  bytes: number,
                                                  ready: (granted: number) => void,
                                                  fail: (error: DOMException) => void
                                              ): void;
                                          };
                                          // 783 mapped synthetic member
                                          storageInfo: {
                                              PERSISTENT: number;
                                              TEMPORARY: number;
                                              queryUsageAndQuota(
                                                  storage: number,
                                                  ready: (used: number, quota: number) => void,
                                                  fail?: (error: DOMException) => void
                                              ): void;
                                              requestQuota(
                                                  storage: number,
                                                  bytes: number,
                                                  ready: (granted: number) => void,
                                                  fail: (error: DOMException) => void
                                              ): void;
                                          };

                                          // 783 obf: bootstrap.requestFileSystem
                                          requestFileSystem: (
                                              storage: number,
                                              bytes: number,
                                              ready: (arg0: FileSystem) => void,
                                              fail: (error: DOMException) => void
                                          ) => void;
                                      }[K]
                                    | undefined;
                                <T extends object, K extends keyof T>(target: T, key: K): T[K];
                            }>
                        >
                )((window as typeof window & { PERSISTENT: number }).PERSISTENT, arg1 as number, method_7392, method_7393);
            } else {
                const method_7396 = (arg0: unknown): void => {
                    (
                        BrowserRuntime.method_17(window, 'requestFileSystem') as ((
                            arg0: number,
                            arg1: number,
                            arg2: typeof method_7392,
                            arg3: typeof method_7393
                        ) => void) &
                            ReturnType<
                                NonNullable<{
                                    <
                                        K extends keyof {
                                            // 783 mapped synthetic member
                                            persistentStorage: {
                                                queryUsageAndQuota(
                                                    ready: (used: number, quota: number) => void,
                                                    fail?: (error: DOMException) => void
                                                ): void;
                                                requestQuota(
                                                    bytes: number,
                                                    ready: (granted: number) => void,
                                                    fail: (error: DOMException) => void
                                                ): void;
                                            };
                                            // 783 mapped synthetic member
                                            storageInfo: {
                                                PERSISTENT: number;
                                                TEMPORARY: number;
                                                queryUsageAndQuota(
                                                    storage: number,
                                                    ready: (used: number, quota: number) => void,
                                                    fail?: (error: DOMException) => void
                                                ): void;
                                                requestQuota(
                                                    storage: number,
                                                    bytes: number,
                                                    ready: (granted: number) => void,
                                                    fail: (error: DOMException) => void
                                                ): void;
                                            };

                                            // 783 obf: bootstrap.requestFileSystem
                                            requestFileSystem: (
                                                storage: number,
                                                bytes: number,
                                                ready: (arg0: FileSystem) => void,
                                                fail: (error: DOMException) => void
                                            ) => void;
                                        }
                                    >(
                                        target: object,
                                        key: K
                                    ):
                                        | {
                                              // 783 mapped synthetic member
                                              persistentStorage: {
                                                  queryUsageAndQuota(
                                                      ready: (used: number, quota: number) => void,
                                                      fail?: (error: DOMException) => void
                                                  ): void;
                                                  requestQuota(
                                                      bytes: number,
                                                      ready: (granted: number) => void,
                                                      fail: (error: DOMException) => void
                                                  ): void;
                                              };
                                              // 783 mapped synthetic member
                                              storageInfo: {
                                                  PERSISTENT: number;
                                                  TEMPORARY: number;
                                                  queryUsageAndQuota(
                                                      storage: number,
                                                      ready: (used: number, quota: number) => void,
                                                      fail?: (error: DOMException) => void
                                                  ): void;
                                                  requestQuota(
                                                      storage: number,
                                                      bytes: number,
                                                      ready: (granted: number) => void,
                                                      fail: (error: DOMException) => void
                                                  ): void;
                                              };

                                              // 783 obf: bootstrap.requestFileSystem
                                              requestFileSystem: (
                                                  storage: number,
                                                  bytes: number,
                                                  ready: (arg0: FileSystem) => void,
                                                  fail: (error: DOMException) => void
                                              ) => void;
                                          }[K]
                                        | undefined;
                                    <T extends object, K extends keyof T>(target: T, key: K): T[K];
                                }>
                            >
                    )((window as typeof window & { PERSISTENT: number }).PERSISTENT, arg0 as number, method_7392, method_7393);
                };

                const method_7397 = (arg0?: unknown): void => {};
                if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                    BrowserRuntime.method_17(navigator, 'persistentStorage')!.requestQuota(var6 as number, method_7396, method_7397);
                } else {
                    BrowserRuntime.method_17(window, 'storageInfo')!.requestQuota(
                        BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                        var6 as number,
                        method_7396,
                        method_7397
                    );
                }
            }
        };
        const method_7398 = (arg0?: unknown): void => {};
        method_7390(method_7395, method_7398);
        this.method_391 = () => {
            return var7;
        };
        this.method_390 = () => {
            method_7390((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var7 = 'Disk:' + var1 + 'M';
            });
        };
        this.ready = () => {
            return var5;
        };
        this.writeFile = (
            arg0: unknown,
            arg1: ArrayBuffer | ArrayLike<number> | number,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => {
            if (!var5) {
                throw new Error('1411 ');
            }
            let var1 = 'Write error';
            const method_7399 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7400 = (arg0_2: {
                // 783 obf: bootstrap.onwriteend
                onwriteend: unknown;

                // 783 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 783 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 783 obf: bootstrap.length
                length: number;

                // 783 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                arg0_2.onwriteend = (arg0_2?: unknown): void => {
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                };
                var1 = 'Write error';
                arg0_2.onerror = method_7399;
                (field_4414[0] as Uint8Array<ArrayBuffer> | undefined) = new (
                    Uint8Array as (new (arg0: typeof arg1) => Uint8Array<ArrayBuffer>) & typeof Uint8Array
                )(arg1);
                const var1_2 = new (Blob as (new (arg0: typeof field_4414) => Blob) & typeof Blob)(field_4414);
                if (arg2) {
                    arg0_2.seek(arg0_2.length);
                }
                arg0_2.write(var1_2, 'application/octet-stream');
            };

            const method_7401 = (arg0: {
                // 783 obf: bootstrap.onwriteend
                onwriteend: (arg0?: unknown) => void;

                // 783 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 783 obf: bootstrap.truncate
                truncate: (arg0: number) => void;

                // 783 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 783 obf: bootstrap.length
                length: number;

                // 783 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                if (arg2) {
                    method_7400(arg0);
                } else {
                    arg0.onwriteend = (arg0_2?: unknown): void => {
                        method_7400(arg0);
                    };
                    var1 = 'Truncate error';
                    arg0.onerror = method_7399;
                    arg0.truncate(0);
                }
            };
            var1 = 'File not found';
            (
                var3!.getFile as (
                    arg0_2: typeof arg0,
                    arg1: typeof field_4413,
                    arg2: (arg0: {
                        createWriter: (
                            arg0: (arg0: {
                                onwriteend: (arg0?: unknown) => void;
                                onerror: (arg0?: unknown) => void;
                                truncate: (arg0: number) => void;
                                seek: (arg0: number) => void;
                                length: number;
                                write: (arg0: Blob, arg1: string) => void;
                            }) => void,
                            arg1: (arg0?: unknown) => void
                        ) => void;
                    }) => void,
                    arg3: typeof method_7399
                ) => void
            )(
                arg0,
                field_4413,
                (arg0): void => {
                    var1 = 'File writer creation error';
                    arg0.createWriter(method_7401, method_7399);
                },
                method_7399
            );
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1412 ');
            }
            let var1: string;
            const method_7402 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7403 = (arg0_2: unknown): void => {
                const var1 = new FileReader();
                (var1.onloadend as
                    | typeof var1.onloadend
                    | ((arg0: {
                          // 783 obf: bootstrap.target
                          target: { result: unknown };
                      }) => void)) = (arg0_2: {
                    // 783 obf: bootstrap.target
                    target: { result: unknown };
                }): void => {
                    if (arg1 !== undefined) {
                        arg1(arg0, arg0_2.target.result);
                    }
                };
                var1.readAsArrayBuffer(arg0_2 as Blob);
            };
            var1 = 'File not found';
            var3!.getFile(
                arg0,
                {},
                (arg0: { file: (arg0: (arg0: unknown) => void, arg1: (arg0?: unknown) => void) => void }): void => {
                    var1 = 'Read failed';
                    arg0.file(method_7403, method_7402);
                },
                method_7402
            );
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1413 ');
            }
            let var1: string;
            const method_7404 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7405 = (arg0_2?: unknown): void => {
                if (arg1 !== undefined) {
                    arg1(arg0);
                }
            };
            var1 = 'Error deleting file';
            var3!.getFile(
                arg0,
                {},
                (arg0: { remove: (arg0: (arg0?: unknown) => void, arg1: (arg0?: unknown) => void) => void }): void => {
                    var1 = 'Delete failed';
                    arg0.remove(method_7405, method_7404);
                },
                method_7404
            );
        };
        this.method_388 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1414 ');
            }
            var5 = false;
            var3!.removeRecursively((): void => {
                var3 = null;
                method_7391();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        };
        this.method_389 = (arg0: (arg0: unknown) => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1415 ');
            }
            const var1 = var3!.createReader();
            const var2: Record<number, { name: number }> = {};
            let var3_2 = 0;
            let var4 = false;
            const method_7406 = (
                arg0_2: {
                    name: number;
                    getMetadata: (
                        arg0: (arg0: {
                            // 783 obf: bootstrap._ihg
                            field_632: unknown;
                            // 783 obf: bootstrap.size
                            size: number;
                        }) => undefined,
                        arg1: () => undefined
                    ) => void;
                }[]
            ) => {
                if (arg0_2.length === 0) {
                    var4 = true;
                    if (var3_2 === 0) {
                        arg0(var2);
                    }
                    return;
                }
                for (let var1_2 = 0; var1_2 < arg0_2.length; var1_2++) {
                    const var2_2 = { name: arg0_2[var1_2].name };
                    var2[arg0_2[var1_2].name] = var2_2;
                    {
                        const var3 = var2_2 as typeof var2_2 & {
                            // 783 obf: bootstrap._ihg
                            field_632: Date;
                            // 783 obf: bootstrap.size
                            size: number;
                        };

                        arg0_2[var1_2].getMetadata(
                            (arg0_2) => {
                                var3.field_632 = arg0_2.field_632 as Date;
                                var3.size = arg0_2.size;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            },
                            () => {
                                var3.field_632 = new Date();
                                var3.size = 0;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            }
                        );
                    }
                    var3_2++;
                }
                var1.readEntries(method_7406 as (arg0: unknown[]) => undefined, arg1);
            };
            var1.readEntries(method_7406 as (arg0: unknown[]) => undefined, arg1);
        };
    }
}
// 783 obf: bootstrap.bud.requestFileSystem
(
    window as typeof window & {
        requestFileSystem:
            ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    }
).requestFileSystem = BrowserRuntime.method_17(window, 'requestFileSystem');

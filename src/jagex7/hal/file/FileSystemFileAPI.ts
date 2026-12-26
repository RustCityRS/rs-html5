import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
// 780 obf: bootstrap.ye.c
const field_4491 = false;
// 780 obf: bootstrap.ye.a
const field_4492 = {
    // 780 obf: bootstrap.ye.create
    create: true
};
// 780 obf: bootstrap.ye.b
const field_4493 = [undefined];

// 780 obf: bootstrap.ye.d
// 780 obf: bootstrap.ye
export class FileSystemFileAPI {
    // 780 obf: bootstrap.ye._drw
    readonly method_436: () => string;

    // 780 obf: bootstrap.ye._dry
    method_437: (() => void) | undefined = undefined;

    // 780 obf: bootstrap.ye._dsa
    readonly method_438: () => void;

    // 780 obf: bootstrap.ye._ji
    readonly ready: () => boolean;

    // 780 obf: bootstrap.ye.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer | ArrayLike<number> | number,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 780 obf: bootstrap.ye.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 780 obf: bootstrap.ye.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 780 obf: bootstrap.ye._bkr
    method_179: (arg0: () => void, arg1: unknown) => void;

    // 780 obf: bootstrap.ye._dsb
    readonly method_439: (arg0: (arg0: unknown) => void, arg1: unknown) => void;

    // 780 obf: bootstrap.ye.<init>
    constructor(arg0?: string, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1133 ');
        }
        let var1: {
            // 780 obf: bootstrap.root
            root: unknown;
        } | null = null;
        let var2: string | null = null;
        let var3: {
            // 780 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2:
                    | ((arg0: { createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void),
                arg3: (arg0?: unknown) => void
            ) => void;

            // 780 obf: bootstrap.removeRecursively
            removeRecursively: (arg0: () => void, arg1: unknown) => void;

            // 780 obf: bootstrap.createReader
            createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
        } | null = null;
        const var4 = false;
        let var5 = false;
        let var6: unknown;
        let var7 = 'Wait...';
        const method_7361 = (arg0: unknown, arg1?: (arg0?: unknown) => void): void => {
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
        const method_7362 = (): void => {
            method_7365(
                var2!.split('/'),
                var1!.root as {
                    // 780 obf: bootstrap.getDirectory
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
        const method_7363 = (arg0: {
            // 780 obf: bootstrap.root
            root: unknown;
        }): void => {
            var1 = arg0;
            method_7362();
        };
        const method_7364 = (arg0: {
            // 780 obf: bootstrap._lcy
            field_558: string;
        }): void => {
            throw new Error('1132 ' + arg0.field_558);
        };
        const method_7365 = (
            arg0: unknown[],
            arg1: {
                // 780 obf: bootstrap.getDirectory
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
                    arg1: typeof field_4492,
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
            )(var1, field_4492, (arg0_2): void => {
                if (arg0.length > 0) {
                    (method_7365 as ((arg0_3: typeof arg0, arg1: typeof arg0_2) => void) & typeof method_7365)(arg0, arg0_2);
                } else {
                    var3 = arg0_2;
                    var5 = true;
                    if (this.method_437 !== undefined) {
                        this.method_437();
                    }
                }
            });
        };

        var2 = arg0;
        var6 = arg1;
        const method_7366 = (arg0: unknown, arg1: number): void => {
            if (arg1 >= (var6 as number)) {
                (
                    BrowserRuntime.method_17(window, 'requestFileSystem') as ((
                        arg0: number,
                        arg1: number,
                        arg2: typeof method_7363,
                        arg3: typeof method_7364
                    ) => void) &
                        ReturnType<
                            NonNullable<{
                                <
                                    K extends keyof {
                                        // 780 mapped synthetic member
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
                                        // 780 mapped synthetic member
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

                                        // 780 obf: bootstrap.requestFileSystem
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
                                          // 780 mapped synthetic member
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
                                          // 780 mapped synthetic member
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

                                          // 780 obf: bootstrap.requestFileSystem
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
                )((window as typeof window & { PERSISTENT: number }).PERSISTENT, arg1, method_7363, method_7364);
            } else {
                const method_7367 = (arg0: number): void => {
                    (
                        BrowserRuntime.method_17(window, 'requestFileSystem') as ((
                            arg0: number,
                            arg1: number,
                            arg2: typeof method_7363,
                            arg3: typeof method_7364
                        ) => void) &
                            ReturnType<
                                NonNullable<{
                                    <
                                        K extends keyof {
                                            // 780 mapped synthetic member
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
                                            // 780 mapped synthetic member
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

                                            // 780 obf: bootstrap.requestFileSystem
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
                                              // 780 mapped synthetic member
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
                                              // 780 mapped synthetic member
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

                                              // 780 obf: bootstrap.requestFileSystem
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
                    )((window as typeof window & { PERSISTENT: number }).PERSISTENT, arg0, method_7363, method_7364);
                };

                const method_7368 = (arg0?: unknown): void => {};
                if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                    BrowserRuntime.method_17(navigator, 'persistentStorage')!.requestQuota(var6 as number, method_7367, method_7368);
                } else {
                    BrowserRuntime.method_17(window, 'storageInfo')!.requestQuota(
                        BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                        var6 as number,
                        method_7367,
                        method_7368
                    );
                }
            }
        };
        const method_7369 = (arg0?: unknown): void => {};
        method_7361(method_7366, method_7369);
        this.method_436 = () => {
            return var7;
        };
        this.method_438 = () => {
            method_7361((arg0: number, arg1?: unknown): void => {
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
                throw new Error('1134 ');
            }
            let var1 = 'Write error';
            const method_7370 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7371 = (arg0_2: {
                // 780 obf: bootstrap.onwriteend
                onwriteend: unknown;

                // 780 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 780 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 780 obf: bootstrap.length
                length: number;

                // 780 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                arg0_2.onwriteend = (arg0_2?: unknown): void => {
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                };
                var1 = 'Write error';
                arg0_2.onerror = method_7370;
                (field_4493[0] as Uint8Array<ArrayBuffer> | undefined) = new (
                    Uint8Array as (new (arg0: typeof arg1) => Uint8Array<ArrayBuffer>) & typeof Uint8Array
                )(arg1);
                const var1_2 = new (Blob as (new (arg0: typeof field_4493) => Blob) & typeof Blob)(field_4493);
                if (arg2) {
                    arg0_2.seek(arg0_2.length);
                }
                arg0_2.write(var1_2, 'application/octet-stream');
            };

            const method_7372 = (arg0: {
                // 780 obf: bootstrap.onwriteend
                onwriteend: (arg0?: unknown) => void;

                // 780 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 780 obf: bootstrap.truncate
                truncate: (arg0: number) => void;

                // 780 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 780 obf: bootstrap.length
                length: number;

                // 780 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                if (arg2) {
                    method_7371(arg0);
                } else {
                    arg0.onwriteend = (arg0_2?: unknown): void => {
                        method_7371(arg0);
                    };
                    var1 = 'Truncate error';
                    arg0.onerror = method_7370;
                    arg0.truncate(0);
                }
            };
            var1 = 'File not found';
            (
                var3!.getFile as (
                    arg0_2: typeof arg0,
                    arg1: typeof field_4492,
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
                    arg3: typeof method_7370
                ) => void
            )(
                arg0,
                field_4492,
                (arg0): void => {
                    var1 = 'File writer creation error';
                    arg0.createWriter(method_7372, method_7370);
                },
                method_7370
            );
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1135 ');
            }
            let var1: string;
            const method_7373 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7374 = (arg0_2: unknown): void => {
                const var1 = new FileReader();
                (var1.onloadend as
                    | typeof var1.onloadend
                    | ((arg0: {
                          // 780 obf: bootstrap.target
                          target: { result: unknown };
                      }) => void)) = (arg0_2: {
                    // 780 obf: bootstrap.target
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
                    arg0.file(method_7374, method_7373);
                },
                method_7373
            );
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1136 ');
            }
            let var1: string;
            const method_7375 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7376 = (arg0_2?: unknown): void => {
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
                    arg0.remove(method_7376, method_7375);
                },
                method_7375
            );
        };
        this.method_179 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1137 ');
            }
            var5 = false;
            var3!.removeRecursively((): void => {
                var3 = null;
                method_7362();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        };
        this.method_439 = (arg0: (arg0: unknown) => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1138 ');
            }
            const var1 = var3!.createReader();
            const var2: Record<number, { name: number }> = {};
            let var3_2 = 0;
            let var4 = false;
            const method_7377 = (
                arg0_2: {
                    name: number;
                    getMetadata: (
                        arg0: (arg0: {
                            // 780 obf: bootstrap._iic
                            field_737: unknown;
                            // 780 obf: bootstrap.size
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
                            // 780 obf: bootstrap._iic
                            field_737: Date;
                            // 780 obf: bootstrap.size
                            size: number;
                        };

                        arg0_2[var1_2].getMetadata(
                            (arg0_2) => {
                                var3.field_737 = arg0_2.field_737 as Date;
                                var3.size = arg0_2.size;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            },
                            () => {
                                var3.field_737 = new Date();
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
                var1.readEntries(method_7377 as (arg0: unknown[]) => undefined, arg1);
            };
            var1.readEntries(method_7377 as (arg0: unknown[]) => undefined, arg1);
        };
    }
}
// 780 obf: bootstrap.ye.requestFileSystem
(
    window as typeof window & {
        requestFileSystem:
            ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    }
).requestFileSystem = BrowserRuntime.method_17(window, 'requestFileSystem');

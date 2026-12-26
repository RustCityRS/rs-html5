import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
// 789 obf: bootstrap.btj.c
const field_4976 = false;
// 789 obf: bootstrap.btj.a
const field_4977 = {
    // 789 obf: bootstrap.btj.create
    create: true
};
// 789 obf: bootstrap.btj.b
const field_4978 = [undefined];

// 789 obf: bootstrap.btj.d
// 789 obf: bootstrap.btj
export class FileSystemFileAPI {
    // 789 obf: bootstrap.btj._dsm
    readonly method_1126: () => string;

    // 789 obf: bootstrap.btj._dso
    method_1127: (() => unknown) | undefined = undefined;

    // 789 obf: bootstrap.btj._dsq
    readonly method_1125: () => void;

    // 789 obf: bootstrap.btj._jv
    ready: () => boolean;

    // 789 obf: bootstrap.btj.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer | ArrayLike<number> | number,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 789 obf: bootstrap.btj.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 789 obf: bootstrap.btj.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 789 obf: bootstrap.btj._bkh
    method_444: (arg0: () => void, arg1: unknown) => void;

    // 789 obf: bootstrap.btj._dsr
    readonly method_1124: (arg0: (arg0: unknown) => void, arg1: unknown) => void;

    // 789 obf: bootstrap.btj.<init>
    constructor(arg0?: string, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('948 ');
        }
        let var1: {
            // 789 obf: bootstrap.root
            root: unknown;
        } | null = null;
        let var2: string | null = null;
        let var3: {
            // 789 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2:
                    | ((arg0: { createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void),
                arg3: (arg0?: unknown) => void
            ) => void;

            // 789 obf: bootstrap.removeRecursively
            removeRecursively: (arg0: () => void, arg1: unknown) => void;

            // 789 obf: bootstrap.createReader
            createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
        } | null = null;
        const var4 = false;
        let var5 = false;
        let var6: unknown;
        let var7 = 'Wait...';
        const method_7529 = (arg0: unknown, arg1?: (arg0?: unknown) => void): void => {
            if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.method_37(navigator, 'persistentStorage')!.queryUsageAndQuota(
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else {
                BrowserRuntime.method_37(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT,
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            }
        };
        const method_7530 = (): void => {
            method_7533(
                var2!.split('/'),
                var1!.root as {
                    // 789 obf: bootstrap.getDirectory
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
        const method_7531 = (arg0: {
            // 789 obf: bootstrap.root
            root: unknown;
        }): void => {
            var1 = arg0;
            method_7530();
        };
        const method_7532 = (arg0: {
            // 789 obf: bootstrap._lhd
            code: unknown;
        }): void => {
            throw new Error('947 ' + arg0.code);
        };
        const method_7533 = (
            arg0: unknown[],
            arg1: {
                // 789 obf: bootstrap.getDirectory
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
                    arg1: typeof field_4977,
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
            )(var1, field_4977, (arg0_2): void => {
                if (arg0.length > 0) {
                    (method_7533 as ((arg0_3: typeof arg0, arg1: typeof arg0_2) => void) & typeof method_7533)(arg0, arg0_2);
                } else {
                    var3 = arg0_2;
                    var5 = true;
                    if (this.method_1127 !== undefined) {
                        this.method_1127();
                    }
                }
            });
        };

        var2 = arg0;
        var6 = arg1;
        const method_7534 = (arg0: unknown, arg1: unknown): void => {
            if ((arg1 as number) >= (var6 as number)) {
                BrowserRuntime.method_37(window, 'requestFileSystem')!(
                    (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                    arg1 as number,
                    method_7531,
                    method_7532
                );
            } else {
                const method_7535 = (arg0: unknown): void => {
                    BrowserRuntime.method_37(window, 'requestFileSystem')!(
                        (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                        arg0 as number,
                        method_7531,
                        method_7532
                    );
                };

                const method_7536 = (arg0?: unknown): void => {};
                if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
                    BrowserRuntime.method_37(navigator, 'persistentStorage')!.requestQuota(var6 as number, method_7535, method_7536);
                } else {
                    BrowserRuntime.method_37(window, 'storageInfo')!.requestQuota(
                        BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT,
                        var6 as number,
                        method_7535,
                        method_7536
                    );
                }
            }
        };
        const method_7537 = (arg0?: unknown): void => {};
        method_7529(method_7534, method_7537);
        this.method_1126 = () => {
            return var7;
        };
        this.method_1125 = () => {
            method_7529((arg0: number, arg1?: unknown): void => {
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
                throw new Error('949 ');
            }
            let var1 = 'Write error';
            const method_7538 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7539 = (arg0_2: {
                // 789 obf: bootstrap.onwriteend
                onwriteend: unknown;

                // 789 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 789 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 789 obf: bootstrap.length
                length: number;

                // 789 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                arg0_2.onwriteend = (arg0_2?: unknown): void => {
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                };
                var1 = 'Write error';
                arg0_2.onerror = method_7538;
                (field_4978[0] as Uint8Array<ArrayBuffer> | undefined) = new (
                    Uint8Array as (new (arg0: typeof arg1) => Uint8Array<ArrayBuffer>) & typeof Uint8Array
                )(arg1);
                const var1_2 = new (Blob as (new (arg0: typeof field_4978) => Blob) & typeof Blob)(field_4978);
                if (arg2) {
                    arg0_2.seek(arg0_2.length);
                }
                arg0_2.write(var1_2, 'application/octet-stream');
            };

            const method_7540 = (arg0: {
                // 789 obf: bootstrap.onwriteend
                onwriteend: (arg0?: unknown) => void;

                // 789 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 789 obf: bootstrap.truncate
                truncate: (arg0: number) => void;

                // 789 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 789 obf: bootstrap.length
                length: number;

                // 789 obf: bootstrap.write
                write: (arg0: Blob, arg1: string) => void;
            }): void => {
                if (arg2) {
                    method_7539(arg0);
                } else {
                    arg0.onwriteend = (arg0_2?: unknown): void => {
                        method_7539(arg0);
                    };
                    var1 = 'Truncate error';
                    arg0.onerror = method_7538;
                    arg0.truncate(0);
                }
            };
            var1 = 'File not found';
            (
                var3!.getFile as (
                    arg0_2: typeof arg0,
                    arg1: typeof field_4977,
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
                    arg3: typeof method_7538
                ) => void
            )(
                arg0,
                field_4977,
                (arg0): void => {
                    var1 = 'File writer creation error';
                    arg0.createWriter(method_7540, method_7538);
                },
                method_7538
            );
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('950 ');
            }
            let var1: string;
            const method_7541 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7542 = (arg0_2: unknown): void => {
                const var1 = new FileReader();
                (var1.onloadend as
                    | typeof var1.onloadend
                    | ((arg0: {
                          // 789 obf: bootstrap.target
                          target: { result: unknown };
                      }) => void)) = (arg0_2: {
                    // 789 obf: bootstrap.target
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
                    arg0.file(method_7542, method_7541);
                },
                method_7541
            );
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('951 ');
            }
            let var1: string;
            const method_7543 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7544 = (arg0_2?: unknown): void => {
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
                    arg0.remove(method_7544, method_7543);
                },
                method_7543
            );
        };
        this.method_444 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('952 ');
            }
            var5 = false;
            var3!.removeRecursively((): void => {
                var3 = null;
                method_7530();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        };
        this.method_1124 = (arg0: (arg0: unknown) => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('953 ');
            }
            const var1 = var3!.createReader();
            const var2: Record<number, { name: number }> = {};
            let var3_2 = 0;
            let var4 = false;
            const method_7545 = (
                arg0_2: {
                    name: number;
                    getMetadata: (
                        arg0: (arg0: {
                            // 789 obf: bootstrap._ijj
                            field_1224: unknown;
                            // 789 obf: bootstrap.size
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
                            // 789 obf: bootstrap._ijj
                            field_1224: Date;
                            // 789 obf: bootstrap.size
                            size: number;
                        };

                        arg0_2[var1_2].getMetadata(
                            (arg0_2) => {
                                var3.field_1224 = arg0_2.field_1224 as Date;
                                var3.size = arg0_2.size;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            },
                            () => {
                                var3.field_1224 = new Date();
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
                var1.readEntries(method_7545 as (arg0: unknown[]) => undefined, arg1);
            };
            var1.readEntries(method_7545 as (arg0: unknown[]) => undefined, arg1);
        };
    }
}
// 789 obf: bootstrap.btj.requestFileSystem
(
    window as typeof window & {
        requestFileSystem:
            ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    }
).requestFileSystem = BrowserRuntime.method_37(window, 'requestFileSystem');

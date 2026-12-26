import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { WebGLSupportQuery } from '../render/WebGLSupportQuery';

// 831 obf: bootstrap.lr.c
const field_5382 = false;
// 831 obf: bootstrap.lr.a
const field_5383 = {
    // 831 obf: bootstrap.lr.create
    create: true
};
// 831 obf: bootstrap.lr.b
const field_5384 = [undefined];

// 831 obf: bootstrap.lr.d
// 831 obf: bootstrap.lr
export class FileSystemFileAPI {
    // 831 obf: bootstrap.lr._duf
    readonly method_1147: () => string;

    // 831 obf: bootstrap.lr._duh
    method_1148: (() => unknown) | undefined = undefined;

    // 831 obf: bootstrap.lr._dui
    readonly method_1146: () => void;

    // 831 obf: bootstrap.lr._kb
    readonly ready: () => boolean;

    // 831 obf: bootstrap.lr.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer | ArrayLike<number> | number,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 831 obf: bootstrap.lr.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 831 obf: bootstrap.lr.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 831 obf: bootstrap.lr._bfn
    method_154: (arg0: () => void, arg1: unknown) => void;

    // 831 obf: bootstrap.lr._duj
    readonly method_1145: (arg0: (arg0: unknown) => void, arg1: unknown) => void;

    // 831 obf: bootstrap.lr.<init>
    constructor(arg0?: string, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('519 ');
        }
        let var1: {
            // 831 obf: bootstrap.root
            root: unknown;
        } | null = null;
        let var2: string | null = null;
        let var3: {
            // 831 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2:
                    | ((arg0: { createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void),
                arg3: (arg0?: unknown) => void
            ) => void;

            // 831 obf: bootstrap.removeRecursively
            removeRecursively: (arg0: () => void, arg1: unknown) => void;

            // 831 obf: bootstrap.createReader
            createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
        } | null = null;
        const var4 = false;
        let var5 = false;
        let var6: unknown;
        let var7 = 'Wait...';
        const method_7779 = (arg0: unknown, arg1?: (arg0?: unknown) => void): void => {
            if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.method_37(navigator, 'persistentStorage')!.queryUsageAndQuota(
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else if (BrowserRuntime.method_37(window, 'storageInfo') !== undefined) {
                BrowserRuntime.method_37(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT,
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else {
                throw new Error('517 ');
            }
        };
        const method_7780 = (): void => {
            method_7783(
                var2!.split('/'),
                var1!.root as {
                    // 831 obf: bootstrap.getDirectory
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
                        }) => void,
                        arg3: (arg0: unknown) => void
                    ) => void;
                }
            );
        };
        const method_7781 = (arg0: {
            // 831 obf: bootstrap.root
            root: unknown;
        }): void => {
            var1 = arg0;
            method_7780();
        };
        const method_7782 = (arg0: {
            // 831 obf: bootstrap._lrx
            code: unknown;
        }): void => {
            throw new Error('518 ' + arg0.code);
        };
        const method_7783 = (
            arg0: unknown[],
            arg1: {
                // 831 obf: bootstrap.getDirectory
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
                    }) => void,
                    arg3: (arg0: unknown) => void
                ) => void;
            }
        ): void => {
            const var1 = arg0.shift();
            (
                arg1.getDirectory as ((
                    arg0: typeof var1,
                    arg1: typeof field_5383,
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
                        getDirectory: (
                            arg0: undefined,
                            arg1: { create: boolean },
                            arg2: (arg0: unknown) => void,
                            arg3: (arg0: unknown) => void
                        ) => void;
                    }) => void,
                    arg3: (arg0: unknown) => void
                ) => void) &
                    typeof arg1.getDirectory
            )(
                var1,
                field_5383,
                (arg0_2): void => {
                    if (arg0.length > 0) {
                        (method_7783 as ((arg0_3: typeof arg0, arg1: typeof arg0_2) => void) & typeof method_7783)(arg0, arg0_2);
                    } else {
                        var3 = arg0_2;
                        var5 = true;
                        if (this.method_1148 !== undefined) {
                            this.method_1148();
                        }
                    }
                },
                (arg0: unknown): void => {
                    console.log('FileSystemFileAPI: Error creating directory.');
                    console.log(arg0);
                }
            );
        };

        var2 = arg0;
        var6 = arg1;
        const method_7784 = (arg0: unknown, arg1: unknown): void => {
            if ((arg1 as number) >= (var6 as number)) {
                BrowserRuntime.method_37(window, 'requestFileSystem')!(
                    (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                    arg1 as number,
                    method_7781,
                    method_7782
                );
            } else {
                const method_7785 = function method_4577(arg0: unknown): void {
                    BrowserRuntime.method_37(window, 'requestFileSystem')!(
                        (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                        arg0 as number,
                        method_7781,
                        method_7782
                    );
                };

                const method_7786 = (arg0?: unknown): void => {};
                if (BrowserRuntime.method_37(navigator, 'persistentStorage') !== undefined) {
                    BrowserRuntime.method_37(navigator, 'persistentStorage')!.requestQuota(var6 as number, method_7785, method_7786);
                } else {
                    BrowserRuntime.method_37(window, 'storageInfo')!.requestQuota(
                        BrowserRuntime.method_37(window, 'storageInfo')!.PERSISTENT,
                        var6 as number,
                        method_7785,
                        method_7786
                    );
                }
            }
        };
        const method_7787 = (arg0?: unknown): void => {};
        method_7779(method_7784, method_7787);
        const method_7788 = (arg0: ArrayBuffer | ArrayLike<number> | number) => {
            if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported()) {
                const var1 = BrowserRuntime.method_37(window, 'Blob');
                (field_5384[0] as Uint8Array<ArrayBuffer> | undefined) = new (
                    Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array
                )(arg0);
                return new (var1 as (new (arg0: typeof field_5384, arg1: { type: string }) => Blob) & typeof var1)(field_5384, {
                    type: 'application/octet-binary'
                });
            } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
                const var2 = BrowserRuntime.method_37(window, 'BlobBuilder');
                const var3 = var2!();
                (var3.append as ((arg0_2: typeof arg0) => void) & typeof var3.append)(arg0);
                return var3.getBlob('application/octet-binary');
            }

            throw new Error('520 ');
        };
        this.method_1147 = () => {
            return var7;
        };
        this.method_1146 = () => {
            method_7779((arg0: number, arg1?: unknown): void => {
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
                throw new Error('521 ');
            }
            let var1 = 'Write error';
            const method_7789 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7790 = (arg0_2: {
                // 831 obf: bootstrap.onwriteend
                onwriteend: unknown;

                // 831 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 831 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 831 obf: bootstrap.length
                length: number;

                // 831 obf: bootstrap.write
                write: (arg0: unknown, arg1: string) => void;
            }): void => {
                arg0_2.onwriteend = (arg0_2?: unknown): void => {
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                };
                var1 = 'Write error';
                arg0_2.onerror = method_7789;
                const var1_2 = method_7788(arg1);
                if (arg2) {
                    arg0_2.seek(arg0_2.length);
                }
                arg0_2.write(var1_2, 'application/octet-stream');
            };

            const method_7791 = (arg0: {
                // 831 obf: bootstrap.onwriteend
                onwriteend: (arg0?: unknown) => void;

                // 831 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 831 obf: bootstrap.truncate
                truncate: (arg0: number) => void;

                // 831 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 831 obf: bootstrap.length
                length: number;

                // 831 obf: bootstrap.write
                write: (arg0: unknown, arg1: string) => void;
            }): void => {
                if (arg2) {
                    method_7790(arg0);
                } else {
                    arg0.onwriteend = (arg0_2?: unknown): void => {
                        method_7790(arg0);
                    };
                    var1 = 'Truncate error';
                    arg0.onerror = method_7789;
                    arg0.truncate(0);
                }
            };
            var1 = 'File not found';
            (
                var3!.getFile as (
                    arg0_2: typeof arg0,
                    arg1: typeof field_5383,
                    arg2: (arg0: {
                        createWriter: (
                            arg0: (arg0: {
                                onwriteend: (arg0?: unknown) => void;
                                onerror: (arg0?: unknown) => void;
                                truncate: (arg0: number) => void;
                                seek: (arg0: number) => void;
                                length: number;
                                write: (arg0: unknown, arg1: string) => void;
                            }) => void,
                            arg1: (arg0?: unknown) => void
                        ) => void;
                    }) => void,
                    arg3: typeof method_7789
                ) => void
            )(
                arg0,
                field_5383,
                (arg0): void => {
                    var1 = 'File writer creation error';
                    arg0.createWriter(method_7791, method_7789);
                },
                method_7789
            );
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('522 ');
            }
            let var1: string;
            const method_7792 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7793 = (arg0_2: unknown): void => {
                const var1 = new FileReader();
                (var1.onloadend as
                    | typeof var1.onloadend
                    | ((arg0: {
                          // 831 obf: bootstrap.target
                          target: { result: unknown };
                      }) => void)) = (arg0_2: {
                    // 831 obf: bootstrap.target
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
                    arg0.file(method_7793, method_7792);
                },
                method_7792
            );
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('523 ');
            }
            let var1: string;
            const method_7794 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7795 = (arg0_2?: unknown): void => {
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
                    arg0.remove(method_7795, method_7794);
                },
                method_7794
            );
        };
        this.method_154 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('524 ');
            }
            var5 = false;
            var3!.removeRecursively((): void => {
                var3 = null;
                method_7780();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        };
        this.method_1145 = (arg0: (arg0: unknown) => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('525 ');
            }
            const var1 = var3!.createReader();
            const var2: Record<number, { name: number }> = {};
            let var3_2 = 0;
            let var4 = false;
            const method_7796 = function onA(
                arg0_2: {
                    name: number;
                    getMetadata: (
                        arg0: (arg0: {
                            // 831 obf: bootstrap._iuj
                            field_1646: unknown;
                            // 831 obf: bootstrap.size
                            size: number;
                        }) => undefined,
                        arg1: () => undefined
                    ) => void;
                }[]
            ) {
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
                            // 831 obf: bootstrap._iuj
                            field_1646: Date;
                            // 831 obf: bootstrap.size
                            size: number;
                        };

                        arg0_2[var1_2].getMetadata(
                            (arg0_2) => {
                                var3.field_1646 = arg0_2.field_1646 as Date;
                                var3.size = arg0_2.size;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            },
                            () => {
                                var3.field_1646 = new Date();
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
                var1.readEntries(method_7796 as (arg0: unknown[]) => undefined, arg1);
            };
            var1.readEntries(method_7796 as (arg0: unknown[]) => undefined, arg1);
        };
    }
}
// 831 obf: bootstrap.lr.requestFileSystem
(
    window as typeof window & {
        requestFileSystem:
            ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    }
).requestFileSystem = BrowserRuntime.method_37(window, 'requestFileSystem');

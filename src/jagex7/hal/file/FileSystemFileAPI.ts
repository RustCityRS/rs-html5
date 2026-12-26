import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { WebGLSupportQuery } from '../render/WebGLSupportQuery';

// 822 obf: bootstrap.caa.c
const field_5320 = false;
// 822 obf: bootstrap.caa.a
const field_5321 = {
    // 822 obf: bootstrap.caa.create
    create: true
};
// 822 obf: bootstrap.caa.b
const field_5322 = [undefined];

// 822 obf: bootstrap.caa.d
// 822 obf: bootstrap.caa
export class FileSystemFileAPI {
    // 822 obf: bootstrap.caa._dud
    readonly method_35: () => string;

    // 822 obf: bootstrap.caa._due
    method_36: (() => unknown) | undefined = undefined;

    // 822 obf: bootstrap.caa._dug
    readonly method_37: () => void;

    // 822 obf: bootstrap.caa._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.caa.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer | ArrayLike<number> | number,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 822 obf: bootstrap.caa.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 822 obf: bootstrap.caa.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 822 obf: bootstrap.caa._bkr
    method_33: (arg0: () => void, arg1: unknown) => void;

    // 822 obf: bootstrap.caa._duh
    readonly method_38: (arg0: (arg0: unknown) => void, arg1: unknown) => void;

    // 822 obf: bootstrap.caa.<init>
    constructor(arg0?: string, arg1?: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1256 ');
        }
        let var1: {
            // 822 obf: bootstrap.root
            root: unknown;
        } | null = null;
        let var2: string | null = null;
        let var3: {
            // 822 obf: bootstrap.getFile
            getFile: (
                arg0: unknown,
                arg1: unknown,
                arg2:
                    | ((arg0: { createWriter: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { file: (arg0: (arg0: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void)
                    | ((arg0: { remove: (arg0: (arg0?: unknown) => unknown, arg1: (arg0?: unknown) => unknown) => void }) => void),
                arg3: (arg0?: unknown) => void
            ) => void;

            // 822 obf: bootstrap.removeRecursively
            removeRecursively: (arg0: () => void, arg1: unknown) => void;

            // 822 obf: bootstrap.createReader
            createReader: () => { readEntries: (arg0: (arg0: unknown[]) => undefined, arg1: unknown) => void };
        } | null = null;
        const var4 = false;
        let var5 = false;
        let var6: unknown;
        let var7 = 'Wait...';
        const method_7820 = (arg0: unknown, arg1?: (arg0?: unknown) => void): void => {
            if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.method_17(navigator, 'persistentStorage')!.queryUsageAndQuota(
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else if (BrowserRuntime.method_17(window, 'storageInfo') !== undefined) {
                BrowserRuntime.method_17(window, 'storageInfo')!.queryUsageAndQuota(
                    BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                    arg0 as (used: number, quota: number) => void,
                    arg1
                );
            } else {
                throw new Error('1254 ');
            }
        };
        const method_7821 = (): void => {
            method_7824(
                var2!.split('/'),
                var1!.root as {
                    // 822 obf: bootstrap.getDirectory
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
        const method_7822 = (arg0: {
            // 822 obf: bootstrap.root
            root: unknown;
        }): void => {
            var1 = arg0;
            method_7821();
        };
        const method_7823 = (arg0: {
            // 822 obf: bootstrap._lln
            code: unknown;
        }): void => {
            throw new Error('1255 ' + arg0.code);
        };
        const method_7824 = (
            arg0: unknown[],
            arg1: {
                // 822 obf: bootstrap.getDirectory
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
                    arg1: typeof field_5321,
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
                field_5321,
                (arg0_2): void => {
                    if (arg0.length > 0) {
                        (method_7824 as ((arg0_3: typeof arg0, arg1: typeof arg0_2) => void) & typeof method_7824)(arg0, arg0_2);
                    } else {
                        var3 = arg0_2;
                        var5 = true;
                        if (this.method_36 !== undefined) {
                            this.method_36();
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
        const method_7825 = (arg0: unknown, arg1: unknown): void => {
            if ((arg1 as number) >= (var6 as number)) {
                BrowserRuntime.method_17(window, 'requestFileSystem')!(
                    (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                    arg1 as number,
                    method_7822,
                    method_7823
                );
            } else {
                const method_7826 = function method_4613(arg0: unknown): void {
                    BrowserRuntime.method_17(window, 'requestFileSystem')!(
                        (window as typeof window & { PERSISTENT: number }).PERSISTENT,
                        arg0 as number,
                        method_7822,
                        method_7823
                    );
                };

                const method_7827 = (arg0?: unknown): void => {};
                if (BrowserRuntime.method_17(navigator, 'persistentStorage') !== undefined) {
                    BrowserRuntime.method_17(navigator, 'persistentStorage')!.requestQuota(var6 as number, method_7826, method_7827);
                } else {
                    BrowserRuntime.method_17(window, 'storageInfo')!.requestQuota(
                        BrowserRuntime.method_17(window, 'storageInfo')!.PERSISTENT,
                        var6 as number,
                        method_7826,
                        method_7827
                    );
                }
            }
        };
        const method_7828 = (arg0?: unknown): void => {};
        method_7820(method_7825, method_7828);
        const method_7829 = (arg0: ArrayBuffer | ArrayLike<number> | number) => {
            if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobSupported: () => unknown }).isBlobSupported()) {
                const var1 = BrowserRuntime.method_17(window, 'Blob');
                (field_5322[0] as Uint8Array<ArrayBuffer> | undefined) = new (
                    Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array
                )(arg0);
                return new (var1 as (new (arg0: typeof field_5322, arg1: { type: string }) => Blob) & typeof var1)(field_5322, {
                    type: 'application/octet-binary'
                });
            } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isBlobBuilderSupported: () => unknown }).isBlobBuilderSupported()) {
                const var2 = BrowserRuntime.method_17(window, 'BlobBuilder');
                const var3 = var2!();
                (var3.append as ((arg0_2: typeof arg0) => void) & typeof var3.append)(arg0);
                return var3.getBlob('application/octet-binary');
            }

            throw new Error('1257 ');
        };
        this.method_35 = () => {
            return var7;
        };
        this.method_37 = () => {
            method_7820((arg0: number, arg1?: unknown): void => {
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
                throw new Error('1258 ');
            }
            let var1 = 'Write error';
            const method_7830 = (arg0_2?: unknown): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };

            const method_7831 = (arg0_2: {
                // 822 obf: bootstrap.onwriteend
                onwriteend: unknown;

                // 822 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 822 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 822 obf: bootstrap.length
                length: number;

                // 822 obf: bootstrap.write
                write: (arg0: unknown, arg1: string) => void;
            }): void => {
                arg0_2.onwriteend = (arg0_2?: unknown): void => {
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                };
                var1 = 'Write error';
                arg0_2.onerror = method_7830;
                const var1_2 = method_7829(arg1);
                if (arg2) {
                    arg0_2.seek(arg0_2.length);
                }
                arg0_2.write(var1_2, 'application/octet-stream');
            };

            const method_7832 = (arg0: {
                // 822 obf: bootstrap.onwriteend
                onwriteend: (arg0?: unknown) => void;

                // 822 obf: bootstrap.onerror
                onerror: (arg0?: unknown) => void;

                // 822 obf: bootstrap.truncate
                truncate: (arg0: number) => void;

                // 822 obf: bootstrap.seek
                seek: (arg0: number) => void;
                // 822 obf: bootstrap.length
                length: number;

                // 822 obf: bootstrap.write
                write: (arg0: unknown, arg1: string) => void;
            }): void => {
                if (arg2) {
                    method_7831(arg0);
                } else {
                    arg0.onwriteend = (arg0_2?: unknown): void => {
                        method_7831(arg0);
                    };
                    var1 = 'Truncate error';
                    arg0.onerror = method_7830;
                    arg0.truncate(0);
                }
            };
            var1 = 'File not found';
            (
                var3!.getFile as (
                    arg0_2: typeof arg0,
                    arg1: typeof field_5321,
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
                    arg3: typeof method_7830
                ) => void
            )(
                arg0,
                field_5321,
                (arg0): void => {
                    var1 = 'File writer creation error';
                    arg0.createWriter(method_7832, method_7830);
                },
                method_7830
            );
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1259 ');
            }
            let var1: string;
            const method_7833 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7834 = (arg0_2: unknown): void => {
                const var1 = new FileReader();
                (var1.onloadend as
                    | typeof var1.onloadend
                    | ((arg0: {
                          // 822 obf: bootstrap.target
                          target: { result: unknown };
                      }) => void)) = (arg0_2: {
                    // 822 obf: bootstrap.target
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
                    arg0.file(method_7834, method_7833);
                },
                method_7833
            );
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var5) {
                throw new Error('1260 ');
            }
            let var1: string;
            const method_7835 = (arg0_2?: unknown): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            const method_7836 = (arg0_2?: unknown): void => {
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
                    arg0.remove(method_7836, method_7835);
                },
                method_7835
            );
        };
        this.method_33 = (arg0: () => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1261 ');
            }
            var5 = false;
            var3!.removeRecursively((): void => {
                var3 = null;
                method_7821();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        };
        this.method_38 = (arg0: (arg0: unknown) => void, arg1: unknown) => {
            if (!var5) {
                throw new Error('1262 ');
            }
            const var1 = var3!.createReader();
            const var2: Record<number, { name: number }> = {};
            let var3_2 = 0;
            let var4 = false;
            const method_7837 = function onA(
                arg0_2: {
                    name: number;
                    getMetadata: (
                        arg0: (arg0: {
                            // 822 obf: bootstrap._iot
                            field_1423: unknown;
                            // 822 obf: bootstrap.size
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
                            // 822 obf: bootstrap._iot
                            field_1423: Date;
                            // 822 obf: bootstrap.size
                            size: number;
                        };

                        arg0_2[var1_2].getMetadata(
                            (arg0_2) => {
                                var3.field_1423 = arg0_2.field_1423 as Date;
                                var3.size = arg0_2.size;
                                var3_2--;
                                if (var4 && var3_2 === 0) {
                                    arg0(var2);
                                    return;
                                }
                            },
                            () => {
                                var3.field_1423 = new Date();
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
                var1.readEntries(method_7837 as (arg0: unknown[]) => undefined, arg1);
            };
            var1.readEntries(method_7837 as (arg0: unknown[]) => undefined, arg1);
        };
    }
}
// 822 obf: bootstrap.caa.requestFileSystem
(
    window as typeof window & {
        requestFileSystem:
            ((storage: number, bytes: number, ready: (arg0: FileSystem) => void, fail: (error: DOMException) => void) => void) | undefined;
    }
).requestFileSystem = BrowserRuntime.method_17(window, 'requestFileSystem');

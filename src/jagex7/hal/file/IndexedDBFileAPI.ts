import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
// 783 obf: bootstrap.zw.b
const field_4300 = false;

// 783 obf: bootstrap.zw.a
// 783 obf: bootstrap.zw
export class IndexedDBFileAPI {
    // 783 obf: bootstrap.zw._drb
    readonly method_391: () => string;

    // 783 obf: bootstrap.zw._drd
    method_392: (() => unknown) | undefined = undefined;

    // 783 obf: bootstrap.zw._drf
    readonly method_390: () => void;

    // 783 obf: bootstrap.zw._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.zw.writeFile
    readonly writeFile: (
        arg0: unknown,
        arg1: ArrayBuffer,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => void;

    // 783 obf: bootstrap.zw.readFile
    readonly readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.zw.deleteFile
    readonly deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => void;

    // 783 obf: bootstrap.zw._bki
    method_388: (arg0: () => void, arg1: unknown) => void;

    // 783 obf: bootstrap.zw._drg
    readonly method_389: (arg0: unknown, arg1: () => void) => void;

    // 783 obf: bootstrap.zw.<init>
    constructor(arg0?: unknown, arg1?: string) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('991 ');
        }
        let var1: string | null;
        let var2: typeof var9.result | null = null;
        const var3 = 13;
        let var4 = false;
        let var5 = 'DB';
        const method_7350 = (arg0: (arg0: number, arg1?: unknown) => void, arg1?: unknown): void => {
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

        const var8: unknown = arg0;
        var1 = arg1;
        const var9 = indexedDB.open(var8 as string, var3);
        var9.onsuccess = (arg0?: unknown): void => {
            var2 = var9.result;
            var4 = true;
            if (this.method_392 !== undefined) {
                this.method_392();
            }
        };
        var9.onerror = (arg0?: unknown): void => {};
        (var9.onupgradeneeded as
            | typeof var9.onupgradeneeded
            | ((arg0: {
                  // 783 obf: bootstrap.currentTarget
                  currentTarget: { result: unknown };
              }) => void)) = (arg0: {
            // 783 obf: bootstrap.currentTarget
            currentTarget: { result: unknown };
        }): void => {
            (var2 as
                | IDBDatabase
                | {
                      // 783 obf: bootstrap.createObjectStore
                      createObjectStore: (arg0: unknown) => void;

                      // 783 obf: bootstrap.transaction
                      transaction: (arg0: unknown, arg1: string) => { oncomplete: () => void; onerror: () => void };
                  }
                | null) = arg0.currentTarget.result as {
                // 783 obf: bootstrap.createObjectStore
                createObjectStore: (arg0: unknown) => void;

                // 783 obf: bootstrap.transaction
                transaction: (arg0: unknown, arg1: string) => { oncomplete: () => void; onerror: () => void };
            } | null;
            var2!.createObjectStore(var1);
            (
                var2!.transaction as typeof IDBDatabase.prototype.transaction &
                    (((arg0: unknown, arg1: string) => { oncomplete: () => void; onerror: () => void }) & {
                        oncomplete: (arg0?: unknown) => void;
                    })
            ).oncomplete = (arg0?: unknown): void => {
                var4 = true;
                if (this.method_392 !== undefined) {
                    this.method_392();
                }
            };

            (
                var2!.transaction as typeof IDBDatabase.prototype.transaction &
                    (((arg0: unknown, arg1: string) => { oncomplete: () => void; onerror: () => void }) & {
                        onerror: (arg0?: unknown) => void;
                    })
            ).onerror = (arg0?: unknown): void => {};
        };
        const method_7351 = (arg0: string) => (var2!.transaction as (arg0: typeof var1, arg1: string) => IDBTransaction)(var1, arg0);
        const method_7352 = (arg0: {
            // 783 obf: bootstrap.objectStore
            objectStore: (arg0: unknown) => {
                get: (arg0: unknown) => {
                    onsuccess: (arg0: {
                        // 783 obf: bootstrap.target
                        target: { result: ArrayBuffer };
                    }) => void;
                    onerror: (arg0?: unknown) => unknown;
                };
                put: (arg0: ArrayBuffer, arg1: unknown) => unknown;
                delete: (arg0: unknown) => unknown;
                clear: () => unknown;
            };
        }) => arg0.objectStore(var1);
        this.method_391 = () => {
            return var5;
        };
        this.method_390 = () => {
            method_7350((arg0: number, arg1?: unknown): void => {
                const var1 = Math.floor(arg0 / 1048576);
                var5 = 'Disk:' + var1 + 'M';
            });
        };
        this.ready = () => {
            return var4;
        };
        this.writeFile = (
            arg0: unknown,
            arg1: ArrayBuffer,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => {
            if (!var4) {
                throw new Error('992 ');
            }
            const var1 = method_7351('readwrite');
            const var2 = (
                method_7352 as ((arg0: typeof var1) => {
                    get: (arg0: unknown) => {
                        onsuccess: (arg0: {
                            // 783 obf: bootstrap.target
                            target: { result: ArrayBuffer };
                        }) => void;
                        onerror: (arg0?: unknown) => unknown;
                    };
                    put: (arg0: ArrayBuffer, arg1: unknown) => unknown;
                    delete: (arg0: unknown) => unknown;
                    clear: () => unknown;
                }) &
                    typeof method_7352
            )(var1);
            const method_7353 = (): void => {
                if (arg3 !== undefined) {
                    arg3(arg0);
                }
            };

            const method_7354 = (): void => {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                }
            };
            if (arg2) {
                const var5 = var2.get(arg0);
                var5.onsuccess = (arg0_2): void => {
                    let var1_2: ArrayBuffer;
                    const var2_2 = arg0_2.target.result;
                    if (var2_2 === undefined) {
                        var1_2 = arg1;
                    } else {
                        const var3_2 = new Uint8Array(var2_2.byteLength + arg1.byteLength);
                        var3_2.set(new Uint8Array(var2_2));
                        var3_2.set(new Uint8Array(arg1), var2_2.byteLength);
                        var1_2 = var3_2.buffer;
                    }
                    const var4 = var2.put(var1_2, arg0);
                    var1.oncomplete = method_7353;
                    var1.onerror = method_7354;
                };

                var5.onerror = (arg0_2?: unknown): void => {
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                };
            } else {
                const var6 = var2.put(arg1, arg0);
                var1.oncomplete = method_7353;
                var1.onerror = method_7354;
            }
        };
        this.readFile = (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var4) {
                throw new Error('993 ');
            }
            const var1 = method_7351('readonly');
            const var2 = (
                method_7352 as ((arg0: typeof var1) => {
                    get: (arg0: unknown) => {
                        onsuccess: (arg0: {
                            // 783 obf: bootstrap.target
                            target: { result: ArrayBuffer };
                        }) => void;
                        onerror: (arg0?: unknown) => unknown;
                    };
                    put: (arg0: ArrayBuffer, arg1: unknown) => unknown;
                    delete: (arg0: unknown) => unknown;
                    clear: () => unknown;
                }) &
                    typeof method_7352
            )(var1);
            const var3 = var2.get(arg0);
            const method_7355 = (): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };

            var1.oncomplete = (): void => {
                const var1 = (var3 as typeof var3 & { result: unknown }).result;
                if (var1 === undefined) {
                    method_7355();
                } else if (arg1 !== undefined) {
                    arg1(arg0, var1);
                }
            };
            var1.onerror = method_7355;
        };
        this.deleteFile = (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => {
            if (!var4) {
                throw new Error('994 ');
            }
            const var1 = method_7351('readwrite');
            const var2 = (
                method_7352 as ((arg0: typeof var1) => {
                    get: (arg0: unknown) => {
                        onsuccess: (arg0: {
                            // 783 obf: bootstrap.target
                            target: { result: ArrayBuffer };
                        }) => void;
                        onerror: (arg0?: unknown) => unknown;
                    };
                    put: (arg0: ArrayBuffer, arg1: unknown) => unknown;
                    delete: (arg0: unknown) => unknown;
                    clear: () => unknown;
                }) &
                    typeof method_7352
            )(var1);
            const var3 = var2['delete'](arg0);
            var1.oncomplete = (): void => {
                if (arg1 !== undefined) {
                    arg1(arg0);
                }
            };

            var1.onerror = (): void => {
                if (arg2 !== undefined) {
                    (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                }
            };
        };
        this.method_388 = (arg0: () => void, arg1: unknown) => {
            if (!var4) {
                throw new Error('995 ');
            }
            var4 = false;
            const var1 = method_7351('readwrite');
            const var2 = (
                method_7352 as ((arg0: typeof var1) => {
                    get: (arg0: unknown) => {
                        onsuccess: (arg0: {
                            // 783 obf: bootstrap.target
                            target: { result: ArrayBuffer };
                        }) => void;
                        onerror: (arg0?: unknown) => unknown;
                    };
                    put: (arg0: ArrayBuffer, arg1: unknown) => unknown;
                    delete: (arg0: unknown) => unknown;
                    clear: () => unknown;
                }) &
                    typeof method_7352
            )(var1);
            const var3 = var2.clear();
            var1.oncomplete = (): void => {
                var4 = true;
                if (this.method_392 !== undefined) {
                    this.method_392();
                }
                if (arg0 !== undefined) {
                    arg0();
                }
            };
            var1.onerror = arg1 as () => void;
        };
        this.method_389 = (arg0: unknown, arg1: () => void) => {
            if (!var4) {
                throw new Error('996 ');
            }
            console.log("IndexedDBFileAPI: We don't support listFiles yet!");
            arg1();
        };
    }
}

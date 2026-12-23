// 858 bootstrap.go (module 328)
import type { FileSuccess, FileFailure, ListSuccess, ReadSuccess } from './CacheStorage';
import { BrowserRuntime, type QuotaCallback, type QuotaErrorCallback } from '../../core/platform/BrowserRuntime';

export class IndexedDBFileAPI {
    member3560: (() => void) | undefined;

    private readonly storeName: string;
    private readonly databaseName: string;

    private database: IDBDatabase | null = null;

    private readonly version: number = 13;

    private loaded = false;
    private status = 'DB';

    constructor(databaseName: string, storeName: string) {
        this.databaseName = databaseName;
        this.storeName = storeName;
        const h = BrowserRuntime.getPrefixedProperty(window, 'indexedDB').open(this.databaseName, this.version);
        h.onsuccess = (s) => {
            this.database = h.result;
            this.loaded = true;
            if (this.member3560 !== undefined) {
                this.member3560();
            }
        };
        h.onerror = (s) => {};
        h.onupgradeneeded = (s) => {
            this.database = h.result;
            this.database.createObjectStore(this.storeName);
            // The open request signals readiness after the upgrade has committed.
        };
    }

    member3238() {
        return this.status;
    }

    member3558() {
        this.queryUsage((t: number, s) => {
            const u = Math.floor(t / (1024 * 1024));
            this.status = 'Disk:' + u + 'M';
        });
    }

    ready() {
        return this.loaded;
    }

    writeFile(s: string, z: ArrayBuffer, v: boolean, C?: FileSuccess, A?: FileFailure) {
        if (!this.loaded) {
            throw new Error('954 ');
        }
        const x = this.transaction('readwrite');
        const D = this.getStore(x);
        function oncomplete() {
            if (C !== undefined) {
                C(s);
            }
        }
        function onerror() {
            if (A !== undefined) {
                A(s, '');
            }
        }
        if (v) {
            const t = D.get(s);
            t.onsuccess = (I) => {
                let F: ArrayBuffer;
                const G: ArrayBuffer | undefined = t.result;
                if (G === undefined) {
                    F = z;
                } else {
                    const H = new Uint8Array(G.byteLength + z.byteLength);
                    H.set(new Uint8Array(G));
                    H.set(new Uint8Array(z), G.byteLength);
                    F = H.buffer;
                }
                D.put(F, s);
                x.oncomplete = oncomplete;
                x.onerror = onerror;
            };
            t.onerror = (E) => {
                if (A !== undefined) {
                    A(s, '');
                }
            };
        } else {
            D.put(z, s);
            x.oncomplete = oncomplete;
            x.onerror = onerror;
        }
    }

    readFile(s: string, z?: ReadSuccess, v?: FileFailure) {
        if (!this.loaded) {
            throw new Error('955 ');
        }
        const y = this.transaction('readonly');
        const x = this.getStore(y);
        const u = x.get(s);
        function onerror() {
            if (v !== undefined) {
                v(s, '');
            }
        }
        y.oncomplete = () => {
            const A: ArrayBuffer | undefined = u.result;
            if (A === undefined) {
                onerror();
            } else if (z !== undefined) {
                z(s, A);
            }
        };
        y.onerror = onerror;
    }

    deleteFile(s: string, y?: FileSuccess, u?: FileFailure) {
        if (!this.loaded) {
            throw new Error('956 ');
        }
        const x = this.transaction('readwrite');
        const v = this.getStore(x);
        v.delete(s);
        x.oncomplete = () => {
            if (y !== undefined) {
                y(s);
            }
        };
        x.onerror = () => {
            if (u !== undefined) {
                u(s, '');
            }
        };
    }

    reset(x?: () => void, t?: () => void) {
        if (!this.loaded) {
            throw new Error('957 ');
        }
        this.loaded = false;
        const v = this.transaction('readwrite');
        const u = this.getStore(v);
        u.clear();
        v.oncomplete = () => {
            this.loaded = true;
            if (this.member3560 !== undefined) {
                this.member3560();
            }
            if (x !== undefined) {
                x();
            }
        };
        v.onerror = t;
    }

    listFiles(t: ListSuccess, s?: FileFailure) {
        if (!this.loaded) {
            throw new Error('958 ');
        }
        console.log("IndexedDBFileAPI: We don't support listFiles yet!");
        s('', '');
    }

    private queryUsage(t: QuotaCallback, s?: QuotaErrorCallback) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage').queryUsageAndQuota(t, s);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').TEMPORARY,
                t,
                s
            );
        }
    }

    private transaction(s: IDBTransactionMode) {
        return this.database.transaction(this.storeName, s);
    }

    private getStore(s: IDBTransaction) {
        return s.objectStore(this.storeName);
    }
}

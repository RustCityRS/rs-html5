// 858 bootstrap.bcw (module 321)
import type { FileSuccess, FileFailure, ListSuccess, ReadSuccess } from './CacheStorage';
import type { WebSqlDatabase, SqlError } from './LegacyStorage';
import { BrowserRuntime, type QuotaCallback, type QuotaErrorCallback } from '../../core/platform/BrowserRuntime';
import { Base64 } from '../../core/utils/Base64';

const a = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
const e = 'SELECT data FROM cache WHERE filename=?;';
const g = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
const i = 'DELETE FROM cache WHERE filename=?;';
const h = 'DELETE FROM cache;';
const c = 'SELECT * FROM cache;';

export class WebSQLFileAPI {
    member3560: (() => void) | undefined;

    private readonly databaseName: string;
    private readonly database: WebSqlDatabase | null;
    private readonly version: string = '1.0';
    private readonly description: string = 'RuneScape Cache';

    private loaded = false;
    private status = 'WebSQL';

    constructor(databaseName: string, quota: number) {
        this.databaseName = databaseName;
        const openDatabase = BrowserRuntime.getPrefixedProperty(window, 'openDatabase');
        this.database = openDatabase.call(window, this.databaseName, '', this.description, 4 * 1024 * 1024);
        if (this.database.version !== this.version) {
            this.database.changeVersion(
                this.database.version,
                this.version,
                (x) => {
                    x.executeSql(a);
                },
                (x) => {
                    throw new Error('1416 ' + x.member3463);
                },
                () => {
                    this.loaded = true;
                    if (this.member3560 !== undefined) {
                        this.member3560();
                    }
                }
            );
        } else {
            this.loaded = true;
            if (this.member3560 !== undefined) {
                this.member3560();
            }
        }
    }

    ready() {
        return this.loaded;
    }

    member3238() {
        return this.status;
    }

    member3558() {
        this.queryUsage((y: number, x) => {
            const z = Math.floor(y / (1024 * 1024));
            this.status = 'Disk:' + z + 'M';
        });
    }

    writeFile(z: string, D: ArrayBuffer, x: boolean, E?: FileSuccess, C?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1417 ');
        }
        function y() {
            if (E !== undefined) {
                E(z);
            }
        }
        function B(F: SqlError) {
            if (C !== undefined) {
                C(z, '');
            }
        }
        const A = (G: ArrayBuffer) => {
            const F = Base64.member3780(G);
            this.database.transaction((H) => {
                H.executeSql(g, [z, F, Date.now()], y, (I, J) => {
                    B(J);
                });
            });
        };
        if (x) {
            this.readFile(
                z,
                (F, I) => {
                    let G: ArrayBuffer;
                    if (I === undefined || I === null || I.byteLength === 0) {
                        G = D;
                    } else {
                        const H = new Uint8Array(I.byteLength + D.byteLength);
                        H.set(new Uint8Array(I));
                        H.set(new Uint8Array(D), I.byteLength);
                        G = H.buffer;
                    }
                    A(G);
                },
                (F, G) => {
                    A(D);
                }
            );
        } else {
            A(D);
        }
    }

    readFile(x: string, B?: ReadSuccess, A?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1418 ');
        }

        function y(C: SqlError) {
            if (A !== undefined) {
                A(x, '');
            }
        }
        this.database.readTransaction((C) => {
            C.executeSql(
                e,
                [x],
                (E, D) => {
                    if (D.rows.length < 1) {
                        if (A !== undefined) {
                            A(x, '');
                        }
                        return;
                    }
                    if (B !== undefined) {
                        const F = Base64.member3779(D.rows.item(0).data);
                        B(x, F);
                    }
                },
                (D, E) => {
                    y(E);
                }
            );
        });
    }

    deleteFile(x: string, z?: FileSuccess, y?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1419 ');
        }
        this.database.transaction((A) => {
            A.executeSql(
                i,
                [x],
                () => {
                    if (z !== undefined) {
                        z(x);
                    }
                },
                (B, C) => {
                    if (y !== undefined) {
                        y(x, '');
                    }
                }
            );
        });
    }

    reset(y?: () => void, x?: () => void) {
        if (!this.loaded) {
            throw new Error('1420 ');
        }
        this.loaded = false;
        this.database.transaction((z) => {
            z.executeSql(
                h,
                [],
                () => {
                    this.loaded = true;
                    if (this.member3560 !== undefined) {
                        this.member3560();
                    }
                    if (y !== undefined) {
                        y();
                    }
                },
                x
            );
        });
    }

    listFiles(z: ListSuccess, y?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1421 ');
        }
        const x: Record<string, { name: string; member3781: number; size: number }> = {};
        this.database.readTransaction((A) => {
            A.executeSql(
                c,
                [],
                (E, C) => {
                    if (C.rows.length === 0) {
                        z(x);
                        return;
                    }
                    for (let B = 0; B < C.rows.length; B++) {
                        const D = C.rows.item(B).filename;
                        x[D] = {
                            name: D,
                            member3781: C.rows.item(B).updateTime,
                            size: C.rows.item(B).data.length * 2
                        };
                    }
                    z(x);
                },
                (B, C) => {
                    if (y !== undefined) {
                        y('', C.message);
                    }
                }
            );
        });
    }

    private queryUsage(y: QuotaCallback, x?: QuotaErrorCallback) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage').queryUsageAndQuota(y, x);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').TEMPORARY,
                y,
                x
            );
        }
    }
}

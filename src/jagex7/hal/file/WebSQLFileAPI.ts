// 858 bootstrap.bcw (module 321)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { Base64 } from '../../core/utils/Base64';
const b = false;
const a = 'CREATE TABLE IF NOT EXISTS cache ( filename text PRIMARY KEY, data text, updateTime integer );';
const e = 'SELECT data FROM cache WHERE filename=?;';
const g = 'INSERT OR REPLACE INTO cache (filename, data, updateTime) VALUES (?, ?, ?);';
const i = 'DELETE FROM cache WHERE filename=?;';
const h = 'DELETE FROM cache;';
const c = 'SELECT * FROM cache;';
export function WebSQLFileAPI(t, j) {
    const o = {} as {
        ready: () => boolean;
        member3238: () => string;
        member3560: any;
        member3558: () => void;
        writeFile: (z?: any, D?: any, x?: any, E?: any, C?: any) => void;
        readFile: (x?: any, B?: any, A?: any) => void;
        deleteFile: (x?: any, z?: any, y?: any) => void;
        reset: (y?: any, x?: any) => void;
        listFiles: (z?: any, y?: any) => void;
    };
    let s;
    let k;
    let u = null;
    const n = '1.0';
    const r = 'RuneScape Cache';
    let v = false;
    o.ready = function () {
        return v;
    };
    let m = 'WebSQL';
    o.member3238 = function () {
        return m;
    };
    o.member3560 = undefined;
    const q = function (y, x?: any) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage').queryUsageAndQuota(y, x);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').TEMPORARY,
                y,
                x
            );
        }
    };
    o.member3558 = function () {
        q(function (y, x) {
            const z = Math.floor(y / (1024 * 1024));
            m = 'Disk:' + z + 'M';
        });
    };
    if (t === undefined || j === undefined) {
        throw new Error('1415 ');
    }
    s = t;
    k = j;
    const openDatabase = BrowserRuntime.getPrefixedProperty(window, 'openDatabase');
    u = openDatabase.call(window, s, '', r, 4 * 1024 * 1024);
    if (u.version !== n) {
        u.changeVersion(
            u.version,
            n,
            function (x) {
                x.executeSql(a);
            },
            function (x) {
                throw new Error('1416 ' + x.member3463);
            },
            function () {
                v = true;
                if (o.member3560 !== undefined) {
                    o.member3560();
                }
            }
        );
    } else {
        v = true;
        if (o.member3560 !== undefined) {
            o.member3560();
        }
    }
    o.writeFile = function (z, D, x, E, C) {
        if (!v) {
            throw new Error('1417 ');
        }
        const y = function () {
            if (E !== undefined) {
                E(z);
            }
        };
        const B = function (F) {
            if (C !== undefined) {
                C(z, '');
            }
        };
        const A = function (G) {
            const F = Base64.member3780(G);
            u.transaction(function (H) {
                H.executeSql(g, [z, F, Date.now()], y, function (I, J) {
                    B(J);
                });
            });
        };
        if (x) {
            o.readFile(
                z,
                function (F, I) {
                    let G;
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
                function (F, G) {
                    A(D);
                }
            );
        } else {
            A(D);
        }
    };
    o.readFile = function (x, B, A) {
        if (!v) {
            throw new Error('1418 ');
        }
        let z;
        const y = function (C) {
            if (A !== undefined) {
                A(x, '');
            }
        };
        u.readTransaction(function (C) {
            C.executeSql(
                e,
                [x],
                function (E, D) {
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
                function (D, E) {
                    z = 'Error reading from database';
                    y(E);
                }
            );
        });
    };
    o.deleteFile = function (x, z, y) {
        if (!v) {
            throw new Error('1419 ');
        }
        u.transaction(function (A) {
            A.executeSql(
                i,
                [x],
                function () {
                    if (z !== undefined) {
                        z(x);
                    }
                },
                function (B, C) {
                    if (y !== undefined) {
                        y(x, '');
                    }
                }
            );
        });
    };
    o.reset = function (y, x) {
        if (!v) {
            throw new Error('1420 ');
        }
        v = false;
        u.transaction(function (z) {
            z.executeSql(
                h,
                [],
                function () {
                    v = true;
                    if (o.member3560 !== undefined) {
                        o.member3560();
                    }
                    if (y !== undefined) {
                        y();
                    }
                },
                x
            );
        });
    };
    o.listFiles = function (z, y) {
        if (!v) {
            throw new Error('1421 ');
        }
        const x = {} as Record<string, any>;
        u.readTransaction(function (A) {
            A.executeSql(
                c,
                [],
                function (E, C) {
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
                function (B, C) {
                    if (y !== undefined) {
                        y('', C.message);
                    }
                }
            );
        });
    };
    return o;
}

// 858 bootstrap.go (module 328)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
const b = false;
export function IndexedDBFileAPI(m, n) {
    const i = {} as {
        member3238: () => string;
        member3560: any;
        member3558: () => void;
        ready: () => boolean;
        writeFile: (s?: any, z?: any, v?: any, C?: any, A?: any) => void;
        readFile: (s?: any, z?: any, v?: any) => void;
        deleteFile: (s?: any, y?: any, u?: any) => void;
        reset: (x?: any, t?: any) => void;
        listFiles: (t?: any, s?: any) => void;
    };
    let c;
    let k;
    let o = null;
    const e = 13;
    let r = false;
    let d = 'DB';
    i.member3238 = function () {
        return d;
    };
    i.member3560 = undefined;
    const j = function (t, s?: any) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'temporaryStorage').queryUsageAndQuota(t, s);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').TEMPORARY,
                t,
                s
            );
        }
    };
    i.member3558 = function () {
        j(function (t, s) {
            const u = Math.floor(t / (1024 * 1024));
            d = 'Disk:' + u + 'M';
        });
    };
    if (m === undefined || n === undefined) {
        throw new Error('953 ');
    }
    k = m;
    c = n;
    const h = BrowserRuntime.getPrefixedProperty(window, 'indexedDB').open(k, e);
    h.onsuccess = function (s) {
        o = h.result;
        r = true;
        if (i.member3560 !== undefined) {
            i.member3560();
        }
    };
    h.onerror = function (s) {};
    h.onupgradeneeded = function (s) {
        o = s.currentTarget.result;
        o.createObjectStore(c);
        o.transaction.oncomplete = function (t) {
            r = true;
            if (i.member3560 !== undefined) {
                i.member3560();
            }
        };
        o.transaction.onerror = function (t) {};
    };
    i.ready = function () {
        return r;
    };
    const g = function (s) {
        return o.transaction(c, s);
    };
    const q = function (s) {
        return s.objectStore(c);
    };
    i.writeFile = function (s, z, v, C, A) {
        if (!r) {
            throw new Error('954 ');
        }
        const x = g('readwrite');
        const D = q(x);
        const oncomplete = function () {
            if (C !== undefined) {
                C(s);
            }
        };
        const onerror = function () {
            if (A !== undefined) {
                A(s, '');
            }
        };
        if (v) {
            const t = D.get(s);
            t.onsuccess = function (I) {
                let F;
                const G = I.target.result;
                if (G === undefined) {
                    F = z;
                } else {
                    const H = new Uint8Array(G.byteLength + z.byteLength);
                    H.set(new Uint8Array(G));
                    H.set(new Uint8Array(z), G.byteLength);
                    F = H.buffer;
                }
                const E = D.put(F, s);
                x.oncomplete = oncomplete;
                x.onerror = onerror;
            };
            t.onerror = function (E) {
                if (A !== undefined) {
                    A(s, '');
                }
            };
        } else {
            const y = D.put(z, s);
            x.oncomplete = oncomplete;
            x.onerror = onerror;
        }
    };
    i.readFile = function (s, z, v) {
        if (!r) {
            throw new Error('955 ');
        }
        const y = g('readonly');
        const x = q(y);
        const u = x.get(s);
        const onerror = function () {
            if (v !== undefined) {
                v(s, '');
            }
        };
        y.oncomplete = function () {
            const A = u.result;
            if (A === undefined) {
                onerror();
            } else if (z !== undefined) {
                z(s, A);
            }
        };
        y.onerror = onerror;
    };
    i.deleteFile = function (s, y, u) {
        if (!r) {
            throw new Error('956 ');
        }
        const x = g('readwrite');
        const v = q(x);
        const t = v['delete'](s);
        x.oncomplete = function () {
            if (y !== undefined) {
                y(s);
            }
        };
        x.onerror = function () {
            if (u !== undefined) {
                u(s, '');
            }
        };
    };
    i.reset = function (x, t) {
        if (!r) {
            throw new Error('957 ');
        }
        r = false;
        const v = g('readwrite');
        const u = q(v);
        const s = u.clear();
        v.oncomplete = function () {
            r = true;
            if (i.member3560 !== undefined) {
                i.member3560();
            }
            if (x !== undefined) {
                x();
            }
        };
        v.onerror = t;
    };
    i.listFiles = function (t, s) {
        if (!r) {
            throw new Error('958 ');
        }
        console.log("IndexedDBFileAPI: We don't support listFiles yet!");
        s();
    };
    return i;
}

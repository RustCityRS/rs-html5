// 858 bootstrap.bni (module 330)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { WebGLSupportQuery } from '../render/WebGLSupportQuery';
const c = false;
const a = {
    create: true
};
const b = [undefined];
export function FileSystemFileAPI(s, h) {
    const u = {} as {
        member3238: () => string;
        member3560: any;
        member3558: () => void;
        ready: () => boolean;
        writeFile: (B?: any, F?: any, C?: any, H?: any, G?: any) => void;
        readFile: (A?: any, F?: any, D?: any) => void;
        deleteFile: (A?: any, F?: any, E?: any) => void;
        reset: (B?: any, A?: any) => void;
        listFiles: (G?: any, F?: any) => void;
    };
    let v = null;
    let o = null;
    let e = null;
    const y = false;
    let k = false;
    let x;
    let q = 'Wait...';
    u.member3238 = function () {
        return q;
    };
    u.member3560 = undefined;
    const g = function (B, A?: any) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').queryUsageAndQuota(B, A);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
                B,
                A
            );
        } else {
            throw new Error('1382 ');
        }
    };
    u.member3558 = function () {
        g(function (B, A) {
            const C = Math.floor(B / (1024 * 1024));
            q = 'Disk:' + C + 'M';
        });
    };
    const j = function () {
        n(o.split('/'), v.root);
    };
    const i = function (A) {
        v = A;
        j();
    };
    const r = function (A) {
        throw new Error('1383 ' + A.code);
    };
    var n = function (C, B) {
        const A = C.shift();
        B.getDirectory(
            A,
            a,
            function (D) {
                if (C.length > 0) {
                    n(C, D);
                } else {
                    e = D;
                    k = true;
                    if (u.member3560 !== undefined) {
                        u.member3560();
                    }
                }
            },
            function (D) {
                console.log('FileSystemFileAPI: Error creating directory.');
                console.log(D);
            }
        );
    };
    if (s === undefined || h === undefined) {
        throw new Error('1384 ');
    }
    o = s;
    x = h;
    const t = function (D, B) {
        if (B >= x) {
            BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem')(window.PERSISTENT, B, i, r);
        } else {
            const A = function (E) {
                BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem')(window.PERSISTENT, E, i, r);
            };
            const C = function (E) {};
            if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').requestQuota(x, A, C);
            } else {
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').requestQuota(
                    BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
                    x,
                    A,
                    C
                );
            }
        }
    };
    const z = function (A) {};
    g(t, z);
    u.ready = function () {
        return k;
    };
    const m = function (B) {
        if (WebGLSupportQuery.isBlobSupported()) {
            const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'Blob');
            b[0] = new Uint8Array(B);
            return new prefixedProperty(b, {
                type: 'application/octet-binary'
            });
        } else if (WebGLSupportQuery.isBlobBuilderSupported()) {
            const D = BrowserRuntime.getPrefixedProperty(window, 'BlobBuilder');
            const C = D();
            C.append(B);
            return C.getBlob('application/octet-binary');
        }
        throw new Error('1385 ');
    };
    u.writeFile = function (B, F, C, H, G) {
        if (!k) {
            throw new Error('1386 ');
        }
        let A = 'Write error';
        const onerror = function (J) {
            if (G !== undefined) {
                G(B, '');
            }
        };
        const D = function (J) {
            J.onwriteend = function (L) {
                if (H !== undefined) {
                    H(B);
                }
            };
            A = 'Write error';
            J.onerror = onerror;
            const K = m(F);
            if (C) {
                J.seek(J.length);
            }
            J.write(K, 'application/octet-stream');
        };
        const E = function (J) {
            if (C) {
                D(J);
            } else {
                J.onwriteend = function (K) {
                    D(J);
                };
                A = 'Truncate error';
                J.onerror = onerror;
                J.truncate(0);
            }
        };
        A = 'File not found';
        e.getFile(
            B,
            a,
            function (J) {
                A = 'File writer creation error';
                J.createWriter(E, onerror);
            },
            onerror
        );
    };
    u.readFile = function (A, F, D) {
        if (!k) {
            throw new Error('1387 ');
        }
        let C;
        const B = function (G) {
            if (D !== undefined) {
                D(A, '');
            }
        };
        const E = function (H) {
            const fileReader = new FileReader();
            fileReader.onloadend = function (I) {
                if (F !== undefined) {
                    F(A, I.target.result);
                }
            };
            fileReader.readAsArrayBuffer(H);
        };
        C = 'File not found';
        e.getFile(
            A,
            {},
            function (G) {
                C = 'Read failed';
                G.file(E, B);
            },
            B
        );
    };
    u.deleteFile = function (A, F, E) {
        if (!k) {
            throw new Error('1388 ');
        }
        let C;
        const B = function (G) {
            if (E !== undefined) {
                E(A, '');
            }
        };
        const D = function (G) {
            if (F !== undefined) {
                F(A);
            }
        };
        C = 'Error deleting file';
        e.getFile(
            A,
            {},
            function (G) {
                C = 'Delete failed';
                G.remove(D, B);
            },
            B
        );
    };
    u.reset = function (B, A) {
        if (!k) {
            throw new Error('1389 ');
        }
        k = false;
        e.removeRecursively(function () {
            e = null;
            j();
            if (B !== undefined) {
                B();
            }
        }, A);
    };
    u.listFiles = function (G, F) {
        if (!k) {
            throw new Error('1390 ');
        }
        const E = e.createReader();
        const D = {} as Record<string, any>;
        let C = 0;
        let B = false;
        var A = function (I) {
            if (I.length === 0) {
                B = true;
                if (C === 0) {
                    G(D);
                }
                return;
            }
            for (var H = 0; H < I.length; H++) {
                const J: { name: string; member3781?: Date; size?: number } = {
                    name: I[H].name
                };
                D[I[H].name] = J;
                (function (K) {
                    I[H].getMetadata(
                        function (L) {
                            K.member3781 = L.modificationTime;
                            K.size = L.size;
                            C--;
                            if (B && C === 0) {
                                G(D);
                                return;
                            }
                        },
                        function () {
                            K.member3781 = new Date();
                            K.size = 0;
                            C--;
                            if (B && C === 0) {
                                G(D);
                                return;
                            }
                        }
                    );
                })(J);
                C++;
            }
            E.readEntries(A, F);
        };
        E.readEntries(A, F);
    };
    return u;
}
window.requestFileSystem = BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem');

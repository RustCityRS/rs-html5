// 858 bootstrap.bfq (module 285)
import { IndexedList } from '../../datastructure/IndexedList';
const c = false;
const h = false;
const t = false;
const n = {
    id: 0,
    name: '',
    perform: function (v, u) {
        v.readFile(u.filename, u.onSuccess, u.onError);
    }
};
const o = {
    id: 1,
    name: '',
    perform: function (v, u) {
        v.writeFile(u.filename, u.data, u.append, u.onSuccess, u.onError);
        u.data = undefined;
        u.append = undefined;
    }
};
const m = {
    id: 2,
    name: '',
    perform: function (v, u) {
        v.deleteFile(u.filename, u.onSuccess, u.onError);
    }
};
const e = {
    id: 3,
    name: '',
    perform: function (v, u) {
        v.reset(u.onSuccess, u.onError);
    }
};
const j = {
    id: 4,
    name: ''
};
const k = {
    id: 5,
    name: '',
    perform: function (v, u) {
        v.listFiles(u.onSuccess, u.onError);
    }
};
const b = [];
const q = function () {
    const u = b.pop();
    if (u === undefined) {
        return {
            requestType: undefined,
            filename: undefined,
            onSuccess: undefined,
            onError: undefined
        };
    } else {
        return u;
    }
};
const d = function (u) {
    b.push(u);
};
const i = [];
const g = function () {
    const u = i.pop();
    if (u === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return u;
    }
};
const s = function (u) {
    i.push(u);
};
const a = {} as Record<string, any>;
export function DiskCache(K) {
    const D = {} as {
        member3238: () => string;
        member3558: () => void;
        member3559: () => any;
        ready: () => boolean;
        getFileStatus: (M?: any) => any;
        member3562: (O?: any, N?: any) => boolean;
        writeFile: (N?: any, Q?: any, M?: any, R?: any, O?: any) => void;
        readFile: (M?: any, P?: any, N?: any) => void;
        deleteFile: (M?: any, O?: any, N?: any) => void;
        reset: (N?: any, M?: any) => void;
        listFiles: (N?: any, M?: any) => void;
    };
    let I;
    let G;
    const u = [];
    let v = false;
    let J = false;
    let B = 'Wait...';
    D.member3238 = function () {
        return B;
    };
    D.member3558 = function () {
        I.member3558();
        B = (G === undefined ? '' : 'FQ:' + G.getSize()) + ', ' + I.member3238();
    };
    const E = function (M, N, P, O) {
        const Q = q();
        Q.requestType = M;
        Q.filename = N;
        Q.onSuccess = P;
        Q.onError = O;
        u.push(Q);
        return Q;
    };
    const C = function () {
        const O = u.length;
        for (let M = 0; M < O; M++) {
            var N = u.shift();
            z(N);
        }
    };
    const A = function (N) {
        const O = u.length;
        for (let M = 0; M < O; M++) {
            var P = u[M];
            if (P.filename === N || (P.filename === undefined && M === 0)) {
                u.splice(M, 1);
                z(P);
                break;
            } else if (P.filename === undefined) {
                break;
            }
        }
    };
    var z = function (M) {
        if (M.requestType.perform === undefined) {
            throw new Error('1097 ' + M.requestType.id);
        }
        M.requestType.perform(D, M);
        d(M);
    };
    const H = function () {
        G = new IndexedList();
    };
    const F = function (M, O) {
        for (var N = G.getFirst(); N !== undefined; N = G.getNext()) {
            if (N.filename === M) {
                if (O === undefined) {
                    G.remove();
                    s(N);
                } else {
                    N.state = O;
                }
                return;
            }
        }
        if (O !== undefined) {
            var N = g();
            N.filename = M;
            N.state = O;
            G.member2038(N);
        }
    };
    const y = function (M) {
        for (let N = G.getFirst(); N !== undefined; N = G.getNext()) {
            if (N.filename === M) {
                return N.state;
            }
        }
        return undefined;
    };
    D.member3559 = function () {
        return G.getSize();
    };
    if (K === undefined) {
        throw new Error('1098 ');
    }
    I = K;
    I.member3560 = C;
    H();
    D.ready = function () {
        return I.ready() && !v;
    };
    const L = D.ready;
    const x = function (M) {
        F(M, undefined);
        A(M);
    };
    D.getFileStatus = function (M) {
        if (!L()) {
            return j;
        }
        return y(M);
    };
    D.member3562 = function (O, N) {
        if (y(O) === N) {
            return true;
        }
        for (let M = 0; M < u.length; M++) {
            if (u[M].filename === O && u[M].requestType === N) {
                return true;
            }
        }
        return false;
    };
    D.writeFile = function (N, Q, M, R, O) {
        const P = y(N);
        if (!L() || P !== undefined) {
            const S = E(o, N, R, O);
            S.data = Q;
            S.append = M;
            return;
        }
        F(N, o);
        I.writeFile(
            N,
            Q,
            M,
            function (T) {
                x(T);
                if (R !== undefined) {
                    R(T);
                }
            },
            function (T, U) {
                x(T);
                if (O !== undefined) {
                    O(T, '');
                }
            }
        );
    };
    D.readFile = function (M, P, N) {
        const O = y(M);
        if (!L() || O !== undefined) {
            E(n, M, P, N);
            return;
        }
        F(M, n);
        I.readFile(
            M,
            function (Q, R) {
                x(Q);
                if (P !== undefined) {
                    P(Q, R);
                }
            },
            function (Q, R) {
                x(Q);
                if (N !== undefined) {
                    N(Q, '');
                }
            }
        );
    };
    D.deleteFile = function (M, O, N) {
        if (!L() || y(M) !== undefined) {
            E(m, M, O, N);
            return;
        }
        F(M, m);
        I.deleteFile(
            M,
            function (P) {
                x(P);
                if (O !== undefined) {
                    O(P);
                }
            },
            function (P) {
                x(P);
                if (N !== undefined) {
                    N(P, '');
                }
            }
        );
    };
    D.reset = function (N, M) {
        v = true;
        if (!I.ready()) {
            const O = q();
            O.requestType = e;
            O.filename = undefined;
            O.onSuccess = N;
            O.onError = M;
            u.unshift(O);
            return;
        } else if (J || G.getSize() > 0) {
            E(e, undefined, N, M);
            return;
        }
        J = true;
        I.reset(function () {
            H();
            J = false;
            v = false;
            C();
            if (N !== undefined) {
                N();
            }
        }, M);
    };
    D.listFiles = function (N, M) {
        if (!L()) {
            E(k, undefined, N, M);
            return;
        }
        I.listFiles(N, M);
    };
    return D;
}
DiskCache.printStacks = function () {};
DiskCache.member3563 = n;
DiskCache.WRITE = o;
DiskCache.DELETE = m;
DiskCache.RESET = e;
DiskCache.member3564 = k;
DiskCache.BUSY = j;

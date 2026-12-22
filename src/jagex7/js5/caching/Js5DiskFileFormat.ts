// 858 bootstrap.bpk (module 307)
import { Packet } from '../../bytepacking/Packet';
const a = 1;
const h = {
    id: undefined,
    crc: undefined,
    version: undefined,
    bytes: undefined
};
const n = 1;
const j = 0;
const b = 0;
const o = b + 4;
const m = o + 4;
const c = m + 4;
const e = c + 4;
const k = e + 4;
const d = k;
const g = 2;
export function Js5DiskFileFormat(F, E?: any) {
    const x = {} as {
        member3712: (M?: any) => any;
        member3713: (O?: any, P?: any, J?: any, I?: any) => void;
        member3714: (N?: any) => void;
        serialize: () => any;
        getGroupCount: () => number;
        getSize: () => any;
        getFirst: () => any;
        getNext: () => any;
    };
    let y;
    let C;
    let H;
    var v: any;
    let s;
    let z = d;
    const D = function (I, K, J) {
        if (I === d) {
            if (K === c) {
                v = J;
            } else if (K === e) {
                s = J;
            } else {
                throw new Error('1799 ');
            }
        }
        y.setPos(I + K);
        y.p4(J);
    };
    const u = function (I, J) {
        if (I === d && J !== e && J !== c) {
            throw new Error('1800 ');
        }
        y.setPos(I + J);
        return y.g4s();
    };
    const t = function (I, J) {
        if (I === d && J !== e && J !== c) {
            throw new Error('1801 ');
        }
        y.setPos(I + J);
        return y.g4();
    };
    const q = function (K) {
        if (K === d) {
            throw new Error('1802 ');
        }
        const J = t(K, c);
        const I = y.g4();
        if (J === j || I === j) {
            return;
        }
        D(K, c, j);
        y.p4(j);
        D(J, e, I);
        D(I, c, J);
    };
    const B = function (K, J) {
        const I = t(J, e);
        D(K, c, J);
        y.p4(I);
        D(I, c, K);
        D(J, e, K);
    };
    const A = function (I) {
        if (I < 0 || I > 4294967295) {
            throw new Error('1803 ');
        }
        H = I;
        y.setPos(n);
        y.p4(H);
    };
    if (F === undefined) {
        if (E === undefined) {
            throw new Error('1804 ');
        }
        y = new Packet((E + g) * k);
        y.p1(a);
        y.p4(0);
        D(d, c, d);
        D(d, e, d);
        var v: any = d;
    } else if (E === undefined) {
        y = new Packet(undefined, F);
    } else {
        if (E < F.byteLength / k - g) {
            throw new Error('1805 ');
        }
        y = new Packet((E + g) * k);
        y.pArrayBuffer(F, 0, F.byteLength);
    }
    y.setPos(0);
    C = y.g1();
    if (C > a) {
        throw new Error('1806 ' + C);
    }
    if (y.getSize() % k !== 0) {
        throw new Error('1807 ');
    }
    H = y.g4();
    v = t(d, c);
    s = y.g4();
    const G = function (I) {
        q(I);
        B(I, v);
    };
    const r = function (I) {
        h.id = I / k - g;
        h.crc = u(I, b);
        h.version = y.g4s();
        h.bytes = y.g4();
        return h;
    };
    x.member3712 = function (M) {
        const L = (M + g) * k;
        if (L > y.getSize() || L < 0) {
            throw new Error('1808 ' + M);
        }
        const K = t(L, c);
        const J = y.g4();
        if (K === j || J === j) {
            return undefined;
        }
        const I = r(L);
        G(L);
        return I;
    };
    x.member3713 = function (O, P, J, I) {
        const M = (O + g) * k;
        if (M > y.getSize() || M < 0) {
            throw new Error('1809 ' + O);
        }
        D(M, b, P);
        y.p4(J);
        const N = y.g4();
        y.setPos(y.getPos() - 4);
        y.p4(I);
        const L = y.g4();
        const K = y.g4();
        if (L !== j && K !== j) {
            A(H + (I - N));
        } else {
            A(H + I);
        }
        G(M);
    };
    x.member3714 = function (N) {
        const M = (N + g) * k;
        if (M > y.getSize() || M < 0) {
            throw new Error('1810 ' + N);
        }
        const L = t(M, c);
        const K = y.g4();
        if (L === j || K === j) {
            return;
        }
        const I = t(M, m);
        const J = H - I;
        if (J < 0) {
            throw new Error('1811 ' + I + '1811 ' + H + '1811 ' + J + '1811 ' + N);
        }
        A(J);
        q(M);
    };
    x.serialize = function () {
        return y.getData();
    };
    x.getGroupCount = function () {
        return y.getSize() / k - g;
    };
    x.getSize = function () {
        return H;
    };
    x.getFirst = function () {
        if (t(d, e) === d) {
            return undefined;
        } else {
            const I = t(d, e);
            z = t(I, e);
            return r(I);
        }
    };
    x.getNext = function () {
        if (z === d) {
            return undefined;
        } else {
            const I = z;
            z = t(z, e);
            return r(I);
        }
    };
    return x;
}

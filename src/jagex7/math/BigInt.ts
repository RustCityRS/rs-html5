// 858 f.dvh, g.fih, h.guj, bootstrap.oo (module 123)
export class BigInt {
    static powMod(t, bj, bh) {
        const T = expand(t, bh.length);
        powMod_(T, trim(bj, 2), trim(bh, 2), 0);
        return trim(T, 1);
    }
    static str2bigInt(bq, bt, T) {
        let bh, bl, bj, bo, bm, t;
        let br = bq.length;
        if (bt == -1) {
            bo = new Array(0);
            for (;;) {
                bm = new Array(bo.length + 1);
                for (bl = 0; bl < bo.length; bl++) {
                    bm[bl + 1] = bo[bl];
                }
                bm[0] = parseInt(bq, 10);
                bo = bm;
                bh = bq.indexOf(',', 0);
                if (bh < 1) {
                    break;
                }
                bq = bq.substring(bh + 1);
                if (bq.length == 0) {
                    break;
                }
            }
            if (bo.length < T) {
                bm = new Array(T);
                copy_(bm, bo);
                return bm;
            }
            return bo;
        }
        bo = int2bigInt(0, bt * br, 0);
        for (bl = 0; bl < br; bl++) {
            bh = a6.indexOf(bq.substring(bl, bl + 1), 0);
            if (bt <= 36 && bh >= 36) {
                bh -= 26;
            }
            if (bh >= bt || bh < 0) {
                break;
            }
            multInt_(bo, bt);
            addInt_(bo, bh);
        }
        for (br = bo.length; br > 0 && !bo[br - 1]; br--) {}
        br = T > br + 1 ? T : br + 1;
        bm = new Array(br);
        t = br < bo.length ? br : bo.length;
        for (bl = 0; bl < t; bl++) {
            bm[bl] = bo[bl];
        }
        for (; bl < br; bl++) {
            bm[bl] = 0;
        }
        return bm;
    }
    static bigInt2str(bj, bh) {
        let T,
            bl,
            bm = '';
        if (g.length != bj.length) {
            g = dup(bj);
        } else {
            copy_(g, bj);
        }
        if (bh == -1) {
            for (T = bj.length - 1; T > 0; T--) {
                bm += bj[T] + ',';
            }
            bm += bj[0];
        } else {
            while (!isZero(g)) {
                bl = divInt_(g, bh);
                bm = a6.substring(bl, bl + 1) + bm;
            }
        }
        if (bm.length == 0) {
            bm = '0';
        }
        return bm;
    }
}
let bpe = 0;
let mask = 0;
let G = mask + 1;
var a6 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_=!@#$%^&*()[]{}|;:,.<>/?`~ \\\'"+-';
for (bpe = 0; 1 << (bpe + 1) > 1 << bpe; bpe++) {}
bpe >>= 1;
mask = (1 << bpe) - 1;
G = mask + 1;
let X = new Array(0);
let aN = X;
let q = X;
const m = X;
const k = X;
let j = X;
let i = X;
let h = X;
var g = X;
let e = X;
let ap = X;
let aY = X;
let aL = X;
let H = X;
let S = X;
let U = X;
let eg_u = X;
let eg_A = X;
let eg_B = X;
let eg_C = X;
let eg_D = X;
const ai = X;
const ah = X;
const ag = X;
const aH = X;
const R = X;
const Q = X;
const aE = X;
let primes = X;
let ak = X;
let ab = X;
let aK = X;
let am = X;
let a8 = X;
let V = X;
let a2 = X;
let af = X;
let J = X;
let Y = X;
let ae = X;
let ac = X;
let O = X;
let N = X;
let aR = X;
let a1 = X;
const findPrimes = function (bl) {
    let t, bh, bj, T;
    bh = new Array(bl);
    for (t = 0; t < bl; t++) {
        bh[t] = 0;
    }
    bh[0] = 2;
    bj = 0;
    for (; bh[bj] < bl;) {
        for (t = bh[bj] * bh[bj]; t < bl; t += bh[bj]) {
            bh[t] = 1;
        }
        bj++;
        bh[bj] = bh[bj - 1] + 1;
        for (; bh[bj] < bl && bh[bh[bj]]; bh[bj]++) {}
    }
    T = new Array(bj);
    for (t = 0; t < bj; t++) {
        T[t] = bh[t];
    }
    return T;
};
const millerRabinInt = function (T, t) {
    if (aL.length != T.length) {
        aL = dup(T);
        H = dup(T);
        S = dup(T);
    }
    copyInt_(S, t);
    return millerRabin(T, S);
};
var millerRabin = function (bj, bh) {
    let T, bl, t, bm;
    if (aL.length != bj.length) {
        aL = dup(bj);
        H = dup(bj);
        S = dup(bj);
    }
    copy_(S, bh);
    copy_(H, bj);
    copy_(aL, bj);
    addInt_(H, -1);
    addInt_(aL, -1);
    t = 0;
    for (T = 0; T < H.length; T++) {
        for (bl = 1; bl < mask; bl <<= 1) {
            if (bj[T] & bl) {
                bm = t < H.length + bpe ? t : 0;
                T = H.length;
                bl = mask;
            } else {
                t++;
            }
        }
    }
    if (bm) {
        rightShift_(H, bm);
    }
    powMod_(S, H, bj);
    if (!equalsInt(S, 1) && !equals(S, aL)) {
        bl = 1;
        while (bl <= bm - 1 && !equals(S, aL)) {
            squareMod_(S, bj);
            if (equalsInt(S, 1)) {
                return 0;
            }
            bl++;
        }
        if (!equals(S, aL)) {
            return 0;
        }
    }
    return 1;
};
const bitSize = function (t) {
    let bh, bj, T;
    for (bh = t.length - 1; t[bh] == 0 && bh > 0; bh--) {}
    for (bj = 0, T = t[bh]; T; T >>= 1, bj++) {}
    bj += bpe * bh;
    return bj;
};
var expand = function (t, bh) {
    const T = int2bigInt(0, (t.length > bh ? t.length : bh) * bpe, 0);
    copy_(T, t);
    return T;
};
const randTruePrime = function (t) {
    const T = int2bigInt(0, t, 0);
    randTruePrime_(T, t);
    return trim(T, 1);
};
const randProbPrime = function (t) {
    if (t >= 600) {
        return randProbPrimeRounds(t, 2);
    }
    if (t >= 550) {
        return randProbPrimeRounds(t, 4);
    }
    if (t >= 500) {
        return randProbPrimeRounds(t, 5);
    }
    if (t >= 400) {
        return randProbPrimeRounds(t, 6);
    }
    if (t >= 350) {
        return randProbPrimeRounds(t, 7);
    }
    if (t >= 300) {
        return randProbPrimeRounds(t, 9);
    }
    if (t >= 250) {
        return randProbPrimeRounds(t, 12);
    }
    if (t >= 200) {
        return randProbPrimeRounds(t, 15);
    }
    if (t >= 150) {
        return randProbPrimeRounds(t, 18);
    }
    if (t >= 100) {
        return randProbPrimeRounds(t, 27);
    }
    return randProbPrimeRounds(t, 40);
};
var randProbPrimeRounds = function (bh, bm) {
    let bj, T, t, bl;
    bl = 30000;
    bj = int2bigInt(0, bh, 0);
    if (primes.length == 0) {
        primes = findPrimes(30000);
    }
    if (a1.length != bj.length) {
        a1 = dup(bj);
    }
    for (;;) {
        randBigInt_(bj, bh, 0);
        bj[0] |= 1;
        t = 0;
        for (T = 0; T < primes.length && primes[T] <= bl; T++) {
            if (modInt(bj, primes[T]) == 0 && !equalsInt(bj, primes[T])) {
                t = 1;
                break;
            }
        }
        for (T = 0; T < bm && !t; T++) {
            randBigInt_(a1, bh, 0);
            while (!greater(bj, a1)) {
                randBigInt_(a1, bh, 0);
            }
            if (!millerRabin(bj, a1)) {
                t = 1;
            }
        }
        if (!t) {
            return bj;
        }
    }
};
const mod = function (t, bh) {
    const T = dup(t);
    mod_(T, bh);
    return trim(T, 1);
};
const addInt = function (t, bh) {
    const T = expand(t, t.length + 1);
    addInt_(T, bh);
    return trim(T, 1);
};
const mult = function (t, bh) {
    const T = expand(t, t.length + bh.length);
    mult_(T, bh);
    return trim(T, 1);
};

const sub = function (t, bh) {
    const T = expand(t, t.length > bh.length ? t.length + 1 : bh.length + 1);
    sub_(T, bh);
    return trim(T, 1);
};
const add = function (t, bh) {
    const T = expand(t, t.length > bh.length ? t.length + 1 : bh.length + 1);
    add_(T, bh);
    return trim(T, 1);
};
const inverseMod = function (t, bj) {
    const T = expand(t, bj.length);
    let bh;
    bh = inverseMod_(T, bj);
    return bh ? trim(T, 1) : null;
};
const multMod = function (t, bj, bh) {
    const T = expand(t, bh.length);
    multMod_(T, bj, bh);
    return trim(T, 1);
};
var randTruePrime_ = function (bv, bA) {
    let bt, bl, bm, bx, bo, bj, t, br, T, bh, bq;
    if (primes.length == 0) {
        primes = findPrimes(30000);
    }
    if (ak.length == 0) {
        ak = new Array(512);
        for (bo = 0; bo < 512; bo++) {
            ak[bo] = Math.pow(2, bo / 511 - 1);
        }
    }
    bt = 0.1;
    bl = 20;
    const recLimit = 20;
    if (aK.length != bv.length) {
        aK = dup(bv);
        am = dup(bv);
        a2 = dup(bv);
        J = dup(bv);
        ac = dup(bv);
        O = dup(bv);
        N = dup(bv);
        ae = dup(bv);
        Y = dup(bv);
        ab = dup(bv);
        a8 = dup(bv);
        V = dup(bv);
        af = dup(bv);
        aR = dup(bv);
    }
    if (bA <= recLimit) {
        bm = (1 << ((bA + 2) >> 1)) - 1;
        copyInt_(bv, 0);
        for (bx = 1; bx;) {
            bx = 0;
            bv[0] = 1 | (1 << (bA - 1)) | Math.floor(Math.random() * (1 << bA));
            for (bo = 1; bo < primes.length && (primes[bo] & bm) == primes[bo]; bo++) {
                if (0 == bv[0] % primes[bo]) {
                    bx = 1;
                    break;
                }
            }
        }
        carry_(bv);
        return;
    }
    t = bt * bA * bA;
    if (bA > 2 * bl) {
        for (bj = 1; bA - bA * bj <= bl;) {
            bj = ak[Math.floor(Math.random() * 512)];
        }
    } else {
        bj = 0.5;
    }
    bq = Math.floor(bj * bA) + 1;
    randTruePrime_(V, bq);
    copyInt_(aK, 0);
    aK[Math.floor((bA - 2) / bpe)] |= 1 << ((bA - 2) % bpe);
    divide_(aK, V, ab, a8);
    T = bitSize(ab);
    for (;;) {
        for (;;) {
            randBigInt_(am, T, 0);
            if (greater(ab, am)) {
                break;
            }
        }
        addInt_(am, 1);
        add_(am, ab);
        copy_(Y, V);
        mult_(Y, am);
        multInt_(Y, 2);
        addInt_(Y, 1);
        copy_(J, am);
        multInt_(J, 2);
        for (br = 0, bo = 0; bo < primes.length && primes[bo] < t; bo++) {
            if (modInt(Y, primes[bo]) == 0 && !equalsInt(Y, primes[bo])) {
                br = 1;
                break;
            }
        }
        if (!br) {
            if (!millerRabinInt(Y, 2)) {
                br = 1;
            }
        }
        if (!br) {
            addInt_(Y, -3);
            for (bo = Y.length - 1; Y[bo] == 0 && bo > 0; bo--) {}
            bh = 0;
            for (let w = Y[bo]; w; w >>= 1, bh++) {}
            bh += bpe * bo;
            for (;;) {
                randBigInt_(af, bh, 0);
                if (greater(Y, af)) {
                    break;
                }
            }
            addInt_(Y, 3);
            addInt_(af, 2);
            copy_(ae, af);
            copy_(a2, Y);
            addInt_(a2, -1);
            powMod_(ae, a2, Y);
            addInt_(ae, -1);
            if (isZero(ae)) {
                copy_(ae, af);
                powMod_(ae, J, Y);
                addInt_(ae, -1);
                copy_(aR, Y);
                copy_(ac, ae);
                GCD_(ac, Y);
                if (equalsInt(ac, 1)) {
                    copy_(bv, aR);
                    return;
                }
            }
        }
    }
};
const randBigInt = function (bj, bh) {
    let T, t;
    T = Math.floor((bj - 1) / bpe) + 2;
    t = int2bigInt(0, 0, T);
    randBigInt_(t, bj, bh);
    return t;
};
var randBigInt_ = function (T, bl, bj) {
    let t, bh;
    for (t = 0; t < T.length; t++) {
        T[t] = 0;
    }
    bh = Math.floor((bl - 1) / bpe) + 1;
    for (t = 0; t < bh; t++) {
        T[t] = Math.floor(Math.random() * (1 << (bpe - 1)));
    }
    T[bh - 1] &= (2 << ((bl - 1) % bpe)) - 1;
    if (bj == 1) {
        T[bh - 1] |= 1 << ((bl - 1) % bpe);
    }
};
const GCD = function (t, bj) {
    let T, bh;
    T = dup(t);
    bh = dup(bj);
    GCD_(T, bh);
    return T;
};
var GCD_ = function (bv, bt) {
    let X: number;
    let br, bq, T, bo, bm, bl, t, bj, bh;
    if (ap.length != bv.length) {
        ap = dup(bv);
    }
    bh = 1;
    while (bh) {
        bh = 0;
        for (br = 1; br < bt.length; br++) {
            if (bt[br]) {
                bh = 1;
                break;
            }
        }
        if (!bh) {
            break;
        }
        for (br = bv.length; !bv[br] && br >= 0; br--) {}
        bq = bv[br];
        T = bt[br];
        bo = 1;
        bm = 0;
        bl = 0;
        t = 1;
        while (T + bl && T + t) {
            bj = Math.floor((bq + bo) / (T + bl));
            const qp = Math.floor((bq + bm) / (T + t));
            if (bj != qp) {
                break;
            }
            X = bo - bj * bl;
            bo = bl;
            bl = X;
            X = bm - bj * t;
            bm = t;
            t = X;
            X = bq - bj * T;
            bq = T;
            T = X;
        }
        if (bm) {
            copy_(ap, bv);
            linComb_(bv, bt, bo, bm);
            linComb_(bt, ap, t, bl);
        } else {
            mod_(bv, bt);
            copy_(ap, bv);
            copy_(bv, bt);
            copy_(bt, ap);
        }
    }
    if (bt[0] == 0) {
        return;
    }
    X = modInt(bv, bt[0]);
    copyInt_(bv, bt[0]);
    bt[0] = X;
    while (bt[0]) {
        bv[0] %= bt[0];
        X = bv[0];
        bv[0] = bt[0];
        bt[0] = X;
    }
};
var inverseMod_ = function (T, bh) {
    const t = 1 + 2 * Math.max(T.length, bh.length);
    if (!(T[0] & 1) && !(bh[0] & 1)) {
        copyInt_(T, 0);
        return 0;
    }
    if (eg_u.length != t) {
        eg_u = new Array(t);
        U = new Array(t);
        eg_A = new Array(t);
        eg_B = new Array(t);
        eg_C = new Array(t);
        eg_D = new Array(t);
    }
    copy_(eg_u, T);
    copy_(U, bh);
    copyInt_(eg_A, 1);
    copyInt_(eg_B, 0);
    copyInt_(eg_C, 0);
    copyInt_(eg_D, 1);
    for (;;) {
        while (!(eg_u[0] & 1)) {
            halve_(eg_u);
            if (!(eg_A[0] & 1) && !(eg_B[0] & 1)) {
                halve_(eg_A);
                halve_(eg_B);
            } else {
                add_(eg_A, bh);
                halve_(eg_A);
                sub_(eg_B, T);
                halve_(eg_B);
            }
        }
        while (!(U[0] & 1)) {
            halve_(U);
            if (!(eg_C[0] & 1) && !(eg_D[0] & 1)) {
                halve_(eg_C);
                halve_(eg_D);
            } else {
                add_(eg_C, bh);
                halve_(eg_C);
                sub_(eg_D, T);
                halve_(eg_D);
            }
        }
        if (!greater(U, eg_u)) {
            sub_(eg_u, U);
            sub_(eg_A, eg_C);
            sub_(eg_B, eg_D);
        } else {
            sub_(U, eg_u);
            sub_(eg_C, eg_A);
            sub_(eg_D, eg_B);
        }
        if (equalsInt(eg_u, 0)) {
            if (negative(eg_C)) {
                add_(eg_C, bh);
            }
            copy_(T, eg_C);
            if (!equalsInt(U, 1)) {
                copyInt_(T, 0);
                return 0;
            }
            return 1;
        }
    }
};
const inverseModInt = function (bh, bm) {
    let bj = 1,
        T = 0,
        bl;
    for (;;) {
        if (bh == 1) {
            return bj;
        }
        if (bh == 0) {
            return 0;
        }
        T -= bj * Math.floor(bm / bh);
        bm %= bh;
        if (bm == 1) {
            return T;
        }
        if (bm == 0) {
            return 0;
        }
        bj -= T * Math.floor(bh / bm);
        bh %= bm;
    }
};
const eGCD_ = function (x, y, v, a, b) {
    let g = 0;
    const t = Math.max(x.length, y.length);
    if (eg_u.length != t) {
        eg_u = new Array(t);
        eg_A = new Array(t);
        eg_B = new Array(t);
        eg_C = new Array(t);
        eg_D = new Array(t);
    }
    while (!(x[0] & 1) && !(y[0] & 1)) {
        halve_(x);
        halve_(y);
        g++;
    }
    copy_(eg_u, x);
    copy_(v, y);
    copyInt_(eg_A, 1);
    copyInt_(eg_B, 0);
    copyInt_(eg_C, 0);
    copyInt_(eg_D, 1);
    for (;;) {
        while (!(eg_u[0] & 1)) {
            halve_(eg_u);
            if (!(eg_A[0] & 1) && !(eg_B[0] & 1)) {
                halve_(eg_A);
                halve_(eg_B);
            } else {
                add_(eg_A, y);
                halve_(eg_A);
                sub_(eg_B, x);
                halve_(eg_B);
            }
        }
        while (!(v[0] & 1)) {
            halve_(v);
            if (!(eg_C[0] & 1) && !(eg_D[0] & 1)) {
                halve_(eg_C);
                halve_(eg_D);
            } else {
                add_(eg_C, y);
                halve_(eg_C);
                sub_(eg_D, x);
                halve_(eg_D);
            }
        }
        if (!greater(v, eg_u)) {
            sub_(eg_u, v);
            sub_(eg_A, eg_C);
            sub_(eg_B, eg_D);
        } else {
            sub_(v, eg_u);
            sub_(eg_C, eg_A);
            sub_(eg_D, eg_B);
        }
        if (equalsInt(eg_u, 0)) {
            if (negative(eg_C)) {
                add_(eg_C, y);
                sub_(eg_D, x);
            }
            multInt_(eg_D, -1);
            copy_(a, eg_C);
            copy_(b, eg_D);
            leftShift_(v, g);
            return;
        }
    }
};
var negative = function (t) {
    return (t[t.length - 1] >> (bpe - 1)) & 1;
};
const greaterShift = function (bh, bo, bj) {
    let T,
        bm = bh.length,
        bl = bo.length;
    const t = bm + bj < bl ? bm + bj : bl;
    for (T = bl - 1 - bj; T < bm && T >= 0; T++) {
        if (bh[T] > 0) {
            return 1;
        }
    }
    for (T = bm - 1 + bj; T < bl; T++) {
        if (bo[T] > 0) {
            return 0;
        }
    }
    for (T = t - 1; T >= bj; T--) {
        if (bh[T - bj] > bo[T]) {
            return 1;
        } else if (bh[T - bj] < bo[T]) {
            return 0;
        }
    }
    return 0;
};
var greater = function (bh, bj) {
    let T;
    const t = bh.length < bj.length ? bh.length : bj.length;
    for (T = bh.length; T < bj.length; T++) {
        if (bj[T]) {
            return 0;
        }
    }
    for (T = bj.length; T < bh.length; T++) {
        if (bh[T]) {
            return 1;
        }
    }
    for (T = t - 1; T >= 0; T--) {
        if (bh[T] > bj[T]) {
            return 1;
        } else if (bh[T] < bj[T]) {
            return 0;
        }
    }
    return 0;
};
var divide_ = function (bA, bv, t, T) {
    let bq, bo;
    let bl, bh, bm, bj, br, bx, bt;
    copy_(T, bA);
    for (bo = bv.length; bv[bo - 1] == 0; bo--) {}
    bt = bv[bo - 1];
    for (bx = 0; bt; bx++) {
        bt >>= 1;
    }
    bx = bpe - bx;
    leftShift_(bv, bx);
    leftShift_(T, bx);
    for (bq = T.length; T[bq - 1] == 0 && bq > bo; bq--) {}
    copyInt_(t, 0);
    while (!greaterShift(bv, T, bq - bo)) {
        subShift_(T, bv, bq - bo);
        t[bq - bo]++;
    }
    for (bl = bq - 1; bl >= bo; bl--) {
        if (T[bl] == bv[bo - 1]) {
            t[bl - bo] = mask;
        } else {
            t[bl - bo] = Math.floor((T[bl] * G + T[bl - 1]) / bv[bo - 1]);
        }
        for (;;) {
            bj = (bo > 1 ? bv[bo - 2] : 0) * t[bl - bo];
            br = bj >> bpe;
            bj = bj & mask;
            bm = br + t[bl - bo] * bv[bo - 1];
            br = bm >> bpe;
            bm = bm & mask;
            if (br == T[bl] ? (bm == T[bl - 1] ? bj > (bl > 1 ? T[bl - 2] : 0) : bm > T[bl - 1]) : br > T[bl]) {
                t[bl - bo]--;
            } else {
                break;
            }
        }
        linCombShift_(T, bv, -t[bl - bo], bl - bo);
        if (negative(T)) {
            addShift_(T, bv, bl - bo);
            t[bl - bo]--;
        }
    }
    rightShift_(bv, bx);
    rightShift_(T, bx);
};
var carry_ = function (bj) {
    let bh, T, bl, t;
    T = bj.length;
    bl = 0;
    for (bh = 0; bh < T; bh++) {
        bl += bj[bh];
        t = 0;
        if (bl < 0) {
            t = -(bl >> bpe);
            bl += t * G;
        }
        bj[bh] = bl & mask;
        bl = (bl >> bpe) - t;
    }
};
var modInt = function (T, bj) {
    let t,
        bh = 0;
    for (t = T.length - 1; t >= 0; t--) {
        bh = (bh * G + T[t]) % bj;
    }
    return bh;
};
var int2bigInt = function (bj, bl, bm) {
    let bh, T;
    T = Math.ceil(bl / bpe) + 1;
    T = bm > T ? bm : T;
    const bo = new Array(T);
    copyInt_(bo, bj);
    return bo;
};
const aQ = BigInt.str2bigInt;
var equalsInt = function (T, bh) {
    let t;
    if (T[0] != bh) {
        return 0;
    }
    for (t = 1; t < T.length; t++) {
        if (T[t]) {
            return 0;
        }
    }
    return 1;
};
var equals = function (bh, bj) {
    let T;
    const t = bh.length < bj.length ? bh.length : bj.length;
    for (T = 0; T < t; T++) {
        if (bh[T] != bj[T]) {
            return 0;
        }
    }
    if (bh.length > bj.length) {
        for (; T < bh.length; T++) {
            if (bh[T]) {
                return 0;
            }
        }
    } else {
        for (; T < bj.length; T++) {
            if (bj[T]) {
                return 0;
            }
        }
    }
    return 1;
};
var isZero = function (T) {
    let t;
    for (t = 0; t < T.length; t++) {
        if (T[t]) {
            return 0;
        }
    }
    return 1;
};
const bigInt2str_ = BigInt.bigInt2str;
var dup = function (T) {
    let t;
    const bh = new Array(T.length);
    copy_(bh, T);
    return bh;
};
var copy_ = function (bh, bj) {
    let T;
    const t = bh.length < bj.length ? bh.length : bj.length;
    for (T = 0; T < t; T++) {
        bh[T] = bj[T];
    }
    for (T = t; T < bh.length; T++) {
        bh[T] = 0;
    }
};
var copyInt_ = function (T, bj) {
    let t, bh;
    for (bh = bj, t = 0; t < T.length; t++) {
        T[t] = bh & mask;
        bh >>= bpe;
    }
};
var addInt_ = function (bj, bm) {
    let bh, T, bl, t;
    bj[0] += bm;
    T = bj.length;
    bl = 0;
    for (bh = 0; bh < T; bh++) {
        bl += bj[bh];
        t = 0;
        if (bl < 0) {
            t = -(bl >> bpe);
            bl += t * G;
        }
        bj[bh] = bl & mask;
        bl = (bl >> bpe) - t;
        if (!bl) {
            return;
        }
    }
};
var rightShift_ = function (bh, bj) {
    let T;
    const t = Math.floor(bj / bpe);
    if (t) {
        for (T = 0; T < bh.length - t; T++) {
            bh[T] = bh[T + t];
        }
        for (; T < bh.length; T++) {
            bh[T] = 0;
        }
        bj %= bpe;
    }
    for (T = 0; T < bh.length - 1; T++) {
        bh[T] = mask & ((bh[T + 1] << (bpe - bj)) | (bh[T] >> bj));
    }
    bh[T] >>= bj;
};
var halve_ = function (T) {
    let t;
    for (t = 0; t < T.length - 1; t++) {
        T[t] = mask & ((T[t + 1] << (bpe - 1)) | (T[t] >> 1));
    }
    T[t] = (T[t] >> 1) | (T[t] & (G >> 1));
};
var leftShift_ = function (bh, bj) {
    let T;
    const t = Math.floor(bj / bpe);
    if (t) {
        for (T = bh.length; T >= t; T--) {
            bh[T] = bh[T - t];
        }
        for (; T >= 0; T--) {
            bh[T] = 0;
        }
        bj %= bpe;
    }
    if (!bj) {
        return;
    }
    for (T = bh.length - 1; T > 0; T--) {
        bh[T] = mask & ((bh[T] << bj) | (bh[T - 1] >> (bpe - bj)));
    }
    bh[T] = mask & (bh[T] << bj);
};
var multInt_ = function (bj, bm) {
    let bh, T, bl, t;
    if (!bm) {
        return;
    }
    T = bj.length;
    bl = 0;
    for (bh = 0; bh < T; bh++) {
        bl += bj[bh] * bm;
        t = 0;
        if (bl < 0) {
            t = -(bl >> bpe);
            bl += t * G;
        }
        bj[bh] = bl & mask;
        bl = (bl >> bpe) - t;
    }
};
var divInt_ = function (T, bl) {
    let t,
        bh = 0,
        bj;
    for (t = T.length - 1; t >= 0; t--) {
        bj = bh * G + T[t];
        T[t] = Math.floor(bj / bl);
        bh = bj % bl;
    }
    return bh;
};
var linComb_ = function (bj, bq, bl, bh) {
    let T, bo, t, bm;
    t = bj.length < bq.length ? bj.length : bq.length;
    bm = bj.length;
    for (bo = 0, T = 0; T < t; T++) {
        bo += bl * bj[T] + bh * bq[T];
        bj[T] = bo & mask;
        bo >>= bpe;
    }
    for (T = t; T < bm; T++) {
        bo += bl * bj[T];
        bj[T] = bo & mask;
        bo >>= bpe;
    }
};
var linCombShift_ = function (bj, bq, bh, bl) {
    let T, bo, t, bm;
    t = bj.length < bl + bq.length ? bj.length : bl + bq.length;
    bm = bj.length;
    for (bo = 0, T = bl; T < t; T++) {
        bo += bj[T] + bh * bq[T - bl];
        bj[T] = bo & mask;
        bo >>= bpe;
    }
    for (T = t; bo && T < bm; T++) {
        bo += bj[T];
        bj[T] = bo & mask;
        bo >>= bpe;
    }
};
var addShift_ = function (bh, bo, bj) {
    let T, bm, t, bl;
    t = bh.length < bj + bo.length ? bh.length : bj + bo.length;
    bl = bh.length;
    for (bm = 0, T = bj; T < t; T++) {
        bm += bh[T] + bo[T - bj];
        bh[T] = bm & mask;
        bm >>= bpe;
    }
    for (T = t; bm && T < bl; T++) {
        bm += bh[T];
        bh[T] = bm & mask;
        bm >>= bpe;
    }
};
var subShift_ = function (bh, bo, bj) {
    let T, bm, t, bl;
    t = bh.length < bj + bo.length ? bh.length : bj + bo.length;
    bl = bh.length;
    for (bm = 0, T = bj; T < t; T++) {
        bm += bh[T] - bo[T - bj];
        bh[T] = bm & mask;
        bm >>= bpe;
    }
    for (T = t; bm && T < bl; T++) {
        bm += bh[T];
        bh[T] = bm & mask;
        bm >>= bpe;
    }
};
var sub_ = function (bh, bm) {
    let T, bl, t, bj;
    t = bh.length < bm.length ? bh.length : bm.length;
    for (bl = 0, T = 0; T < t; T++) {
        bl += bh[T] - bm[T];
        bh[T] = bl & mask;
        bl >>= bpe;
    }
    for (T = t; bl && T < bh.length; T++) {
        bl += bh[T];
        bh[T] = bl & mask;
        bl >>= bpe;
    }
};
var add_ = function (bh, bm) {
    let T, bl, t, bj;
    t = bh.length < bm.length ? bh.length : bm.length;
    for (bl = 0, T = 0; T < t; T++) {
        bl += bh[T] + bm[T];
        bh[T] = bl & mask;
        bl >>= bpe;
    }
    for (T = t; bl && T < bh.length; T++) {
        bl += bh[T];
        bh[T] = bl & mask;
        bl >>= bpe;
    }
};
var mult_ = function (T, bh) {
    let t;
    if (aN.length != 2 * T.length) {
        aN = new Array(2 * T.length);
    }
    copyInt_(aN, 0);
    for (t = 0; t < bh.length; t++) {
        if (bh[t]) {
            linCombShift_(aN, T, bh[t], t);
        }
    }
    copy_(T, aN);
};
var mod_ = function (t, T) {
    if (i.length != t.length) {
        i = dup(t);
    } else {
        copy_(i, t);
    }
    if (h.length != t.length) {
        h = dup(t);
    }
    divide_(i, T, h, t);
};
var multMod_ = function (T, bj, bh) {
    let t;
    if (q.length != 2 * T.length) {
        q = new Array(2 * T.length);
    }
    copyInt_(q, 0);
    for (t = 0; t < bj.length; t++) {
        if (bj[t]) {
            linCombShift_(q, T, bj[t], t);
        }
    }
    mod_(q, bh);
    copy_(T, q);
};
var squareMod_ = function (bo, t) {
    let bj, bh, T, bm, bl, br, bq;
    for (bl = bo.length; bl > 0 && !bo[bl - 1]; bl--) {}
    bq = bl > t.length ? 2 * bl : 2 * t.length;
    if (q.length != bq) {
        q = new Array(bq);
    }
    copyInt_(q, 0);
    for (bj = 0; bj < bl; bj++) {
        bm = q[2 * bj] + bo[bj] * bo[bj];
        q[2 * bj] = bm & mask;
        bm >>= bpe;
        for (bh = bj + 1; bh < bl; bh++) {
            bm = q[bj + bh] + 2 * bo[bj] * bo[bh] + bm;
            q[bj + bh] = bm & mask;
            bm >>= bpe;
        }
        q[bj + bl] = bm;
    }
    mod_(q, t);
    copy_(bo, q);
};
var trim = function (bh, T) {
    let t, bj;
    for (t = bh.length; t > 0 && !bh[t - 1]; t--) {}
    bj = new Array(t + T);
    copy_(bj, bh);
    return bj;
};
var powMod_ = function (t, bo, bm, _arg3?: unknown) {
    let bl, bj, T, bh;
    if (e.length != bm.length) {
        e = dup(bm);
    }
    if ((bm[0] & 1) == 0) {
        copy_(e, t);
        copyInt_(t, 1);
        while (!equalsInt(bo, 0)) {
            if (bo[0] & 1) {
                multMod_(t, e, bm);
            }
            divInt_(bo, 2);
            squareMod_(e, bm);
        }
        return;
    }
    copyInt_(e, 0);
    for (T = bm.length; T > 0 && !bm[T - 1]; T--) {}
    bh = G - inverseModInt(modInt(bm, G), G);
    e[T] = 1;
    multMod_(t, e, bm);
    if (j.length != t.length) {
        j = dup(t);
    } else {
        copy_(j, t);
    }
    for (bl = bo.length - 1; bl > 0 && !bo[bl]; bl--) {}
    if (bo[bl] == 0) {
        copyInt_(t, 1);
        return;
    }
    for (bj = 1 << (bpe - 1); bj && !(bo[bl] & bj); bj >>= 1) {}
    for (;;) {
        if (!(bj >>= 1)) {
            bl--;
            if (bl < 0) {
                mont_(t, r, bm, bh);
                return;
            }
            bj = 1 << (bpe - 1);
        }
        mont_(t, t, bm, bh);
        if (bj & bo[bl]) {
            mont_(t, j, bm, bh);
        }
    }
};
var mont_ = function (bt, bo, T, bv) {
    let bj, bh, bm, bq, bx, br;
    let bA = T.length;
    let bl = bo.length;
    if (aY.length != bA) {
        aY = new Array(bA);
    }
    copyInt_(aY, 0);
    for (; bA > 0 && T[bA - 1] == 0; bA--) {}
    for (; bl > 0 && bo[bl - 1] == 0; bl--) {}
    br = aY.length - 1;
    for (bj = 0; bj < bA; bj++) {
        bx = aY[0] + bt[bj] * bo[0];
        bq = ((bx & mask) * bv) & mask;
        bm = (bx + bq * T[0]) >> bpe;
        bx = bt[bj];
        bh = 1;
        for (; bh < bl - 4;) {
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
        }
        for (; bh < bl;) {
            bm += aY[bh] + bq * T[bh] + bx * bo[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
        }
        for (; bh < bA - 4;) {
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
        }
        for (; bh < bA;) {
            bm += aY[bh] + bq * T[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
        }
        for (; bh < br;) {
            bm += aY[bh];
            aY[bh - 1] = bm & mask;
            bm >>= bpe;
            bh++;
        }
        aY[bh - 1] = bm & mask;
    }
    if (!greater(T, aY)) {
        sub_(aY, T);
    }
    copy_(bt, aY);
};
var r = int2bigInt(1, 1, 1);

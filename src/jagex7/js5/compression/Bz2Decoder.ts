// 858 h.hec, bootstrap.zx (module 209)
import { Bz2State } from './Bz2State';

export class Bz2Decoder {
    static decompress(I: ArrayBuffer, F: number, H: ArrayBuffer, E: number, G: number) {
        a.input = new Uint8Array(H);
        a.nextIn = G;
        a.output = new Uint8Array(I);
        a.nextOut = 0;
        a.availableIn = E;
        a.availableOut = F;
        a.liveBits = 0;
        a.bitBuffer = 0;
        a.totalInLo32 = 0;
        a.totalInHi32 = 0;
        a.totalOutLo32 = 0;
        a.totalOutHi32 = 0;
        a.blockNumber = 0;
        decodeBlocks(a);
        F -= a.availableOut;
        a.input = null;
        a.output = null;
        return F;
    }
}

const h = 4096;
const x = 16;

const m = 23;
const g = 0;
const d = 1;
const v = 6;
const o = 50;

const a = new Bz2State();

function decodeBlocks(H: Bz2State) {
    let af: number;
    let X: number;
    let Y: number;
    let P: number;
    let am: number;
    let N: number;
    let S: number;
    let O: number;
    let al: number;

    let ab: number;
    let aa: number, F: number;
    let an = 0;
    let ai = 0;
    let ac = 0;
    let M = 0;
    let ao = 0;
    let ad = 0;
    let U = 0;
    let K = 0;
    let aj = 0;
    let ak = 0;
    let ap = 0;
    let ag = 0;
    let ah = 0;
    let Z = 0;
    let E = 0;
    let R = 0;
    let G = 0;
    let V = 0;
    let ae = 0;
    let Q = null;
    let I = null;
    let W = null;
    H.blockSize100k = 1;
    if (H.transformTable === null) {
        H.transformTable = new Uint32Array(new ArrayBuffer(H.blockSize100k * 100000 * 4));
    }
    let L = true;
    while (L) {
        ab = readByte(H);
        if (ab == 23) {
            return;
        }
        ab = readByte(H);
        ab = readByte(H);
        ab = readByte(H);
        ab = readByte(H);
        ab = readByte(H);
        H.blockNumber++;
        ab = readByte(H);
        ab = readByte(H);
        ab = readByte(H);
        ab = readByte(H);
        ab = readBit(H);
        H.blockRandomised = ab !== 0;
        H.originalPointer = 0;
        ab = readByte(H);
        H.originalPointer = (H.originalPointer << 8) | (ab & 255);
        ab = readByte(H);
        H.originalPointer = (H.originalPointer << 8) | (ab & 255);
        ab = readByte(H);
        H.originalPointer = (H.originalPointer << 8) | (ab & 255);
        for (an = 0; an < 16; an++) {
            H.inUse16[an] = readBit(H);
        }
        for (an = 0; an < 256; an++) {
            H.inUse[an] = 0;
        }
        for (an = 0; an < 16; an++) {
            if (H.inUse16[an]) {
                for (ai = 0; ai < 16; ai++) {
                    ab = readBit(H);
                    if (ab == 1) {
                        H.inUse[an * 16 + ai] = 1;
                    }
                }
            }
        }
        makeMaps(H);
        M = H.inUseCount + 2;
        ao = readBits(3, H);
        ad = readBits(15, H);
        for (an = 0; an < ad; an++) {
            ai = 0;
            while (true) {
                ab = readBit(H);
                if (ab == 0) {
                    break;
                }
                ai++;
            }
            H.selectorMtf[an] = ai & 255;
        }
        const J = new Uint8Array(new ArrayBuffer(v));

        for (X = 0; X < ao; X++) {
            J[X] = X;
        }
        for (an = 0; an < ad; an++) {
            X = H.selectorMtf[an];
            af = J[X];
            while (X > 0) {
                J[X] = J[X - 1];
                X--;
            }
            J[0] = af;
            H.selectors[an] = af;
        }
        for (ac = 0; ac < ao; ac++) {
            Z = readBits(5, H);
            for (an = 0; an < M; an++) {
                while (true) {
                    ab = readBit(H);
                    if (ab == 0) {
                        break;
                    }
                    ab = readBit(H);
                    if (ab == 0) {
                        Z++;
                    } else {
                        Z--;
                    }
                }
                H.codeLengths[ac][an] = Z;
            }
        }
        for (ac = 0; ac < ao; ac++) {
            aa = 32;
            F = 0;
            for (an = 0; an < M; an++) {
                if (H.codeLengths[ac][an] > F) {
                    F = H.codeLengths[ac][an];
                }
                if (H.codeLengths[ac][an] < aa) {
                    aa = H.codeLengths[ac][an];
                }
            }
            buildDecodeTables(H.limits[ac], H.base[ac], H.permutations[ac], H.codeLengths[ac], aa, F, M);
            H.minLengths[ac] = aa;
        }
        U = H.inUseCount + 1;
        K = -1;
        aj = 0;
        for (an = 0; an <= 255; an++) {
            H.byteCounts[an] = 0;
        }

        am = h - 1;
        for (Y = 256 / x - 1; Y >= 0; Y--) {
            for (P = x - 1; P >= 0; P--) {
                H.mtfSymbols[am] = (Y * x + P) & 255;
                am--;
            }
            H.mtfBase[Y] = am + 1;
        }
        ap = 0;
        if (aj == 0) {
            K++;
            aj = o;
            V = H.selectors[K];
            ae = H.minLengths[V];
            Q = H.limits[V];
            W = H.permutations[V];
            I = H.base[V];
        }
        aj--;
        E = ae;
        R = readBits(E, H);
        while (true) {
            if (R <= Q[E]) {
                break;
            }
            E++;
            G = readBit(H);
            R = (R << 1) | G;
        }
        ak = W[R - I[E]];
        while (true) {
            if (ak == U) {
                break;
            }
            if (ak == g || ak == d) {
                ag = -1;
                ah = 1;
                do {
                    if (ak == g) {
                        ag = ag + (0 + 1) * ah;
                    } else if (ak == d) {
                        ag = ag + (1 + 1) * ah;
                    }
                    ah = ah * 2;
                    if (aj == 0) {
                        K++;
                        aj = o;
                        V = H.selectors[K];
                        ae = H.minLengths[V];
                        Q = H.limits[V];
                        W = H.permutations[V];
                        I = H.base[V];
                    }
                    aj--;
                    E = ae;
                    R = readBits(E, H);
                    while (true) {
                        if (R <= Q[E]) {
                            break;
                        }
                        E++;
                        G = readBit(H);
                        R = (R << 1) | G;
                    }
                    ak = W[R - I[E]];
                } while (ak == g || ak == d);
                ag++;
                ab = H.seqToUnseq[H.mtfSymbols[H.mtfBase[0]] & 255];
                H.byteCounts[ab & 255] += ag;
                while (ag > 0) {
                    H.transformTable[ap] = ab & 255;
                    ap++;
                    ag--;
                }
                continue;
            } else {
                al = ak - 1;
                if (al < x) {
                    N = H.mtfBase[0];
                    ab = H.mtfSymbols[N + al];
                    while (al > 3) {
                        const T = N + al;
                        H.mtfSymbols[T] = H.mtfSymbols[T - 1];
                        H.mtfSymbols[T - 1] = H.mtfSymbols[T - 2];
                        H.mtfSymbols[T - 2] = H.mtfSymbols[T - 3];
                        H.mtfSymbols[T - 3] = H.mtfSymbols[T - 4];
                        al -= 4;
                    }
                    while (al > 0) {
                        H.mtfSymbols[N + al] = H.mtfSymbols[N + al - 1];
                        al--;
                    }
                    H.mtfSymbols[N] = ab;
                } else {
                    S = Math.floor(al / x);
                    O = al % x;
                    N = H.mtfBase[S] + O;
                    ab = H.mtfSymbols[N];
                    while (N > H.mtfBase[S]) {
                        H.mtfSymbols[N] = H.mtfSymbols[N - 1];
                        N--;
                    }
                    H.mtfBase[S]++;
                    while (S > 0) {
                        H.mtfBase[S]--;
                        H.mtfSymbols[H.mtfBase[S]] = H.mtfSymbols[H.mtfBase[S - 1] + x - 1];
                        S--;
                    }
                    H.mtfBase[0]--;
                    H.mtfSymbols[H.mtfBase[0]] = ab;
                    if (H.mtfBase[0] == 0) {
                        am = h - 1;
                        for (Y = 256 / x - 1; Y >= 0; Y--) {
                            for (P = x - 1; P >= 0; P--) {
                                H.mtfSymbols[am] = H.mtfSymbols[H.mtfBase[Y] + P];
                                am--;
                            }
                            H.mtfBase[Y] = am + 1;
                        }
                    }
                }
                H.byteCounts[H.seqToUnseq[ab & 255] & 255]++;
                H.transformTable[ap] = H.seqToUnseq[ab & 255] & 255;
                ap++;
                if (aj == 0) {
                    K++;
                    aj = o;
                    V = H.selectors[K];
                    ae = H.minLengths[V];
                    Q = H.limits[V];
                    W = H.permutations[V];
                    I = H.base[V];
                }
                aj--;
                E = ae;
                R = readBits(E, H);
                while (true) {
                    if (R <= Q[E]) {
                        break;
                    }
                    E++;
                    G = readBit(H);
                    R = (R << 1) | G;
                }
                ak = W[R - I[E]];
                continue;
            }
        }
        H.stateOutLen = 0;
        H.stateOutCh = 0;
        H.cumulativeCounts[0] = 0;
        for (an = 1; an <= 256; an++) {
            H.cumulativeCounts[an] = H.byteCounts[an - 1];
        }
        for (an = 1; an <= 256; an++) {
            H.cumulativeCounts[an] += H.cumulativeCounts[an - 1];
        }
        for (an = 0; an < ap; an++) {
            ab = H.transformTable[an] & 255;
            H.transformTable[H.cumulativeCounts[ab & 255]] |= an << 8;
            H.cumulativeCounts[ab & 255]++;
        }
        H.transformPosition = H.transformTable[H.originalPointer] >> 8;
        H.usedBlockBytes = 0;
        H.transformPosition = H.transformTable[H.transformPosition];
        H.currentByte = H.transformPosition & 255;
        H.transformPosition >>= 8;
        H.usedBlockBytes++;
        H.blockLength = ap;
        writeBlock(H);
        if (H.usedBlockBytes == H.blockLength + 1 && H.stateOutLen == 0) {
            L = true;
        } else {
            L = false;
        }
    }
    return;
}
function writeBlock(O: Bz2State) {
    let L: number;
    let J = O.stateOutCh;
    let E = O.stateOutLen;
    let G = O.usedBlockBytes;
    let I = O.currentByte;
    const H = O.transformTable;
    let M = O.transformPosition;
    const Q = O.output;
    let N = O.nextOut;
    let F = O.availableOut;
    const P = F;
    const R = O.blockLength + 1;
    let K: number | null;
    member2675: while (true) {
        if (E > 0) {
            while (true) {
                if (F == 0) {
                    break member2675;
                }
                if (E == 1) {
                    break;
                }
                Q[N] = J;
                E--;
                N++;
                F--;
            }
            if (F == 0) {
                E = 1;
                break member2675;
            }
            Q[N] = J;
            N++;
            F--;
        }
        while (true) {
            if (G == R) {
                E = 0;
                break member2675;
            }
            J = I & 255;
            M = H[M];
            L = M & 255;
            M >>= 8;
            G++;
            if (L != I) {
                I = L;
                if (F == 0) {
                    E = 1;
                    break member2675;
                }
                Q[N] = J;
                N++;
                F--;
                continue;
            }
            if (G == R) {
                if (F == 0) {
                    E = 1;
                    break member2675;
                }
                Q[N] = J;
                N++;
                F--;
                continue;
            }
            break;
        }
        E = 2;
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        if (G == R) {
            continue;
        }
        if (L != I) {
            I = L;
            continue;
        }
        E = 3;
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        if (G == R) {
            continue;
        }
        if (L != I) {
            I = L;
            continue;
        }
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        E = (L & 255) + 4;
        M = H[M];
        I = M & 255;
        M >>= 8;
        G++;
    }
    K = O.totalOutLo32;
    O.totalOutLo32 += P - F;
    if (O.totalOutLo32 < K) {
        O.totalOutHi32++;
    }
    O.stateOutCh = J;
    O.stateOutLen = E;
    O.usedBlockBytes = G;
    O.currentByte = I;
    O.transformTable = H;
    O.transformPosition = M;
    O.output = Q;
    O.nextOut = N;
    O.availableOut = F;
}
function readByte(E: Bz2State) {
    return readBits(8, E);
}
function readBit(E: Bz2State) {
    return readBits(1, E);
}
function readBits(G: number, E: Bz2State) {
    let F: number;

    while (true) {
        if (E.liveBits >= G) {
            F = (E.bitBuffer >> (E.liveBits - G)) & ((1 << G) - 1);
            E.liveBits -= G;
            return F;
        }
        E.bitBuffer = (E.bitBuffer << 8) | (E.input[E.nextIn] & 255);
        E.liveBits += 8;
        E.nextIn++;
        E.availableIn--;
        E.totalInLo32++;
        if (E.totalInLo32 == 0) {
            E.totalInHi32++;
        }
    }
}
function makeMaps(F: Bz2State) {
    let E: number;
    F.inUseCount = 0;
    for (E = 0; E < 256; E++) {
        if (F.inUse[E]) {
            F.seqToUnseq[F.inUseCount] = E & 255;
            F.inUseCount++;
        }
    }
}
function buildDecodeTables(L: Uint32Array, O: Uint32Array, J: Uint32Array, G: Uint8Array, I: number, K: number, E: number) {
    let H: number, N: number, M: number, F: number;
    H = 0;
    for (N = I; N <= K; N++) {
        for (M = 0; M < E; M++) {
            if (G[M] == N) {
                J[H] = M;
                H++;
            }
        }
    }
    for (N = 0; N < m; N++) {
        O[N] = 0;
    }
    for (N = 0; N < E; N++) {
        O[G[N] + 1]++;
    }
    for (N = 1; N < m; N++) {
        O[N] += O[N - 1];
    }
    for (N = 0; N < m; N++) {
        L[N] = 0;
    }
    F = 0;
    for (N = I; N <= K; N++) {
        F += O[N + 1] - O[N];
        L[N] = F - 1;
        F <<= 1;
    }
    for (N = I + 1; N <= K; N++) {
        O[N] = ((L[N - 1] + 1) << 1) - O[N];
    }
}

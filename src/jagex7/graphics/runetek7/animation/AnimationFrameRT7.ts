// 858 f.eit, bootstrap.bgj (module 177)
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { mat4 } from '../../../glMatrix/mat4';
import { AnimationConstants } from './AnimationConstants';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
const E = vec3.create();
const A = vec3.create();
const m = quat4.create();
const q = quat4.create();
const n = [1, 0, 0];
const c = [0, 1, 0];
const y = [0, 0, 1];
const u = vec3.create();
const G = vec3.create();
const k = mat4.identity();
const B = vec3.create();
const r = 0;
const o = 1;
const J = new Float32Array([0, 0, 0]);
const t = quat4.create();
quat4.calculateW(t);
const j = new Float32Array([1, 1, 1]);
const z = AnimationConstants.member364;
const d = 1 << 0;
const b = 1 << 1;
const L = 1 << 2;
const F = 1 << 3;
const D = 1 << 4;
const C = 1 << 5;
const a = 1 << 6;
const K = 1 << 7;
const I = 1 << 8;
export class AnimationFrameRT7 {
    member1957: any = null;
    member1958: any = null;
    member1959: any = null;
    modifiesAlpha: boolean = false;
    member1960: any = null;
    member1961: any = null;
    member1962: any = null;
    declare member1955: number;
    declare member1956: any;
    declare member1963: boolean;
    constructor(R, O, Q, P?: any, S?: any, N?: any) {
        if (R !== undefined && O !== undefined && Q !== undefined) {
            g.call(this, R, O, Q);
        } else if (P !== undefined && S !== undefined) {
            x.call(this, P, S);
        } else if (N !== undefined) {
            this.member1955 = N.member1955;
            this.member1956 = N.member1956;
            this.member1957 = N.member1957;
            this.member1958 = N.member1958;
            this.member1959 = N.member1959;
            this.modifiesAlpha = N.modifiesAlpha;
            this.member1960 = N.member1960;
            this.member1961 = N.member1961;
            this.member1962 = N.member1962;
        } else {
            throw new Error('1346 ');
        }
        this.member1963 = true;
        if (this.member1960 !== undefined && this.member1960 !== null) {
            for (let M = 0; M < this.member1960.length; ++M) {
                if (this.member1960[M] !== 0) {
                    this.member1963 = false;
                    break;
                }
            }
        }
    }
    member1964() {
        return this.member1963;
    }
    member1965() {
        return this.member1956;
    }
    member1733() {
        if (this.member1957 === null) {
            return AnimationConstants.boneMatrixBuffer;
        } else {
            return this.member1957;
        }
    }
    member1734() {
        if (this.member1958 === null) {
            return AnimationConstants.member380;
        } else {
            return this.member1958;
        }
    }
    member1966() {
        if (this.member1959 === null) {
            return AnimationConstants.member381;
        } else {
            return this.member1959;
        }
    }
    isModifiesAlpha() {
        return this.modifiesAlpha;
    }
    member1967() {
        if (this.member1960 === null) {
            return AnimationConstants.member382;
        } else {
            return this.member1960;
        }
    }
    member1968() {
        if (this.member1961 === null) {
            return AnimationConstants.member383;
        } else {
            return this.member1961;
        }
    }
    member1969() {
        if (this.member1962 === null) {
            return AnimationConstants.member384;
        } else {
            return this.member1962;
        }
    }
    serialize(M) {
        if (this.member1957 !== null) {
            M.push(this.member1957.buffer);
        }
        if (this.member1958 !== null) {
            M.push(this.member1958.buffer);
        }
        if (this.member1959 !== null) {
            M.push(this.member1959.buffer);
        }
        if (this.member1960 !== null) {
            M.push(this.member1960.buffer);
        }
        if (this.member1961 !== null) {
            M.push(this.member1961.buffer);
        }
        if (this.member1962 !== null) {
            M.push(this.member1962.buffer);
        }
        return {
            member1956: this.member1956,
            member1957: this.member1957,
            member1958: this.member1958,
            member1959: this.member1959,
            modifiesAlpha: this.modifiesAlpha,
            member1960: this.member1960,
            member1961: this.member1961,
            member1962: this.member1962
        };
    }
    member1970(P, N, M, S) {
        let V = 1;
        if (this.member1955 === o) {
            s.call(this, undefined, 0);
            if (P !== null) {
                for (var O = 0; O < 12; O++) {
                    M[O] = AnimationConstants.boneMatrixBuffer[O];
                }
                for (var Q = 0; Q < P.length; Q++) {
                    if (P[Q] === undefined) {
                        continue;
                    }
                    var T = P[Q] * 12;
                    var U;
                }
            } else {
                var U;
            }
        } else if (P !== null) {
            for (var O = 0; O < 12; O++) {
                M[O] = AnimationConstants.boneMatrixBuffer[O];
            }
            for (var Q = 0; Q < P.length; Q++) {
                if (P[Q] === undefined) {
                    continue;
                }
                var R = this.member1957;
                if (R === null || Q * 12 >= R.length) {
                    R = AnimationConstants.boneMatrixBuffer;
                }
                var T = P[Q] * 12;
                if (S !== undefined) {
                    V = S[Q];
                }
                for (var O = 0; O < 12; O++) {
                    M[T + O] = M[T + O] * (1 - V) + R[Q * 12 + O] * V;
                }
            }
        } else {
            var R = this.member1957;
            if (R === null || N * 12 >= R.length) {
                R = AnimationConstants.boneMatrixBuffer;
            }
            if (S !== undefined) {
                V = S[N];
            }
            for (var O = 0; O < 12; O++) {
                M[O] = M[O] * (1 - V) + R[N * 12 + O] * V;
            }
        }
        return M;
    }
    member1971(O, M, S, P, N, W) {
        if (this.member1955 === o) {
            s.call(this, O, M);
            if (S !== null) {
                for (var Q = 0; Q < 12; Q++) {
                    N[Q] = AnimationConstants.boneMatrixBuffer[Q];
                }
                for (let T = 0; T < S.length; T++) {
                    if (S[T] === undefined) {
                        continue;
                    }
                    const Y = S[T] * 12;
                    var Z;
                }
            } else {
                var Z;
            }
        } else if (S !== null) {
            if (W !== undefined) {
                this.member1972(O, M, S, N, W);
            } else {
                this.member1973(O, M, S, N);
            }
        } else {
            let aa = 1;
            let V = this.member1957;
            let R = this.member1960;
            if (V === null || P * 12 >= V.length) {
                V = AnimationConstants.boneMatrixBuffer;
                R = AnimationConstants.member382;
            }
            let X = O.member1733();
            let U = O.member1967();
            if (X === null || P * 12 >= X.length) {
                X = AnimationConstants.boneMatrixBuffer;
                U = AnimationConstants.member382;
            }
            if (W !== undefined) {
                aa = W[P];
            }
            if (
                (R !== null && (R[P] & AnimationConstants.member376) !== 0) ||
                (U !== null && (U[P] & AnimationConstants.member375) !== 0)
            ) {
                for (var Q = 0; Q < 12; Q++) {
                    N[Q] = N[Q] * (1 - aa) + V[P * 12 + Q] * aa;
                }
            } else {
                for (var Q = 0; Q < 12; Q++) {
                    N[Q] = N[Q] * (1 - aa) + (V[P * 12 + Q] + (X[P * 12 + Q] - V[P * 12 + Q]) * M) * aa;
                }
            }
        }
        return N;
    }
    member1973(aa, ae, S, N) {
        const V = S.length;
        let W = this.member1957;
        let T = this.member1960;
        const ad = this.member1964() && aa.member1964();
        if (W === null) {
            W = AnimationConstants.boneMatrixBuffer;
        }
        if (T === null) {
            T = AnimationConstants.member382;
        }
        const U = W.length / 12;
        let ac = aa.member1733();
        let X = aa.member1967();
        if (ac === null) {
            ac = AnimationConstants.boneMatrixBuffer;
        }
        if (X === null) {
            X = AnimationConstants.member382;
        }
        const Z = ac.length / 12;
        if (V < U && V < Z && ad && S.member1904 !== undefined) {
            const O = (S.member1904.length / 2) | 0;
            for (let Q = 0; Q < O; Q++) {
                var P = S.member1904[Q * 2 + 0] * 12;
                var R = S.member1904[Q * 2 + 1] * 12;
                for (var Y = 0; Y < 12; Y++) {
                    var M = W[P + Y];
                    N[R + Y] = M + (ac[P + Y] - M) * ae;
                }
            }
        } else {
            for (let ab = 0; ab < V; ab++) {
                if (S[ab] === undefined) {
                    continue;
                }
                if (ab >= U) {
                    W = AnimationConstants.boneMatrixBuffer;
                    T = AnimationConstants.member382;
                }
                if (ab >= Z) {
                    ac = AnimationConstants.boneMatrixBuffer;
                    X = AnimationConstants.member382;
                }
                var R = S[ab] * 12;
                var P = ab * 12;
                if ((T[ab] & AnimationConstants.member376) !== 0 || (X[ab] & AnimationConstants.member375) !== 0) {
                    for (var Y = 0; Y < 12; Y++) {
                        N[R + Y] = W[P + Y];
                    }
                } else {
                    for (var Y = 0; Y < 12; Y++) {
                        var M = W[P + Y];
                        N[R + Y] = M + (ac[P + Y] - M) * ae;
                    }
                }
            }
        }
    }
    member1972(ab, ae, Q, N, Y) {
        const U = Q.length;
        let V = this.member1957;
        let S = this.member1960;
        if (V === null) {
            V = AnimationConstants.boneMatrixBuffer;
        }
        if (S === null) {
            S = AnimationConstants.member382;
        }
        const T = V.length / 12;
        let ac = ab.member1733();
        let W = ab.member1967();
        if (ac === null) {
            ac = AnimationConstants.boneMatrixBuffer;
        }
        if (W === null) {
            W = AnimationConstants.member382;
        }
        const aa = ac.length / 12;
        for (let ad = 0; ad < U; ad++) {
            if (Q[ad] === undefined) {
                continue;
            }
            if (ad >= T) {
                V = AnimationConstants.boneMatrixBuffer;
                S = AnimationConstants.member382;
            }
            if (ad >= aa) {
                ac = AnimationConstants.boneMatrixBuffer;
                W = AnimationConstants.member382;
            }
            const P = Q[ad] * 12;
            const Z = Y[ad];
            const R = 1 - Z;
            const O = ad * 12;
            if ((S[ad] & AnimationConstants.member376) !== 0 || (W[ad] & AnimationConstants.member375) !== 0) {
                for (var X = 0; X < 12; X++) {
                    N[P + X] = N[P + X] * R + V[O + X] * Z;
                }
            } else {
                for (var X = 0; X < 12; X++) {
                    const M = V[O + X];
                    N[P + X] = N[P + X] * R + (M + (ac[O + X] - M) * ae) * Z;
                }
            }
        }
    }
}
var s = function (ae, ag) {
    let af;
    if (ae !== undefined) {
        af = ae.member1733();
    }
    for (let Z = 0; Z < this.member1957.length; Z++) {
        const N = this.member1957[Z].member1974;
        let Q = N;
        if (af !== undefined) {
            Q = af[Z].member1974;
        }
        const W = new Float32Array(3);
        vec3.lerp(N, Q, ag, W);
        const ac = this.member1957[Z].member1975;
        let ab = ac;
        if (af !== undefined) {
            ab = af[Z].member1975;
        }
        const Y = quat4.dot(ac, ab);
        var P;
        if (Y < 0) {
            P = quat4.create();
            quat4.negate(ab, P);
        } else {
            P = ab;
        }
        const M = quat4.create();
        quat4.slerp(ac, P, ag, M);
        const V = this.member1957[Z].member1976;
        let ad = V;
        if (af !== undefined) {
            ad = af[Z].member1976;
        }
        const R = new Float32Array(3);
        vec3.lerp(V, ad, ag, R);
        const O = mat4.identity();
        mat4.fromRotationTranslation(M, W, O);
        mat4.multiply(this.member1957[Z].member1977, O, O);
        const S = this.member1957[Z].member1978;
        var aa;
        if (S !== -1) {
            const T = this.member1957[S];
            aa = T.member1979;
            if (aa === undefined) {
                throw new Error('1347 ');
            }
        } else {
            aa = mat4.identity();
        }
        const X = mat4.identity();
        mat4.multiply(aa, O, X);
        this.member1957[Z].member1979 = X;
        const U = mat4.identity();
        mat4.multiply(X, this.member1957[Z].member1980, U);
        this.member1957[Z].member1981 = U;
    }
};
var x = function (packet, P) {
    this.member1955 = o;
    this.member1957 = new Array(P.member1982());
    P.member1983();
    this.member1956 = packet.gSmart1or2();
    const O = packet.gSmart1or2();
    let R = -1;
    if (O > 0) {
        R = packet.gSmart1or2();
    }
    let Q = 0;
    for (let M = 0; M < this.member1957.length; M++) {
        if (M === R) {
            H.call(this, P, M, packet);
            Q++;
            if (Q < O) {
                R = packet.gSmart1or2();
            } else {
                R = -1;
            }
        } else {
            e.call(this, P, M);
        }
    }
};
var H = function (O, M, packet) {
    const R = packet.gSmart1or2();
    const U = new Float32Array(3);
    const P = new Float32Array(3);
    const N = new Float32Array(3);
    N[0] = N[1] = N[2] = 1;
    if ((R & d) !== 0) {
        U[0] = packet.gSmart1or2s();
    }
    if ((R & b) !== 0) {
        U[1] = packet.gSmart1or2s();
    }
    if ((R & L) !== 0) {
        U[2] = packet.gSmart1or2s();
    }
    if ((R & F) !== 0) {
        P[0] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((R & D) !== 0) {
        P[1] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((R & C) !== 0) {
        P[2] = packet.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((R & a) !== 0) {
        N[0] = packet.gSmart1or2s() / 4095;
    }
    if ((R & K) !== 0) {
        N[1] = packet.gSmart1or2s() / 4095;
    }
    if ((R & I) !== 0) {
        N[2] = packet.gSmart1or2s() / 4095;
    }
    const Q = O.member1984(M);
    const S = quat4.create();
    quat4.fromAngleAxis(n, P[0], S);
    quat4.fromAngleAxis(c, P[1], m);
    quat4.fromAngleAxis(y, P[2], q);
    quat4.multiply(S, m);
    quat4.multiply(S, q);
    quat4.normalize(S);
    this.member1957[M] = v(Q, U, S, N);
};
var e = function (O, N) {
    const M = O.member1984(N);
    this.member1957[N] = v(M, J, t, j);
};
var v = function (Q, P, T, S) {
    const N = Q.getParent();
    let O = -1;
    if (N !== undefined) {
        O = N.member1722();
    }
    const R = Q.member1986();
    const M = mat4.identity();
    mat4.inverse(R, M);
    return {
        member1978: O,
        member1977: Q.member1987(),
        member1988: R,
        member1980: M,
        member1974: P,
        member1975: T,
        member1976: S
    };
};
const h = function (N, M, P, R) {
    const transformLabels = N.getTransformLabels(M);
    if (transformLabels !== undefined) {
        for (let O = 0; O < transformLabels.length; O++) {
            const S = transformLabels[O];
            if (
                P === AnimTransformType.TRANSLATE ||
                P === AnimTransformType.ROTATE$0 ||
                P === AnimTransformType.SCALE ||
                P === AnimTransformType.ORIGIN
            ) {
                if (S > R.member1989) {
                    R.member1989 = S;
                }
            } else if (P === AnimTransformType.TRANSPARENCY || P === AnimTransformType.COLOUR) {
                if (S > R.member1831) {
                    R.member1831 = S;
                }
            } else if (
                P === AnimTransformType.BILLBOARD_TRANSLATE ||
                P === AnimTransformType.BILLBOARD_ROTATE ||
                P === AnimTransformType.BILLBOARD_SCALE
            ) {
                if (S > R.member1990) {
                    R.member1990 = S;
                }
            }
        }
    }
};
var g = function (X, ac, af) {
    this.member1955 = r;
    this.member1956 = ac;
    if (X === undefined) {
        return;
    }
    const base = X.getBase();
    const transformCount = X.getTransformCount();
    let T = -1,
        Q = -1,
        P = -1;
    const O = {
        member1989: 0,
        member1831: 0,
        member1990: 0
    };
    for (var Z = 0; Z < transformCount; Z++) {
        var N = X.getTransformIndex(Z);
        var S = X.getTransformParentOrigin(Z);
        var M = base.getTransformType(N);
        h(base, N, M, O);
        if (S !== -1) {
            h(base, S, AnimTransformType.ORIGIN, O);
        }
    }
    T = O.member1989;
    Q = O.member1831;
    P = O.member1990;
    if (T >= 0) {
        this.member1957 = new Float32Array(12 * (T + 1));
        for (var ak = 0; ak <= T; ak++) {
            this.member1957[ak * 12] = 1;
            this.member1957[ak * 12 + 4] = 1;
            this.member1957[ak * 12 + 8] = 1;
        }
    }
    if (Q >= 0) {
        this.member1958 = new Float32Array(4 * (Q + 1));
    }
    if (P >= 0) {
        this.member1959 = new Float32Array(AnimationConstants.member366 * (P + 1));
        for (var ak = 0; ak <= P; ak++) {
            this.member1959[ak * AnimationConstants.member366 + 2] = 1;
            this.member1959[ak * AnimationConstants.member366 + 3] = 1;
        }
    }
    vec3.identity(u);
    vec3.identity(G);
    mat4.identity(k);
    vec3.identity(B);
    for (var Z = 0; Z < transformCount; Z++) {
        var N = X.getTransformIndex(Z);
        var S = X.getTransformParentOrigin(Z);
        var M = base.getTransformType(N);
        const transformLabels = base.getTransformLabels(N);
        B[0] = X.getTransformX(Z);
        B[1] = X.getTransformY(Z);
        B[2] = X.getTransformZ(Z);
        const transformTweenFlags = X.getTransformTweenFlags(Z);
        let ai = 0;
        if ((transformTweenFlags & 1) === 1) {
            ai |= AnimationConstants.member375;
        }
        if ((transformTweenFlags & 2) === 2) {
            ai |= AnimationConstants.member376;
        }
        if (M === AnimTransformType.ORIGIN || S !== -1) {
            let Y = N;
            if (S !== -1) {
                Y = S;
            }
            const ab = base.getTransformLabels(Y);
            u[0] = u[1] = u[2] = 0;
            let W = 0;
            if (ab !== undefined && af.member1991() && this.member1957 !== null) {
                for (var V = 0; V < ab.length; V++) {
                    const ad = ab[V];
                    const ag = af.member1992(ad);
                    if (ag !== undefined) {
                        for (let U = 0; U < ag.length; U++) {
                            mat4.member343(this.member1957, af.member1993(ag[U], A), E, ad * 12);
                            u[0] += E[0];
                            u[1] += E[1];
                            u[2] += E[2];
                            W++;
                        }
                    }
                }
            }
            if (W > 0) {
                u[0] /= W;
                u[1] /= W;
                u[2] /= W;
            }
            if (M === AnimTransformType.ORIGIN) {
                vec3.add(u, B);
            }
            vec3.negate(u, G);
        }
        if (M !== AnimTransformType.ORIGIN) {
            if (M === AnimTransformType.ROTATE$0) {
                B[0] = ((B[0] & 16383) / 16384) * (Math.PI * 2);
                B[1] = ((B[1] & 16383) / 16384) * (Math.PI * 2);
                B[2] = ((B[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (M === AnimTransformType.SCALE || M === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(B, 1 / 128);
            }
            if (transformLabels !== undefined) {
                for (V = 0; V < transformLabels.length; V++) {
                    const aj = transformLabels[V];
                    if (M === AnimTransformType.TRANSLATE || M === AnimTransformType.ROTATE$0 || M === AnimTransformType.SCALE) {
                        if (this.member1960 === null) {
                            this.member1960 = new Uint8Array(T + 1);
                        }
                        this.member1960[aj] |= ai;
                    } else if (M === AnimTransformType.TRANSPARENCY || M === AnimTransformType.COLOUR) {
                        if (this.member1961 === null) {
                            this.member1961 = new Uint8Array(Q + 1);
                        }
                        this.member1961[aj] |= ai;
                    } else if (
                        M === AnimTransformType.BILLBOARD_TRANSLATE ||
                        M === AnimTransformType.BILLBOARD_ROTATE ||
                        M === AnimTransformType.BILLBOARD_SCALE
                    ) {
                        if (this.member1962 === null) {
                            this.member1962 = new Uint8Array(P + 1);
                        }
                        this.member1962[aj] |= ai;
                    }
                    if (M === AnimTransformType.TRANSLATE) {
                        mat4.translate(z, B, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                    } else if (M === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(y, B[2], m);
                        quat4.fromAngleAxis(n, B[0], q);
                        quat4.multiply(q, m, m);
                        quat4.fromAngleAxis(c, B[1], q);
                        quat4.multiply(q, m, m);
                        mat4.translate(z, G, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                        mat4.fromRotationTranslation(m, u, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                    } else if (M === AnimTransformType.SCALE) {
                        mat4.translate(z, G, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                        mat4.scale(z, B, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                        mat4.translate(z, u, k);
                        mat4.member339(k, this.member1957, this.member1957, aj * 12);
                    } else if (M === AnimTransformType.TRANSPARENCY) {
                        this.member1958[aj * 4 + 3] -= (B[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (M === AnimTransformType.COLOUR) {
                        this.member1958[aj * 4 + 0] += B[0];
                        this.member1958[aj * 4 + 1] += B[1];
                        this.member1958[aj * 4 + 2] += B[2];
                    } else if (M === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.member1959[aj * AnimationConstants.member366 + 0] += B[0];
                        this.member1959[aj * AnimationConstants.member366 + 1] += B[1];
                    } else if (M === AnimTransformType.BILLBOARD_ROTATE) {
                        this.member1959[aj * AnimationConstants.member366 + 4] += B[0];
                    } else if (M === AnimTransformType.BILLBOARD_SCALE) {
                        this.member1959[aj * AnimationConstants.member366 + 2] *= B[0];
                        this.member1959[aj * AnimationConstants.member366 + 3] *= B[1];
                    }
                }
            }
        }
    }
};

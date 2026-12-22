// 858 bootstrap.bte (module 296)
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';
export function SoundInstance(F) {
    const B = {} as {
        member3300: () => any;
        member3636: () => number;
        member3289: (J?: any) => void;
        member3637: (J?: any) => void;
        member3638: () => any;
        member3639: (K?: any, J?: any) => void;
        member3640: () => any;
        member3322: (K?: any, J?: any) => void;
        member3641: (J?: any) => void;
        member3642: () => any;
        setPosition: (J?: any) => void;
        getPosition: () => any;
        setVelocity: (J?: any) => void;
        member3334: (K?: any, J?: any) => void;
        member3643: (J?: any) => void;
        member3644: (J?: any) => void;
        member3645: () => any;
        member3646: (J?: any) => void;
        member3647: () => any;
        getPriority: () => number;
        member3303: (J?: any) => void;
        start: () => void;
        member3299: typeof D;
        member3648: (K?: any) => void;
        member3649: () => void;
        member3650: () => void;
        updateData: () => void;
        member3307: (J?: any, L?: any, K?: any, M?: any) => void;
        member3287: () => boolean;
        member3652: (J?: any, K?: any) => void;
        member3653: () => boolean;
        member3654: () => void;
        member3655: () => void;
    };
    let n = [];
    let z;
    B.member3300 = function () {
        return z;
    };
    let t = SoundInstanceState.member3276;
    B.member3636 = function () {
        return t;
    };
    let q;
    B.member3289 = function (J) {
        q = J;
    };
    let y;
    let e;
    B.member3637 = function (J) {
        e = J;
    };
    B.member3638 = function () {
        return e;
    };
    let g;
    let u;
    B.member3639 = function (K, J) {
        g = K;
        u = J;
    };
    B.member3640 = function () {
        return g;
    };
    let s;
    let k;
    B.member3322 = function (K, J) {
        s = K;
        k = J;
    };
    let c;
    B.member3641 = function (J) {
        c = J;
    };
    B.member3642 = function () {
        return c;
    };
    let C;
    B.setPosition = function (J) {
        C = J;
    };
    B.getPosition = function () {
        return C;
    };
    let G;
    B.setVelocity = function (J) {
        G = J;
    };
    let o;
    let v;
    B.member3334 = function (K, J) {
        o = K;
        v = J;
    };
    let E;
    let I;
    let r;
    let m;
    B.member3643 = function (J) {
        m = J;
    };
    let b;
    B.member3644 = function (J) {
        b = J;
    };
    B.member3645 = function () {
        return b;
    };
    let A;
    B.member3646 = function (J) {
        A = J;
    };
    B.member3647 = function () {
        return A;
    };
    let j = false;
    let i = 3000;
    let h = 0;
    let d = 1;
    B.getPriority = function () {
        let M = -1;
        for (let J = 0; J < n.length; J++) {
            const L = n[J];
            const priority = L.getPriority();
            if (priority > M) {
                M = priority;
            }
        }
        return M;
    };
    B.member3303 = function (J) {
        z = J;
        q = 1;
        y = false;
        e = false;
        g = false;
        u = -1;
        o = 10;
        v = 100;
        m = 1;
        s = undefined;
        k = undefined;
        c = undefined;
        C = undefined;
        G = undefined;
        b = undefined;
        t = SoundInstanceState.member3633;
    };
    const H = function () {
        n = [];
        z = undefined;
        t = SoundInstanceState.member3276;
        q = 1;
        y = false;
        e = undefined;
        g = false;
        u = 0;
        s = undefined;
        k = undefined;
        c = undefined;
        C = undefined;
        G = undefined;
        o = 0;
        v = 0;
        E = 0;
        I = false;
        m = 1;
        b = undefined;
        j = false;
        i = 3000;
        h = 0;
        d = 1;
    };
    B.start = function () {
        y = true;
        if (t >= SoundInstanceState.member3633 && t < SoundInstanceState.member3279) {
            t = SoundInstanceState.member3279;
        }
    };
    const D = function (K?: any) {
        if (K === undefined || K <= 0) {
            for (var J = 0; J < n.length; J++) {
                var L = n[J];
                L.member3299();
            }
            t = SoundInstanceState.member3282;
            y = false;
        } else {
            t = SoundInstanceState.member3634;
            for (var J = 0; J < n.length; J++) {
                var L = n[J];
                L.member3289(0, K);
            }
        }
    };
    B.member3299 = D;
    B.member3648 = function (K) {
        r = K;
        if (K > 0) {
            for (let J = 0; J < n.length; J++) {
                const L = n[J];
                L.member3294();
            }
        }
    };
    B.member3649 = function () {
        if (t >= SoundInstanceState.member3633 && t < SoundInstanceState.member3279) {
            t = SoundInstanceState.member3279;
        }
    };
    B.member3650 = function () {
        if (t !== SoundInstanceState.member3282 && t !== SoundInstanceState.member3283) {
            D();
        }
        H();
        t = SoundInstanceState.member3635;
    };
    B.updateData = function () {
        x();
    };
    B.member3307 = function (J, L, K, M) {
        j = J;
        i = L;
        h = K;
        d = M;
    };
    var x = function () {
        for (var M = 0; M < n.length; M++) {
            var N = n[M];
            if (N.member3305() !== B) {
                n.splice(M, 1);
                --M;
                if (n.length <= 0) {
                    t = SoundInstanceState.member3283;
                }
            }
        }
        if (t === SoundInstanceState.member3634) {
            if (B.member3287() === false) {
                D();
            }
        }
        if (t === SoundInstanceState.member3279) {
            const L = z.member3636();
            if (L === SoundResourceState.member3632) {
                t = SoundInstanceState.member3280;
            }
        }
        if (t === SoundInstanceState.member3280 && y) {
            var N = F.member3347(z.member2776(), B);
            if (N !== undefined) {
                const K = F.member3346().member3275(A);
                const J = z.member3651();
                const O = N.member3288(J ? undefined : z.getData(), J ? z.getData : undefined, K, 1, e, g, u, m);
                if (O === true) {
                    t = SoundInstanceState.member3281;
                    N.member3322(s, k);
                    N.setPosition(C);
                    N.setVelocity(G);
                    N.member3334(o, v);
                    N.member3289(q);
                    N.start();
                    n.push(N);
                    y = false;
                } else {
                    N.destruct();
                }
            }
        }
        for (var M = 0; M < n.length; M++) {
            var N = n[M];
            N.member3307(j, i, h, d);
            if (N.member1999() || N.member3304()) {
                t = SoundInstanceState.member3283;
                y = false;
                N.destruct();
                n.splice(M, 1);
                --M;
            }
        }
    };
    B.member3287 = function () {
        for (let J = 0; J < n.length; J++) {
            const K = n[J];
            if (K.member3287()) {
                return true;
            }
        }
        return false;
    };
    B.member3652 = function (J, K) {
        I = K;
        E = J;
    };
    B.member3653 = function () {
        I = false;
        return E !== 0;
    };
    B.member3654 = function () {
        if (E > -1 && !I) {
            E--;
        }
        if (E === 0) {
            this.start();
        }
    };
    B.member3655 = function () {
        if (r > -1) {
            r--;
        }
        if (r === 0) {
            for (let J = 0; J < n.length; J++) {
                const K = n[J];
                K.member3296();
            }
        }
    };
    return B;
}

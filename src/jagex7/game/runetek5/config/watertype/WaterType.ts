// 858 bootstrap.cx (module 744)
export function WaterType(h) {
    const WaterType = {} as {
        member4565: () => number;
        member4566: () => number;
        member4567: () => number;
        member4568: () => number;
        member4569: () => number;
        member4570: () => number;
        member4571: () => number;
        member4574: () => number;
        member4575: () => number;
        member4576: () => number;
        member4572: () => number;
        member4573: () => number;
        member4561: () => number;
        member4562: () => number;
        member4563: () => number;
        member4564: () => number;
        member4560: () => number;
        member4558: () => number;
        member4559: () => number;
        member4548: () => number;
        member4549: () => number;
        member4550: () => number;
        member4551: () => number;
        member4552: () => number;
        member4547: () => number;
        member4553: () => number;
        member4554: () => number;
        member4555: () => number;
        member4556: () => number;
        member1413: () => number[];
        member4557: () => number;
        serialize: typeof P;
        decode: typeof b;
    };
    let myList;
    let myID = -1;
    if (h.myID !== undefined && h.myList !== undefined) {
        myID = h.myID;
        myList = h.myList;
    } else {
        throw new Error('1706 ');
    }
    let O = -1,
        N = -1;
    WaterType.member4565 = function () {
        return O;
    };
    WaterType.member4566 = function () {
        return N;
    };
    let L = 1;
    WaterType.member4567 = function () {
        return L;
    };
    let K = -1,
        J = -1;
    WaterType.member4568 = function () {
        return K;
    };
    WaterType.member4569 = function () {
        return J;
    };
    let H = 1;
    WaterType.member4570 = function () {
        return H;
    };
    let G = 0;
    WaterType.member4571 = function () {
        return G;
    };
    let M = -1;
    WaterType.member4574 = function () {
        return M;
    };
    let e = 1;
    WaterType.member4575 = function () {
        return e;
    };
    let d = 0;
    WaterType.member4576 = function () {
        return d;
    };
    let F = -1;
    WaterType.member4572 = function () {
        return F;
    };
    let g = 1;
    WaterType.member4573 = function () {
        return g;
    };
    let o = 0.7;
    WaterType.member4561 = function () {
        return o;
    };
    let n = 0.9;
    WaterType.member4562 = function () {
        return n;
    };
    let k = 0.9;
    WaterType.member4563 = function () {
        return k;
    };
    let j = 0.17;
    WaterType.member4564 = function () {
        return j;
    };
    let E = 16777215;
    WaterType.member4560 = function () {
        return E;
    };
    let D = 0,
        y = 0;
    WaterType.member4558 = function () {
        return D;
    };
    WaterType.member4559 = function () {
        return y;
    };
    let B = 0;
    WaterType.member4548 = function () {
        return B;
    };
    let A = 1;
    WaterType.member4549 = function () {
        return A;
    };
    let z = 0;
    WaterType.member4550 = function () {
        return z;
    };
    let x = 128;
    WaterType.member4551 = function () {
        return x;
    };
    let v = 256;
    WaterType.member4552 = function () {
        return v;
    };
    let C = 1365822685;
    WaterType.member4547 = function () {
        return C;
    };
    let u = 32;
    WaterType.member4553 = function () {
        return u;
    };
    let t = 4294967043;
    WaterType.member4554 = function () {
        return t;
    };
    let s = 0;
    WaterType.member4555 = function () {
        return s;
    };
    let r = 0.5;
    WaterType.member4556 = function () {
        return r;
    };
    let i = [0, 0, 0];
    WaterType.member1413 = function () {
        return i;
    };
    let q = 800;
    WaterType.member4557 = function () {
        return q;
    };
    const P = function () {
        return {
            myID,
            member10134: O,
            member10135: N,
            member10136: L,
            member10137: K,
            member10138: J,
            member10139: H,
            member10140: G,
            member10141: F,
            member2272: g,
            member2295: o,
            member2299: n,
            member2293: k,
            member2296: j,
            member10142: E,
            member10143: D,
            member10144: y,
            member2281: B,
            member2290: A,
            member2283: z,
            member2282: x,
            member2291: v,
            member1591: C,
            member2292: u,
            member2246: t,
            member2279: s,
            member2294: r,
            member1372: i,
            member1928: q
        };
    };
    WaterType.serialize = P;
    const b = function (packet) {
        while (true) {
            const Q = packet.g1();
            if (Q === undefined) {
                throw new Error('1707 ');
                break;
            }
            if (Q === 0) {
                break;
            }
            m(packet, Q);
        }
    };
    WaterType.decode = b;
    var m = function (packet, opcode) {
        if (opcode === 1) {
            O = packet.g2();
        } else if (opcode === 2) {
            L = packet.g2() / 256;
        } else if (opcode === 3) {
            K = packet.g2();
        } else if (opcode === 4) {
            H = packet.g2() / 256;
        } else if (opcode === 5) {
            o = packet.g2() / 256;
        } else if (opcode === 6) {
            E = packet.g3();
        } else if (opcode === 7) {
            D = packet.g2();
            y = packet.g2();
        } else if (opcode === 8) {
            B = packet.g2();
        } else if (opcode === 9) {
            F = packet.g2();
        } else if (opcode === 10) {
            g = packet.g2() / 256;
        } else if (opcode === 11) {
            z = packet.g2();
        } else if (opcode === 12) {
            C = packet.g4();
        } else if (opcode === 13) {
            x = packet.g2();
        } else if (opcode === 14) {
            u = packet.g2();
        } else if (opcode === 15) {
            t = packet.g4();
        } else if (opcode === 16) {
            A = packet.g2();
        } else if (opcode === 17) {
            v = packet.g2();
        } else if (opcode === 18) {
            n = packet.g1() / 32;
        } else if (opcode === 19) {
            k = packet.g1() / 32;
        } else if (opcode === 20) {
            j = packet.g2() / 256;
        } else if (opcode === 21) {
            G = packet.g2();
        } else if (opcode === 22) {
            M = packet.g2();
        } else if (opcode === 23) {
            e = packet.g1();
        } else if (opcode === 24) {
            d = packet.g1() / 100;
        } else if (opcode === 25) {
            r = packet.g2() / 256;
        } else if (opcode === 26) {
            i = [packet.g2() / 256, packet.g2() / 256, packet.g2() / 256];
        } else if (opcode === 27) {
            q = packet.g2();
        } else if (opcode === 28) {
            s = packet.g2s();
        } else if (opcode === 29) {
            N = packet.g2();
        } else if (opcode === 30) {
            J = packet.g2();
        }
    };
    h = undefined;
    return WaterType;
}

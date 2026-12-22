// 858 bootstrap.mq (module 686)
import { GameShell } from '../../../framework/baseapp/GameShell';
import { vec3 } from '../../../glMatrix/vec3';
const e = 1 << 0;
const g = 1 << 1;
const r = 1 << 2;
const j = 1 << 3;
const b = 1 << 4;
const m = 1 << 5;
const q = 1 << 6;
const i = 1 << 7;
const d = 1 << 8;
const o = 1 << 9;
const a = 1 << 10;
const c = 1 << 11;
const n = 1 << 12;
const k = 1 << 13;
const h = 1 << 14;
export const EnvironmentOverride = function (packet) {
    const F = {} as {
        member1014: () => number;
        member3214: () => number;
        member3191: () => number;
        member3192: () => number;
        getSunDir: () => any;
        member3215: () => number;
        member3194: () => number;
        member3216: () => number;
        member3196: () => number;
        member3197: () => number;
        member3217: () => number;
        member3218: () => number;
        member3219: (M?: any) => number;
        member3220: (M?: any) => number;
        member9809: () => number;
        member3213: () => boolean;
    };
    let C = -1;
    let y = -1;
    let x = -1;
    let z = -1;
    let v;
    let G = -1;
    let s = -1;
    let B = -1;
    let H = -1;
    let A = -1;
    let J = -1;
    let L = -1;
    const E = [-1, -1, -1];
    const t = [0, 0, 0];
    let D = -1;
    F.member1014 = function () {
        return C;
    };
    F.member3214 = function () {
        return y;
    };
    F.member3191 = function () {
        return x;
    };
    F.member3192 = function () {
        return z;
    };
    F.getSunDir = function () {
        return v;
    };
    F.member3215 = function () {
        return G;
    };
    F.member3194 = function () {
        return s;
    };
    F.member3216 = function () {
        return B;
    };
    F.member3196 = function () {
        return H;
    };
    F.member3197 = function () {
        return A;
    };
    F.member3217 = function () {
        return J;
    };
    F.member3218 = function () {
        return L;
    };
    F.member3219 = function (M) {
        return E[M];
    };
    F.member3220 = function (M) {
        return t[M];
    };
    F.member9809 = function () {
        return D;
    };
    let K = true;
    F.member3213 = function () {
        return K;
    };
    if (packet !== undefined) {
        const u = packet.g2();
        if (u === 0) {
            D = packet.g2() / GameShell.member3541;
            K = false;
        } else {
            if ((u & e) !== 0) {
                C = packet.g4();
            }
            if ((u & g) !== 0) {
                y = packet.gFloat();
            }
            if ((u & r) !== 0) {
                x = packet.gFloat();
            }
            if ((u & j) !== 0) {
                z = packet.gFloat();
            }
            if ((u & b) !== 0) {
                v = vec3.member321(packet);
            }
            if ((u & m) !== 0) {
                G = packet.g4();
            }
            if ((u & q) !== 0) {
                s = packet.g2();
            }
            if ((u & i) !== 0) {
                B = packet.g2();
            }
            if ((u & d) !== 0) {
                H = packet.gFloat();
            }
            if ((u & o) !== 0) {
                A = packet.gFloat();
            }
            if ((u & a) !== 0) {
                J = packet.gFloat();
            }
            if ((u & c) !== 0) {
                L = packet.g2();
                packet.g2s();
                packet.g2s();
                packet.g2s();
                packet.g2();
            }
            if ((u & n) !== 0) {
                E[0] = packet.g2();
                t[0] = packet.gFloat();
            }
            if ((u & k) !== 0) {
                E[1] = packet.g2();
                t[1] = packet.gFloat();
            }
            if ((u & h) !== 0) {
                E[2] = packet.g2();
                t[2] = packet.gFloat();
            }
            D = packet.g2() / GameShell.member3541;
        }
    } else {
        throw new Error('1190 ');
    }
    return F;
};

// 858 bootstrap.xu (module 257)
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { vec3 } from '../../../glMatrix/vec3';
export function MapEnvironmentSettings(g) {
    const u = {} as {
        member1471: () => number;
        getSunDir: () => any;
        member3190: () => number;
        member3191: () => number;
        member3192: () => number;
        member3193: () => number;
        member3194: () => number;
        member3195: () => number;
        member3196: () => number;
        member3197: () => number;
        member3198: () => number;
        member3199: (B?: any) => void;
        member3200: (D?: any, E?: any) => any;
        member3203: () => boolean;
        member3204: () => number;
        member3205: () => number;
        member3206: () => number;
        member3207: () => number;
        member3208: () => number;
        member3209: () => number[];
        member3210: () => number[];
        member1403: () => any;
        member3211: (E?: any, C?: any) => any;
        member3212: (C?: any) => void;
        equals: (C?: any) => boolean;
        member3221: (B?: any) => void;
    };
    let k = 4294967295;
    u.member1471 = function () {
        return k;
    };
    let sunDir = new Float32Array([-50, 60, -60]);
    u.getSunDir = function () {
        return sunDir;
    };
    let a = 1.1523438;
    u.member3190 = function () {
        return a;
    };
    let h = 0.69921875;
    u.member3191 = function () {
        return h;
    };
    let n = 1.2;
    u.member3192 = function () {
        return n;
    };
    let d = 3368069375;
    u.member3193 = function () {
        return d;
    };
    let b = 0;
    u.member3194 = function () {
        return b;
    };
    let A = 0;
    u.member3195 = function () {
        return A;
    };
    let y = 0;
    u.member3196 = function () {
        return y;
    };
    let q = 0;
    u.member3197 = function () {
        return q;
    };
    let s = -1;
    u.member3198 = function () {
        return s;
    };
    u.member3199 = function (B) {
        s = B;
        configType = null;
    };
    let configType = null;
    u.member3200 = function (D, E) {
        if (s === -1) {
            return undefined;
        }
        if (configType === null) {
            configType = D.getConfigType(Js5ConfigGroup.SKYBOXTYPE.groupId, s);
        }
        if (configType === null) {
            return null;
        }
        const C = configType.member3202();
        if (C === undefined) {
            return undefined;
        }
        const cubemapTexture = TextureManager.getCubemapTexture(C);
        if (cubemapTexture !== null && cubemapTexture !== undefined) {
            cubemapTexture.uploadState();
        }
        return cubemapTexture;
    };
    let j = false;
    u.member3203 = function () {
        return j;
    };
    const r = 1;
    u.member3204 = function () {
        return r;
    };
    const i = 0,
        m = 1,
        v = 0,
        x = 1;
    u.member3205 = function () {
        return i;
    };
    u.member3206 = function () {
        return m;
    };
    u.member3207 = function () {
        return v;
    };
    u.member3208 = function () {
        return x;
    };
    let t = [-1, -1, -1];
    let c = [0, 0, 0];
    u.member3209 = function () {
        return t;
    };
    u.member3210 = function () {
        return c;
    };
    let o = undefined;
    u.member1403 = function () {
        return o;
    };
    u.member3211 = function (E, C) {
        if (o === undefined && C === undefined) {
            return undefined;
        }
        let D = C;
        if (o !== undefined) {
            D = o;
        }
        const cubemapTexture = TextureManager.getCubemapTexture(D);
        if (cubemapTexture !== null && cubemapTexture !== undefined) {
            cubemapTexture.uploadState();
        }
        return cubemapTexture;
    };
    u.member3212 = function (C) {
        if (!C.member3213()) {
            return;
        }
        if (C.member1014() !== -1) {
            k = (C.member1014() << 8) | 255;
        }
        if (C.member3214() !== -1) {
            a = C.member3214();
        }
        if (C.member3191() !== -1) {
            h = C.member3191();
        }
        if (C.member3192() !== -1) {
            n = C.member3192();
        }
        if (C.getSunDir() !== undefined) {
            sunDir = vec3.create(C.getSunDir());
        }
        if (C.member3215() !== -1) {
            d = (C.member3215() << 8) | 255;
        }
        if (C.member3194() !== -1) {
            b = C.member3194();
        }
        if (C.member3216() !== -1) {
            o = C.member3216();
        }
        if (C.member3196() !== -1) {
            y = C.member3196();
        }
        if (C.member3197() !== -1) {
            q = C.member3197();
        }
        if (C.member3217() !== -1) {
            A = C.member3217();
        }
        if (C.member3218() !== -1) {
            s = C.member3218();
        }
        for (let B = 0; B < t.length; B++) {
            if (C.member3219(B) !== -1) {
                t[B] = C.member3219(B);
                c[B] = C.member3220(B);
            }
        }
    };
    u.equals = function (C) {
        if (C === undefined || C === null) {
            return false;
        }
        if (k !== C.member1471()) {
            return false;
        }
        const E = C.getSunDir();
        if (sunDir[0] !== E[0] || sunDir[1] !== E[1] || sunDir[2] !== E[2]) {
            return false;
        }
        if (a !== C.member3190()) {
            return false;
        }
        if (h !== C.member3191()) {
            return false;
        }
        if (n !== C.member3192()) {
            return false;
        }
        if (d !== C.member3193()) {
            return false;
        }
        if (b !== C.member3194()) {
            return false;
        }
        if (A !== C.member3195()) {
            return false;
        }
        if (y !== C.member3196()) {
            return false;
        }
        if (q !== C.member3197()) {
            return false;
        }
        if (s !== C.member3198()) {
            return false;
        }
        if (o !== C.member1403()) {
            return false;
        }
        if (j !== C.member3203()) {
            return false;
        }
        const F = C.member3209();
        const D = C.member3210();
        for (let B = 0; B < t.length; B++) {
            if (t[B] !== F[B] || c[B] !== D[B]) {
                return false;
            }
        }
        return true;
    };
    u.member3221 = function (B) {
        k = B.member1471();
        sunDir = new Float32Array(B.getSunDir());
        a = B.member3190();
        h = B.member3191();
        n = B.member3192();
        d = B.member3193();
        b = B.member3194();
        A = B.member3195();
        y = B.member3196();
        q = B.member3197();
        s = B.member3198();
        o = B.member1403();
        j = B.member3203();
        t = B.member3209().slice(0);
        c = B.member3210().slice(0);
    };
    if (g.data !== undefined) {
        k = (g.data.g4() << 8) | 255;
        sunDir = new Float32Array([g.data.g2s(), -g.data.g2s(), g.data.g2s()]);
        a = g.data.g2() / 256;
        h = g.data.g2() / 256;
        n = g.data.g2() / 256;
        d = (g.data.g4() << 8) | 255;
        b = g.data.g2() * 4;
        A = g.data.gFloat();
        y = g.data.gFloat();
        q = g.data.gFloat();
        s = g.data.g2s();
        if (g.data.getPos() !== g.data.getSize()) {
            o = g.data.g2s();
            if (o === -1) {
                o = undefined;
            }
        }
        j = g.data.g1() === 1 ? true : false;
        t[0] = g.data.g2s();
        c[0] = g.data.gFloat();
    } else if (g.member3222 !== undefined) {
    } else {
        throw new Error('1054 ');
    }
    g = undefined;
    return u;
}

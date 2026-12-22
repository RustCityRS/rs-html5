// 858 f.dky, g.eru, bootstrap.bkc (module 185)
import { IndexedList } from '../../../datastructure/IndexedList';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';
import { ParticleEffectorTemplate } from './ParticleEffectorTemplate';
import { Particle } from './Particle';
import { MaterialManager } from '../materials/MaterialManager';
import { ParticleConstants } from './ParticleConstants';
export class ParticleManager {
    declare static member2045: number;
    static member2039() {
        return d;
    }
    static member2046() {
        return g;
    }
    static init(client) {
        if (client.js5ResourceProvider !== undefined) {
            js5ResourceProvider = client.js5ResourceProvider;
            j = client.configParticleJs5;
            h = client.member2048;
            e = client.member2049;
            t = ParticleRawLoader;
            t.init(js5ResourceProvider, j, h, e);
        } else {
            d = client.member2050;
            c = client.member2051;
            b = client.member2052;
            for (var v = 0; v < c; v++) {
                if (b[v] !== undefined) {
                    b[v] = new ParticleEmitterTemplate({
                        member680: b[v]
                    });
                }
            }
            a = client.member2053;
            s = client.member2054;
            for (var v = 0; v < a; v++) {
                if (s[v] !== undefined) {
                    s[v] = ParticleEffectorTemplate({
                        member680: s[v]
                    });
                }
            }
        }
    }
    static serialize() {
        const y = new Array(c);
        const x = new Array(a);
        for (var v = 0; v < c; v++) {
            if (b[v] !== undefined) {
                y[v] = b[v].serialize();
            }
        }
        for (var v = 0; v < a; v++) {
            if (s[v] !== undefined) {
                x[v] = s[v].serialize();
            }
        }
        return {
            member2050: d,
            member2051: c,
            member2052: y,
            member2053: a,
            member2054: x
        };
    }
    static member2055() {
        return b !== null && s !== null;
    }
    static member2030(v) {
        if (b === null) {
            throw new Error('1331 ');
        }
        return b[v];
    }
    static member2056(v) {
        if (s === null) {
            throw new Error('1332 ');
        }
        return s[v];
    }
    static member2057(v) {
        m.member2038(v);
    }
    static member2058(v) {
        m.removeItem(v);
    }
    static member2059(v) {
        return k[v];
    }
    static member2060() {
        if (g > 0) {
            const v = r[--g];
            return k[v];
        } else {
            if (u === i) {
                return undefined;
            }
            const x = u++;
            const y = (k[x] = new Particle(x));
            return y;
        }
    }
    static member2061(v) {
        r[g++] = v.getID();
    }
    static mainLogic() {
        q = 0;
        d = 0;
        for (let D = m.getFirst(); D !== undefined; D = m.getNext()) {
            D.mainLogic();
            q += D.member2062();
            d += D.member2039();
        }
        if (b === null) {
            const I = t.service() && MaterialManager.hasMaterials();
            if (I) {
                c = t.member2040();
                d = t.member2039();
                const B = t.member2041();
                b = new Array(c);
                for (var aa = 0; aa < c; aa++) {
                    const K = B[aa];
                    if (K !== undefined) {
                        const Y = K.member1767();
                        let J = ((Y << 8) & 4294967040) | ((Y >> 24) & 255);
                        const Z = K.member1768();
                        let H = ((Z << 8) & 4294967040) | ((Z >> 24) & 255);
                        if ((J & 255) === 0 && (H & 255) === 0) {
                            J |= 255;
                            H |= 255;
                        }
                        const Q = K.member1770();
                        let z = undefined;
                        if (Q !== undefined) {
                            if (Y !== Z || Y !== Q) {
                                z = ((Q << 8) & 4294967040) | ((Q >> 24) & 255);
                            }
                        }
                        const O = (K.member1774() * 50) / 64;
                        const M = (K.member1775() * 50) / 64;
                        const A = K.member1772();
                        const y = K.member1773();
                        const F = K.member698() * 4;
                        const E = K.member699() * 4;
                        let V = K.member696();
                        if (V !== undefined) {
                            V *= 4;
                            if (F === E && F === V) {
                                V = undefined;
                            }
                        }
                        const N = (K.member1763() * 4 * 50) / 1048576;
                        const G = (K.member1764() * 4 * 50) / 1048576;
                        let X = K.member691();
                        if (X !== undefined) {
                            X = (X * 4 * 50) / 1048576;
                            if (N === G && N === X) {
                                X = undefined;
                            }
                        }
                        let L = K.member1766();
                        if (L !== undefined) {
                            L = (L * 4 * 2) / (4096 * 50);
                            if (K.member1765() !== ParticleConstants.member621) {
                                L = (L * 4) / 1024;
                            }
                        }
                        const x = K.member1777() * 50;
                        const v = K.member1778() * 50;
                        let W = undefined;
                        if (X !== undefined) {
                            W = (y * K.member692()) / 100;
                        }
                        let U = undefined;
                        if (V !== undefined) {
                            U = (y * K.member697()) / 100;
                        }
                        let S = undefined;
                        let R = undefined;
                        if (z !== undefined) {
                            S = (y * K.member1771()) / 100;
                            R = (y * K.member704()) / 100;
                        }
                        b[aa] = new ParticleEmitterTemplate({
                            myID: aa,
                            member626: K.member1759(),
                            member627: K.member1760(),
                            member628: K.member1761(),
                            member629: K.member1762(),
                            member630: O,
                            member631: M,
                            member632: K.member688(),
                            member633: A,
                            member634: y,
                            member635: N,
                            member636: G,
                            member637: X,
                            member638: W,
                            member639: K.member1765(),
                            member640: L,
                            member641: F,
                            member642: E,
                            member643: V,
                            member644: U,
                            member645: J,
                            member646: H,
                            member647: K.member1769(),
                            member648: z,
                            member649: S,
                            member650: R,
                            textureID: K.getMaterial(),
                            member652: K.member1776(),
                            member653: K.member1782(),
                            member654: K.member1783(),
                            member655: x,
                            member656: v,
                            member657: K.member1779(),
                            member658: K.member1780(),
                            member659: K.member1781(),
                            member678: K.member1784()
                        });
                    }
                }
                a = t.member2042();
                const C = t.member2043();
                s = new Array(a);
                for (var aa = 0; aa < a; aa++) {
                    const T = C[aa];
                    if (T !== undefined) {
                        const P = T.member1953();
                        P[0] = (P[0] * 50 * 50 * 0.5) / 1048576;
                        P[1] = -(P[1] * 50 * 50 * 0.5) / 1048576;
                        P[2] = (P[2] * 50 * 50 * 0.5) / 1048576;
                        s[aa] = ParticleEffectorTemplate({
                            myID: aa,
                            member1947: P,
                            member1950: T.member1954()
                        });
                    }
                }
                t.destroy();
                t = null;
            }
        }
    }
}
var js5ResourceProvider;
var j;
var h;
var e;
var t;
var d: any;
var c;
var b = null;
var a;
var s = null;
ParticleManager.member2045 = 4096;
var i = ParticleManager.member2045;
var u = 0;
var k = new Array(i);
var m = new IndexedList();
let q = 0;
var d: any = 0;
var r = new Uint32Array(i);
var g = 0;

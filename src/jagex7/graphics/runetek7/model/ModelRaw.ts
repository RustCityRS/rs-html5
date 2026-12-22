// 858 f.ecm, g.ezy, bootstrap.bse (module 171)
import { HillChange } from './HillChange';
import { vec3 } from '../../../glMatrix/vec3';
import { Packet } from '../../../bytepacking/Packet';
const a = 1;
const b = new Float32Array(3);
export const ModelRaw = function (definition) {
    const model = {} as {
        getVertexCount: () => number;
        member1862: (u?: any) => any;
        member1863: (u?: any) => any;
        member1864: (u?: any) => any;
        member1865: (u?: any) => any;
        member1866: (u?: any) => boolean;
        member1722: (u?: any) => any;
        member1867: (u?: any, aO?: any) => any;
        getFaceCount: () => number;
        member1869: (u?: any, aO?: any) => any;
        member1870: (aO?: any) => any;
        member1871: (u?: any) => any;
        hasFaceMaterials: () => boolean;
        getFaceMaterial: (u?: any) => any;
        member1885: typeof aD;
        member1886: () => number;
        member1887: (u?: any) => any;
        member1888: (u?: any) => boolean;
        member1889: (u?: any) => boolean;
        member1890: (u?: any) => number;
        member1891: () => boolean;
        member1723: (u?: any) => any;
        member1709: () => number;
        member1892: () => number;
    };
    var n = HillChange.member1860;
    let h = 0;
    model.getVertexCount = function () {
        return h;
    };
    let ap = undefined;
    model.member1862 = function (u) {
        return ap[u][0];
    };
    model.member1863 = function (u) {
        return ap[u][1];
    };
    model.member1864 = function (u) {
        return ap[u][2];
    };
    let J = undefined;
    model.member1865 = function (u) {
        if (J === undefined) {
            return 0;
        } else {
            return J[u];
        }
    };
    model.member1866 = function (u) {
        if (J === undefined) {
            return false;
        }
        if ((J[aN[u][0]] & 255) !== 255) {
            return true;
        }
        if ((J[aN[u][1]] & 255) !== 255) {
            return true;
        }
        if ((J[aN[u][2]] & 255) !== 255) {
            return true;
        }
        return false;
    };
    let g = undefined;
    let s = undefined;
    model.member1722 = function (u) {
        if (s === undefined) {
            return undefined;
        } else {
            return s[u];
        }
    };
    model.member1867 = function (u, aO) {
        if (s === undefined) {
            return undefined;
        } else {
            aO[0] = s[aN[u][0]];
            aO[1] = s[aN[u][1]];
            aO[2] = s[aN[u][2]];
            return aO;
        }
    };
    let aw = 0;
    model.getFaceCount = function () {
        return aw;
    };
    var aN: any = undefined;
    model.member1869 = function (u, aO) {
        return aN[u][aO];
    };
    model.member1870 = function (aO) {
        const u = aN[aO][0];
        const aU = aN[aO][1];
        const aT = aN[aO][2];
        const aP = ap[u][0];
        const aQ = ap[u][1];
        const aS = ap[u][2];
        b[0] = aP - ap[aU][0];
        b[1] = aQ - ap[aU][1];
        b[2] = aS - ap[aU][2];
        b[0] = aP - ap[aT][0];
        b[1] = aQ - ap[aT][1];
        b[2] = aS - ap[aT][2];
        const aR = b;
        vec3.cross(aR, b);
        vec3.normalize(aR);
        return aR;
    };
    let ax = undefined;
    model.member1871 = function (u) {
        if (ax === undefined) {
            return undefined;
        } else {
            return {
                u: [g[aN[u][0]][ax[u][0]][0], g[aN[u][1]][ax[u][1]][0], g[aN[u][2]][ax[u][2]][0]],
                v: [g[aN[u][0]][ax[u][0]][1], g[aN[u][1]][ax[u][1]][1], g[aN[u][2]][ax[u][2]][1]]
            };
        }
    };
    let aC = undefined;
    model.hasFaceMaterials = function () {
        return aC !== undefined;
    };
    model.getFaceMaterial = function (u) {
        if (aC !== undefined) {
            return aC[u];
        } else {
            return undefined;
        }
    };
    if (definition.data !== undefined) {
        const y = definition.data;
        const packet = new Packet(undefined, y.getData());
        const aE = new Packet(undefined, y.getData());
        const aB = new Packet(undefined, y.getData());
        const aA = new Packet(undefined, y.getData());
        const az = new Packet(undefined, y.getData());
        const at = new Packet(undefined, y.getData());
        const m = new Packet(undefined, y.getData());
        const X = new Packet(undefined, y.getData());
        var aN: any = new Packet(undefined, y.getData());
        const ao = new Packet(undefined, y.getData());
        const ar = new Packet(undefined, y.getData());
        ap = new Array(0);
        J = new Array(0);
        g = new Array(0);
        s = new Array(0);
        aN = new Array(0);
        ax = new Array(0);
        aC = new Array(0);
        var n = packet.g1();
        if (n !== HillChange.member1860) {
            throw new Error('1570 ' + n);
        }
        const C = packet.g1();
        if (C > a) {
            throw new Error('1571 ' + C);
        }
        const K = packet.g3();
        const aG = packet.g3();
        const q = packet.g3();
        const A = packet.g3();
        const av = packet.g3();
        const v = packet.g3();
        const E = packet.g3();
        const z = packet.g3();
        const F = packet.g3();
        const ah = packet.g3();
        const Y = packet.g1();
        for (let Z = 0; Z < Y; Z++) {
            const af = packet.g2();
            const c = packet.g2();
            const k = packet.g2s();
            aE.setPos(K + packet.gSmart2or4null());
            aB.setPos(aG + packet.gSmart2or4null());
            aA.setPos(q + packet.gSmart2or4null());
            az.setPos(A + packet.gSmart2or4null());
            at.setPos(av + packet.gSmart2or4null());
            X.setPos(v + packet.gSmart2or4null());
            m.setPos(E + packet.gSmart2or4null());
            aN.setPos(z + packet.gSmart2or4null());
            ao.setPos(F + packet.gSmart2or4null());
            ar.setPos(ah + packet.gSmart2or4null());
            const ag = new Float32Array(3);
            let e = 0;
            const aM = new Array(af);
            const ai = new Array(af);
            const aq = new Array(af);
            const r = new Array(af);
            for (var aj = 0; aj < af; aj++) {
                const i = aE.g1();
                let aK = 0;
                if ((i & 1) === 1) {
                    aK = aB.gSmart1or2s();
                }
                let aJ = 0;
                if ((i & 2) === 2) {
                    aJ = aA.gSmart1or2s();
                }
                let aI = 0;
                if ((i & 4) === 4) {
                    aI = az.gSmart1or2s();
                }
                let o = 0;
                if ((i & 8) === 8) {
                    o = at.g4s();
                }
                ag[0] += aK;
                ag[1] += aJ;
                ag[2] += aI;
                e += o;
                aM[aj] = new Float32Array([ag[0], ag[1], ag[2]]);
                ai[aj] = e;
                const an = m.g1();
                aq[aj] = new Array(an);
                for (var H: any = 0; H < an; H++) {
                    let G = 1 - X.g2s() / (32767 / 8);
                    var ak = 1 - X.g2s() / (32767 / 8);
                    aq[aj][H] = new Float32Array([G, ak]);
                }
                r[aj] = -1;
            }
            ap = ap.concat(aM);
            J = J.concat(ai);
            g = g.concat(aq);
            s = s.concat(r);
            const am = new Array(c);
            const j = new Array(c);
            const D = new Array(c);
            let P = 0,
                N = 0,
                M = 0;
            let T = 0,
                Q = 0,
                O = 0;
            let aH = 0;
            for (var d = 0; d < c; d++) {
                const S = ao.g1();
                if (S === 1) {
                    P = aN.gSmart1or2s() + aH;
                    aH = P;
                    T = ar.g1();
                    N = aN.gSmart1or2s() + aH;
                    aH = N;
                    Q = ar.g1();
                    M = aN.gSmart1or2s() + aH;
                    aH = M;
                    O = ar.g1();
                } else if (S === 2) {
                    N = M;
                    M = aN.gSmart1or2s() + aH;
                    aH = M;
                    Q = O;
                    O = ar.g1();
                } else if (S === 3) {
                    P = M;
                    M = aN.gSmart1or2s() + aH;
                    aH = M;
                    T = O;
                    O = ar.g1();
                } else if (S === 4) {
                    let ad = P;
                    P = N;
                    N = ad;
                    M = aN.gSmart1or2s() + aH;
                    aH = M;
                    ad = T;
                    T = Q;
                    Q = ad;
                    O = ar.g1();
                }
                am[d] = [P + h, N + h, M + h];
                D[d] = k;
                j[d] = [T, Q, O];
                for (let au = 0; au < 3; au++) {
                    const ac = am[d][au];
                    const W = j[d][au];
                    var H: any = g[ac][W];
                }
            }
            aN = aN.concat(am);
            aC = aC.concat(D);
            ax = ax.concat(j);
            h += af;
            aw += c;
        }
    } else if (definition.member680 !== undefined) {
    } else if (definition.member1876 !== undefined) {
        for (var aF = 0; aF < definition.member1876.length; aF++) {
            var ab = definition.member1876[aF];
            h += ab.getVertexCount();
            aw += ab.getFaceCount();
        }
        ap = new Array(h);
        J = new Array(h);
        g = new Array(h);
        s = new Array(h);
        aN = new Array(aw);
        ax = new Array(aw);
        aC = new Array(aw);
        let I = 0;
        let ay = 0;
        for (var aF = 0; aF < definition.member1876.length; aF++) {
            var ab = definition.member1876[aF];
            for (var d = 0; d < ab.getFaceCount(); d++) {
                definition.faceVertices[ay] = [ab.faceVertices[d][0] + I, ab.faceVertices[d][1] + I, ab.faceVertices[d][2] + I];
                definition.faceMaterials[ay] = ab.faceMaterials[d];
                definition.faceUVs[ay] = [ab.faceUVs[d][0], ab.faceUVs[d][1], ab.faceUVs[d][2]];
                ay++;
            }
            for (var aj = 0; aj < ab.vertexCount; aj++) {
                definition.vertexPositions[I] = new Float32Array([
                    ab.vertexPositions[aj][0],
                    ab.vertexPositions[aj][1],
                    ab.vertexPositions[aj][2]
                ]);
                definition.vertexRGBAs[I] = ab.vertexRGBAs[aj];
                definition.vertexUVs[I] = new Array(ab.vertexUVs.length);
                for (var H: any = 0; H < ab.vertexUVs[aj].length; H++) {
                    definition.vertexUVs[I][H] = new Float32Array([ab.vertexUVs[aj][H][0], ab.vertexUVs[aj][H][1]]);
                }
                definition.vertexBoneIDs[I] = ab.vertexBoneIDs[aj];
                I++;
            }
        }
    } else if (definition.member1880 !== undefined) {
        const t = definition.member1880.member1881();
        const V = definition.member1880.member1882();
        const B = definition.member1880.member1883();
        const rgba = definition.member1880.getRGBA();
        const x = definition.member1880.member1884();
        const al = new Float32Array([0, 0]);
        const R = [0, 0, 0];
        h = t.length;
        ap = t;
        s = V;
        J = new Array(h);
        g = new Array(h);
        for (var ak = 0; ak < h; ak++) {
            if (x !== undefined) {
                J[ak] = x[ak];
            } else {
                J[ak] = rgba;
            }
            g[ak] = al;
        }
        aw = B.length;
        aN = B;
        ax = new Array(aw);
        aC = new Array(aw);
        for (let L = 0; L < aw; L++) {
            ax[L] = R;
            aC[L] = -1;
        }
    } else {
        throw new Error('1572 ');
    }
    const aD = function (aO) {
        let aP = 0;
        const aS = {} as Record<string, any>;
        const aR = new Array(0);
        if (aC !== undefined) {
            for (let aQ = 0; aQ < aw; aQ++) {
                const u = aC[aQ];
                if (u !== -1) {
                    if (aS[u] === undefined) {
                        aR[aP++] = u;
                        aS[u] = 1;
                    }
                }
            }
        }
        return aR;
    };
    model.member1885 = aD;
    model.member1886 = function () {
        return HillChange.member1860;
    };
    model.member1887 = function (u) {
        return undefined;
    };
    model.member1888 = function (u) {
        return false;
    };
    model.member1889 = function (u) {
        return false;
    };
    model.member1890 = function (u) {
        return 0;
    };
    model.member1891 = function () {
        return false;
    };
    model.member1723 = function (u) {
        return undefined;
    };
    model.member1709 = function () {
        return 0;
    };
    model.member1892 = function () {
        return 0;
    };
    definition = undefined;
    return model;
};

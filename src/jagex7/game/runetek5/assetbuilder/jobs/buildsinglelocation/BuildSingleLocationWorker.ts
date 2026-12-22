// 858 f.ecs (module 199)
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
export function BuildSingleLocationWorker(m) {
    const d = {} as { name: string; member2237: typeof g; member1648: typeof c; service: typeof l };
    let i;
    let angle;
    let e, b;
    let k;
    let a, n;
    let h;
    if (m.request.member2366 !== undefined && m.request.hillchange_mode !== undefined && m.request.hillchange_value !== undefined) {
        i = m.request.member2366;
        a = m.request.hillchange_mode;
        n = m.request.hillchange_value;
        angle = m.request.angle;
        e = m.request.member2242;
        b = m.request.member2243;
        k = m.request.member2370;
        h = m.request.member2371;
        d.name = '';
    } else {
        throw new Error('2064 ');
    }
    const g = function (p, q, o) {};
    d.member2237 = g;
    const c = function (o, p) {};
    d.member1648 = c;
    const l = function (y) {
        const modelRT7 = new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, i);
        let r = undefined;
        if (h !== null && a !== HillChange.member1852) {
            const x = function (H, G) {
                if (angle === 1) {
                    var J = H;
                    H = G;
                    G = -J;
                } else if (angle === 2) {
                    H = -H;
                    G = -G;
                } else if (angle === 3) {
                    var J = H;
                    H = -G;
                    G = J;
                }
                H += e / 2;
                if (H < 0) {
                    H = 0;
                } else if (H >= e) {
                    H = e - 1;
                }
                G += b / 2;
                if (G < 0) {
                    G = 0;
                } else if (G >= b) {
                    G = b - 1;
                }
                const K = 512;
                const B = Math.floor(H / K);
                const I = Math.floor(G / K);
                const D = H & (K - 1);
                const C = G & (K - 1);
                const F = (h.member2372[B][I] * (K - D) + h.member2372[B + 1][I] * D) / K;
                const E = (h.member2372[B][I + 1] * (K - D) + h.member2372[B + 1][I + 1] * D) / K;
                return (F * (K - C) + E * C) / K - k;
            };
            const s = function (H, G) {
                if (h.member2373 === undefined) {
                    return undefined;
                }
                if (angle === 1) {
                    var J = H;
                    H = G;
                    G = -J;
                } else if (angle === 2) {
                    H = -H;
                    G = -G;
                } else if (angle === 3) {
                    var J = H;
                    H = -G;
                    G = J;
                }
                H += e / 2;
                if (H < 0) {
                    H = 0;
                } else if (H >= e) {
                    H = e - 1;
                }
                G += b / 2;
                if (G < 0) {
                    G = 0;
                } else if (G >= b) {
                    G = b - 1;
                }
                const K = 512;
                const B = Math.floor(H / K);
                const I = Math.floor(G / K);
                const D = H & (K - 1);
                const C = G & (K - 1);
                const F = (h.member2373[B][I] * (K - D) + h.member2373[B + 1][I] * D) / K;
                const E = (h.member2373[B][I + 1] * (K - D) + h.member2373[B + 1][I + 1] * D) / K;
                return (F * (K - C) + E * C) / K - k;
            };
            if (a === HillChange.ROTATE$1) {
                const t = (n & 255) * 4;
                const q = ((n >> 8) & 255) * 4;
                const z = ((n >> 16) & 255) << 2;
                const v = ((n >> 24) & 255) << 2;
                r = modelRT7.member2120(t, q, z, v, x);
            } else {
                modelRT7.member1725(a, n, x, s);
            }
        }
        const o = [];
        const u = modelRT7.serialize(false, o);
        const p = {
            member2374: r,
            member2375: u
        };
        if (r !== undefined && r.arrayBuffer !== undefined) {
            o.push(r.arrayBuffer);
        }
        return {
            member1658: p,
            member1659: o
        };
    };
    d.service = l;
    m = undefined;
    return d;
}

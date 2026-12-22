// 858 f.ddn (module 200)
import { WaterPatchRenderer } from '../../../../../graphics/runetek7/water/WaterPatchRenderer';
import { MapConstants } from '../../../../../constants/MapConstants';
export function BuildWaterWorker(l) {
    const d = {} as { name: string; member1648: typeof a; service: typeof k };
    const h = false;
    let b = null;
    let g;
    let i;
    let c;
    let e;
    const j = null;
    if (
        l.request.requestedLod !== undefined &&
        l.request.member1566 !== undefined &&
        l.request.member2376 !== undefined &&
        l.request.tileHeights !== undefined
    ) {
        i = l.request.requestedLod;
        g = l.request.member1566;
        c = l.request.member2376;
        e = l.request.tileHeights;
        d.name = '';
    } else {
        throw new Error('2154 ');
    }
    const a = function (m, n) {
        b[n].setup.textureAtlasesInfo = m;
        b[n].setup.member1647 = false;
    };
    d.member1648 = a;
    const k = function (v, t) {
        if (b === null) {
            const r = g.length;
            b = new Array(r);
            for (var n = 0; n < r; n++) {
                var p: any = (b[n] = {
                    member2240: g[n],
                    setup: {
                        textureAtlasesInfo: null,
                        member1647: false
                    }
                });
                p.setup.member1653 = [
                    p.member2240.member2248,
                    p.member2240.member2249,
                    p.member2240.member2250,
                    p.member2240.member2251,
                    p.member2240.member2253,
                    p.member2240.member2254
                ];
            }
        }
        let u = true;
        for (var n = 0; n < b.length; n++) {
            if (b[n].setup.textureAtlasesInfo === null && b[n].setup.member1653.length > 0) {
                if (!b[n].setup.member1647) {
                    v.member1654(b[n].setup.member1653, t, n);
                    b[n].setup.member1647 = true;
                }
                u = false;
            }
        }
        if (!u) {
            return null;
        }
        const o = new Array(b.length);
        const m = new Array(b.length * 2);
        let q = 0;
        for (var n = 0; n < b.length; n++) {
            var p: any = b[n];
            const waterPatchRenderer = new WaterPatchRenderer({
                textureAtlasesInfo: p.setup.textureAtlasesInfo,
                member2240: p.member2240,
                member2241: function (E, D) {
                    E += p.member2240.origin[0];
                    D += p.member2240.origin[2];
                    const H = Math.floor(MapConstants.TILES_PER_SQUARE / c) * MapConstants.FINE_PER_TILE;
                    let x = Math.floor(E / H) + 1;
                    if (x < 0) {
                        x = 0;
                    }
                    let C = x + 1;
                    if (C >= e.length) {
                        C = e.length - 1;
                        x = e.length - 1;
                    }
                    let G = Math.floor(D / H) + 1;
                    if (G < 0) {
                        G = 0;
                    }
                    let F = G + 1;
                    if (F >= e[x].length) {
                        F = e[x].length - 1;
                        G = e[x].length - 1;
                    }
                    const z = E & (H - 1);
                    const y = D & (H - 1);
                    const B = (e[x][G] * (H - z) + e[C][G] * z) / H;
                    const A = (e[x][F] * (H - z) + e[C][F] * z) / H;
                    return (B * (H - y) + A * y) / H;
                }
            });
            o[n] = {};
            o[n].member2286 = waterPatchRenderer.serialize();
            m[q++] = o[n].member2286.arrayBufferData;
            m[q++] = o[n].member2286.indexBufferData;
        }
        m.length = q;
        return {
            member1658: o,
            member1659: m
        };
    };
    d.service = k;
    l = undefined;
    return d;
}

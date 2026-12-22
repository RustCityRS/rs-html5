// 858 bootstrap.bcp (module 397)
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { StaticPointLight } from '../StaticPointLight';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
export function StaticPointLightLoader(j) {
    const c = {} as { member4636: () => any; member3224: () => boolean; load: typeof i; destroy: typeof k };
    let d, b;
    let g = undefined;
    let e = null;
    c.member4636 = function () {
        return e;
    };
    let h = null;
    if (j.squareX !== undefined && j.squareZ !== undefined) {
        d = j.squareX;
        b = j.squareZ;
        g = j.member1644;
    } else {
        throw new Error('1557 ');
    }
    c.member3224 = function () {
        return e !== null;
    };
    const i = function (G, t, A) {
        let F = 1;
        if (g !== undefined) {
            F = g.squareList.length;
        }
        if (h === null) {
            h = new Array(F);
        }
        let E = true;
        if (g === undefined) {
            h[0] = a(G, d, b);
            if (h[0] === null) {
                E = false;
            }
        } else {
            for (let L = 0; L < g.squareList.length; L++) {
                if (h[L] !== null && h[L] !== undefined) {
                    continue;
                }
                h[L] = a(G, g.squareList[L].squareX, g.squareList[L].squareZ);
                if (h[L] === null) {
                    E = false;
                }
            }
        }
        if (!E) {
            return false;
        }
        if (g === undefined) {
            e = h[0];
        } else {
            e = new Array(0);
            for (let m = 0; m < MapConstants.LEVELS; m++) {
                for (let x = 0; x < MapConstants.ZONES_PER_SQUARE; x++) {
                    for (let u = 0; u < MapConstants.ZONES_PER_SQUARE; u++) {
                        const y = g.clientCompositeZones[m][x][u];
                        if (y !== undefined) {
                            const J = (y.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                            const q = J + MapConstants.FINE_PER_ZONE - 1;
                            const H = (y.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                            const n = H + MapConstants.FINE_PER_ZONE - 1;
                            const D = h[y.squareIndex];
                            for (var v = 0; v < D.length; v++) {
                                var s = D[v];
                                const position = s.getPosition();
                                if (
                                    s.getLevel() === y.level &&
                                    position[0] >= J &&
                                    position[0] <= q &&
                                    position[2] >= H &&
                                    position[2] <= n
                                ) {
                                    const B = position[0] % MapConstants.FINE_PER_ZONE;
                                    const z = position[2] % MapConstants.FINE_PER_ZONE;
                                    const r = RegionRotate.regionRotateFineX(B, z, y.zoneAngle);
                                    const o = RegionRotate.regionRotateFineZ(B, z, y.zoneAngle);
                                    e.push(
                                        new StaticPointLight({
                                            member4629: s,
                                            member4630: new Float32Array([
                                                x * MapConstants.FINE_PER_ZONE + r,
                                                position[1],
                                                u * MapConstants.FINE_PER_ZONE + o
                                            ]),
                                            member4631: m,
                                            zoneAngle: y.zoneAngle
                                        })
                                    );
                                }
                            }
                        }
                    }
                }
            }
        }
        for (var v = 0; v < e.length; v++) {
            var s = e[v];
            const K = d * MapConstants.FINE_PER_SQUARE + s.getPosition()[0];
            const I = b * MapConstants.FINE_PER_SQUARE + s.getPosition()[2];
            s.member4632(A.member4086(s.getLevel(), K, I, true));
        }
        h = null;
        return true;
    };
    c.load = i;
    const k = function () {
        e = null;
        h = null;
    };
    c.destroy = k;
    var a = function (resourceProvider, s, r) {
        const v = s | (r << 7);
        const t = resourceProvider.fileReady(Js5Archive.JS5_MAPS, v, MapFileType.POINTLIGHTS);
        if (t === undefined) {
            return new Array(0);
        } else if (t === false) {
            return null;
        } else {
            const packet = resourceProvider.getFile(Js5Archive.JS5_MAPS, v, MapFileType.POINTLIGHTS, Js5FetchPriority.member841);
            const m = packet.g1();
            const q = new Array(m);
            for (let n = 0; n < m; n++) {
                q[n] = new StaticPointLight({
                    packet: packet
                });
            }
            return q;
        }
    };
    j = undefined;
    return c;
}

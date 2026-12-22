// 858 bootstrap.dg (module 564)
import { SplineMovement } from '../SplineMovement';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { BSplineCubic } from '../spline/BSplineCubic';
export function LookatSpline(q) {
    const b = {} as {
        member8799: (s?: any, t?: any) => void;
        member8800: (t?: any, s?: any) => void;
        ready: () => boolean;
        member8801: () => number;
        update: (u?: any, y?: any, v?: any) => void;
        member6098: (s?: any) => void;
        member6091: (s?: any) => void;
        member6101: () => any;
        member6102: (v?: any, t?: any) => void;
    };
    let j = false;
    const n = [];
    const d = [];
    let m = 0;
    let g = 0;
    let c = 0;
    let k = SplineMovement.member8794;
    const e = [];
    const i = [];
    const h = [];
    b.member8799 = function (s, t) {
        j = true;
        n.push(s);
        if (t !== undefined) {
            d.push(t);
        } else {
            d.push(0);
        }
    };
    const o = function () {
        n.length = 0;
        d.length = 0;
        e.length = 0;
        i.length = 0;
        h.length = 0;
        m = 0;
        g = 0;
        c = 0;
    };
    b.member8800 = function (t, s) {
        if (k !== SplineMovement.member8796) {
            throw new Error('1745 ');
        }
        e.push(t);
        i.push(s);
    };
    b.ready = function () {
        return j && n[0] !== undefined;
    };
    const r = b.ready;
    b.member8801 = function () {
        return g;
    };
    b.update = function (u, y, v) {
        let z = n[0];
        if (d[0] > 0) {
            if (d[0] >= u) {
                d[0] -= u;
                return;
            } else {
                u -= d[0];
                d[0] = 0;
            }
        }
        let worldDistance = z.getWorldDistance();
        if (m >= worldDistance) {
            if (n.length === 1) {
                return;
            }
            if (d[1] >= u) {
                d[1] -= u;
                return;
            } else {
                u -= d[1];
                d[1] = 0;
                n.shift();
                d.shift();
                e.shift();
                i.shift();
                h.shift();
                m = 0;
                g = 0;
                c = 0;
                z = n[0];
                worldDistance = z.getWorldDistance();
            }
        }
        if (k === SplineMovement.member8796) {
            const t = z.member8782();
            while (u > 0) {
                c = SplineMovement.member8797(g, t, e[0], i[0]);
                g += c;
                u--;
            }
            m = z.member8785(g);
            return;
        }
        if (k === SplineMovement.member8794) {
            c = SplineMovement.member8797(m, worldDistance, e[0], i[0], h[0]) * u;
        } else {
            const x = u / GameShell.member3542;
            c = SplineMovement.member8798(m, worldDistance, x, c, y, v);
        }
        m += c;
        if (m > worldDistance) {
            m = worldDistance;
        }
    };
    b.member6098 = function (s) {
        n[0].getWorldPosition(m, s);
    };
    b.member6091 = function (s) {
        n[0].getWorldPosition(m, s);
    };
    b.member6101 = function () {
        return n[0].member8787(m);
    };
    b.member6102 = function (packet, t) {
        o();
        const u = packet.g1();
        for (var s = 0; s < u; s++) {
            n.push(
                BSplineCubic({
                    packet: packet
                })
            );
            d.push(packet.gFloat());
        }
        if (k === SplineMovement.member8794) {
            for (var s = 0; s < u; s++) {
                e.push(packet.gFloat());
                i.push(packet.gFloat());
                h.push(packet.gFloat());
            }
        }
        if (k === SplineMovement.member8796) {
            for (var s = 0; s < u; s++) {
                e.push(packet.gFloat());
                i.push(packet.gFloat());
            }
        }
        j = true;
    };
    if (q !== undefined && q.member8802 !== undefined) {
        k = q.member8802;
    } else {
        throw new Error('1746 ');
    }
    q = undefined;
    return b;
}

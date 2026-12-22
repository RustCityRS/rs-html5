// 858 bootstrap.bvq (module 577)
import { SplineMovement } from '../SplineMovement';
import { GameShell } from '../../../../framework/baseapp/GameShell';
import { BSplineCubic } from '../spline/BSplineCubic';
export function PositionSpline(q) {
    const b = {} as {
        member8799: (r?: any, s?: any) => void;
        member8800: (s?: any, r?: any) => void;
        update: (t?: any, x?: any, u?: any) => void;
        ready: () => boolean;
        member8801: () => number;
        member8873: () => boolean;
        getPosition: (r?: any) => void;
        member8811: (r?: any) => void;
        member6102: (u?: any, s?: any) => void;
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
    b.member8799 = function (r, s) {
        j = true;
        n.push(r);
        if (s !== undefined) {
            d.push(s);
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
    b.member8800 = function (s, r) {
        if (k !== SplineMovement.member8796) {
            throw new Error('882 ');
        }
        e.push(s);
        i.push(r);
    };
    b.update = function (t, x, u) {
        let y = n[0];
        if (d[0] > 0) {
            if (d[0] >= t) {
                d[0] -= t;
                return;
            } else {
                t -= d[0];
                d[0] = 0;
            }
        }
        let worldDistance = y.getWorldDistance();
        if (m >= worldDistance) {
            if (n.length === 1) {
                return;
            }
            if (d[1] >= t) {
                d[1] -= t;
                return;
            } else {
                t -= d[1];
                d[1] = 0;
                n.shift();
                d.shift();
                e.shift();
                i.shift();
                h.shift();
                m = 0;
                g = 0;
                c = 0;
                y = n[0];
                worldDistance = y.getWorldDistance();
            }
        }
        if (k === SplineMovement.member8796) {
            const s = y.member8782();
            while (t > 0) {
                c = SplineMovement.member8797(g, s, e[0], i[0]);
                g += c;
                t--;
            }
            m = y.member8785(g);
            return;
        }
        if (k === SplineMovement.member8794) {
            c = SplineMovement.member8797(m, worldDistance, e[0], i[0], h[0]) * t;
        } else {
            const v = t / GameShell.member3542;
            c = SplineMovement.member8798(m, worldDistance, v, c, x, u);
        }
        m += c;
        if (m > worldDistance) {
            m = worldDistance;
        }
    };
    b.ready = function () {
        return j && n[0] !== undefined;
    };
    b.member8801 = function () {
        return g;
    };
    b.member8873 = function () {
        return m >= n[0].getWorldDistance();
    };
    b.getPosition = function (r) {
        n[0].getWorldPosition(m, r);
    };
    b.member8811 = function (r) {
        n[0].getWorldPosition(m, r);
    };
    b.member6102 = function (packet, s) {
        o();
        const t = packet.g1();
        for (var r = 0; r < t; r++) {
            n.push(
                BSplineCubic({
                    packet: packet
                })
            );
            d.push(packet.gFloat());
        }
        if (k === SplineMovement.member8794) {
            for (var r = 0; r < t; r++) {
                e.push(packet.gFloat());
                i.push(packet.gFloat());
                h.push(packet.gFloat());
            }
        }
        if (k === SplineMovement.member8796) {
            for (var r = 0; r < t; r++) {
                e.push(packet.gFloat());
                i.push(packet.gFloat());
            }
        }
        j = true;
    };
    if (q !== undefined && q.member8802 !== undefined) {
        k = q.member8802;
    } else {
        throw new Error('883 ');
    }
    q = undefined;
    return b;
}

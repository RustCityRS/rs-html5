// 858 bootstrap.box (module 562)
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment } from './BSplineCubicSegment';
export function BSplineCubic(t) {
    const e = {} as {
        member8779: (u?: any, y?: any, x?: any) => void;
        setControlPoint: (x?: any, u?: any, v?: any) => void;
        member8780: (v?: any, u?: any) => void;
        getControlPoint: (x?: any, u?: any, v?: any) => void;
        member8781: (u?: any) => any;
        member8782: () => number;
        getWorldDistance: () => number;
        member8783: (x?: any) => number;
        getWorldPosition: (v?: any, y?: any) => void;
        member8784: (y?: any) => any;
        member8785: (v?: any) => any;
        member8786: (x?: any, v?: any) => void;
        member8787: (u?: any) => any;
        member8788: (y?: any) => any;
        member8774: (v?: any, y?: any) => void;
        member8789: (x?: any, v?: any) => any;
    };
    const k = vec3.create();
    const o = vec3.create();
    const n = vec3.create();
    const m = vec3.create();
    const i = new Array();
    const s = new Array();
    e.member8779 = function (u, y, x) {
        const v = i[i.length - 1];
        v.getControlPoint(3, k);
        v.getControlPoint(2, o);
        vec3.subtract(k, o, o);
        vec3.add(k, o, o);
        i[i.length] = BSplineCubicSegment({
            member8778: [k, o, y, u]
        });
        s[s.length] = x;
    };
    const q = e.member8779;
    e.setControlPoint = function (x, u, v) {
        if (u) {
            if (x === i.length) {
                vec3.subtract(v, i[x - 1].getControlPoint(3, k), k);
                i[x - 1].setControlPoint(3, v);
                i[x - 1].setControlPoint(2, vec3.add(k, i[x - 1].getControlPoint(2, o), o));
            } else {
                vec3.subtract(v, i[x].getControlPoint(0, k), k);
                i[x].setControlPoint(0, v);
                i[x].setControlPoint(1, vec3.add(k, i[x].getControlPoint(1, o), o));
                if (x > 0) {
                    i[x - 1].setControlPoint(3, v);
                    i[x - 1].setControlPoint(2, vec3.add(k, i[x - 1].getControlPoint(2, o), o));
                }
            }
        } else if (x === i.length) {
            i[x - 1].setControlPoint(2, v);
        } else {
            vec3.subtract(v, i[x].getControlPoint(1, k), k);
            i[x].setControlPoint(1, v);
            if (x > 0) {
                i[x - 1].setControlPoint(2, vec3.subtract(i[x - 1].getControlPoint(2, o), k));
            }
        }
    };
    e.member8780 = function (v, u) {
        if (v > i.length) {
            throw new Error('1372 ');
        }
        s[v] = u;
    };
    e.getControlPoint = function (x, u, v) {
        if (x === i.length) {
            if (u) {
                i[x - 1].getControlPoint(3, v);
            } else {
                i[x - 1].getControlPoint(2, v);
            }
        } else if (u) {
            i[x].getControlPoint(0, v);
        } else {
            i[x].getControlPoint(1, v);
        }
    };
    e.member8781 = function (u) {
        return s[u];
    };
    e.member8782 = function () {
        return i.length;
    };
    e.getWorldDistance = function () {
        let v = 0;
        for (let u = 0; u < i.length; u++) {
            v += i[u].getWorldDistance();
        }
        return v;
    };
    const j = e.getWorldDistance;
    e.member8783 = function (x) {
        if (x > i.length) {
            throw new Error('1373 ');
        }
        let v = 0;
        for (let u = 0; u < x; u++) {
            v += i[u].getWorldDistance();
        }
        return v;
    };
    const g = e.member8783;
    e.getWorldPosition = function (v, y) {
        const x = d(v);
        const u = Math.floor(x);
        if (x < i.length) {
            i[u].getWorldPosition(x - u, y);
            return;
        }
        i[i.length - 1].getWorldPosition(1, y);
    };
    e.member8784 = function (y) {
        let v = 0;
        let x = 0;
        for (let u = 0; u < i.length; u++) {
            x += i[u].getWorldDistance();
            if (y < x) {
                return u + i[u].getParameterFromWorldDistance(y - v);
            }
            v = x;
        }
        return i.length;
    };
    var d = e.member8784;
    e.member8785 = function (v) {
        if (v <= 0) {
            return 0;
        }
        if (v >= i.length) {
            return j();
        }
        const u = Math.floor(v);
        let x = g(u);
        x += i[u].getDistanceUpTo(v - u);
        return x;
    };
    e.member8786 = function (x, v) {
        const u = Math.floor(x);
        if (u < i.length) {
            i[u].getWorldPosition(x - u, v);
            return;
        }
        i[i.length - 1].getWorldPosition(1, v);
    };
    e.member8787 = function (u) {
        return r(d(u));
    };
    e.member8788 = function (y) {
        const x = Math.floor(y);
        if (x < i.length) {
            const z = s[x];
            const u = s[x + 1];
            const v = y - x;
            return (1 - v) * z + v * u;
        }
        return s[i.length];
    };
    var r = e.member8788;
    e.member8774 = function (v, y) {
        const x = d(v);
        const u = Math.floor(x);
        if (u < i.length) {
            i[u].member8774(x - u, y);
            return;
        }
        i[i.length - 1].member8774(1);
    };
    e.member8789 = function (x, v) {
        if (v === undefined) {
            v = i.length;
        }
        if (v < x) {
            const z = v;
            v = x;
            x = z;
        }
        if (x === i.length) {
            throw new Error('1374 ');
        }
        if (x === v) {
            throw new Error('1375 ');
        }
        const y = BSplineCubic({
            member8778: i[x].member8773(),
            member8792: s[x],
            member8793: s[x + 1]
        });
        for (let u = x + 1; u < v; u++) {
            i[u].getControlPoint(3, n);
            i[u].getControlPoint(2, m);
            y.member8779(n, m, s[u + 1]);
        }
        return y;
    };
    if (t !== undefined) {
        if (t.member8778 !== undefined) {
            i[0] = BSplineCubicSegment(t);
            s[0] = t.member8792 !== undefined ? t.member8792 : 0;
            s[1] = t.member8793 !== undefined ? t.member8793 : 0;
        } else if (t.packet !== undefined) {
            const packet = t.packet;
            const c = packet.gSmart1or2();
            packet.gFloatArray(k);
            packet.gFloatArray(o);
            s[0] = packet.gFloat();
            packet.gFloatArray(n);
            packet.gFloatArray(m);
            vec3.subtract(n, m, m);
            vec3.add(n, m, m);
            s[1] = packet.gFloat();
            i[0] = BSplineCubicSegment({
                member8778: [k, o, m, n]
            });
            for (let h = 2; h < c; h++) {
                packet.gFloatArray(n);
                packet.gFloatArray(m);
                vec3.subtract(n, m, m);
                vec3.add(n, m, m);
                q(n, m, packet.gFloat());
            }
        } else {
            throw new Error('1376 ');
        }
    } else {
        throw new Error('1377 ');
    }
    t = undefined;
    return e;
}

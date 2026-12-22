// 858 f.dqb, g.frb, bootstrap.bcy (module 134)
export function RectanglePacker(o) {
    const e = 0;
    const a = 1;
    const g = 2;
    const k = 3;
    const i = {} as {
        member1271: (x?: any, r?: any) => any;
        member1273: (r?: any) => void;
        member1274: () => any[];
        member1275: (z?: any) => any[];
        member1276: () => number;
    };
    let width;
    let height;
    let d;
    let h = -1;
    const n = new Array(0);
    const c = new Array(0);
    if (o.width !== undefined && o.height !== undefined) {
        width = o.width;
        height = o.height;
        d = o.width * o.height;
        n.push([0, 0, o.width, o.height]);
    } else {
        throw new Error('1318 ');
    }
    const j = function (r, z) {
        let t = Infinity;
        let s = -1;
        for (let u = 0; u < n.length; u++) {
            const x = n[u];
            const y = x[g] - r;
            const A = x[k] - z;
            if (y === 0 && A === 0) {
                return u;
            }
            const v = Math.min(y, A);
            if (v < 0) {
                continue;
            }
            if (v < t) {
                t = v;
                s = u;
            }
        }
        return s;
    };
    i.member1271 = function (x, r) {
        const t = j(x, r);
        if (t === -1) {
            return null;
        }
        const y = n[t];
        const z = y[g] - x;
        const v = y[k] - r;
        let u = undefined,
            s = undefined;
        if (z < v) {
            if (z > 0) {
                u = [y[e] + x, y[a], y[g] - x, r];
            }
            if (v > 0) {
                s = [y[e], y[a] + r, y[g], y[k] - r];
            }
        } else {
            if (z > 0) {
                u = [y[e] + x, y[a], y[g] - x, y[k]];
            }
            if (v > 0) {
                s = [y[e], y[a] + r, x, y[k] - r];
            }
        }
        n.splice(t, 1);
        if (u !== undefined) {
            n.push(u);
        }
        if (s !== undefined) {
            n.push(s);
        }
        y[g] = x;
        y[k] = r;
        c[++h] = y;
        d -= x * r;
        return {
            x: y[e],
            y: y[a],
            w: y[g],
            h: y[k],
            id: h
        };
    };
    i.member1273 = function (r) {
        n.unshift([c[r][e], c[r][a], c[r][g], c[r][k]]);
        d += c[r][g] * c[r][k];
        delete c[r];
    };
    i.member1274 = function () {
        const v = new Array(0);
        for (let t = 0; t < n.length; t++) {
            const u = n[t][g] / width;
            const s = n[t][k] / height;
            const r = n[t][e] / width;
            const z = (height - n[t][a]) / height - s;
            v.push({
                x: r,
                y: z,
                w: u,
                h: s
            });
        }
        return v;
    };
    i.member1275 = function (z) {
        const v = new Array(0);
        for (let t = 0; t < z.length; t++) {
            const u = c[z[t]][g] / width;
            const s = c[z[t]][k] / height;
            const r = c[z[t]][e] / width;
            const A = (height - c[z[t]][a]) / height - s;
            v.push({
                x: r,
                y: A,
                w: u,
                h: s
            });
        }
        return v;
    };
    const m = function () {
        return d / (width * height);
    };
    i.member1276 = function () {
        let y = 0,
            u = 0;
        for (var s = 0; s < n.length; s++) {
            if (n[s] !== undefined) {
                var t = n[s][g];
                var r = n[s][k];
                y += t * r;
                u += t * r * Math.min(t, r);
            }
        }
        let x = 0;
        for (var s = 0; s < c.length; s++) {
            if (c[s] !== undefined) {
                var t = c[s][g];
                var r = c[s][k];
                x += t * r;
            }
        }
        const v = y * Math.min(width, height);
        return (v / u) * m();
    };
    o = undefined;
    return i;
}

// 858 bootstrap.fq (module 609)
export class Triangulate {
    static member9186(m, j?: any) {
        if (m.length < 6) {
            throw new Error();
        }
        if (m.length % 2 !== 0) {
            throw new Error();
        }
        const i = new Array(0);
        for (let h = 0; h < m.length; h += 2) {
            i.push({
                x: m[h],
                y: m[h + 1],
                member8451: h / 2
            });
        }
        if (i[0].x === i[i.length - 1].x && i[0].y === i[i.length - 1].y) {
            throw new Error('1817 ');
        }
        const k = b(i);
        if (j === undefined) {
            j = new Array(0);
        }
        let g;
        while ((g = a(i, j, k)) === true) {}
        if (g === undefined) {
            throw new Error('1818 ');
        }
        return j;
    }
}
var a = function (i, s, m) {
    for (let n = 0; n < i.length; n++) {
        let r = n - 1;
        const q = n;
        let o = n + 1;
        if (r < 0) {
            r = i.length - 1;
        }
        if (o >= i.length) {
            o = 0;
        }
        let g = e(i, r, q, o);
        if (!m) {
            g = -g;
        }
        if (g < 0) {
            let h = true;
            for (let k = 0; k < i.length && h; k++) {
                if (k !== r && k !== q && k !== o) {
                    h = !d(i, k, r, q, o);
                }
            }
            if (h) {
                if (m) {
                    s.push(i[o].member8451);
                    s.push(i[q].member8451);
                    s.push(i[r].member8451);
                } else {
                    s.push(i[r].member8451);
                    s.push(i[q].member8451);
                    s.push(i[o].member8451);
                }
                i.splice(n, 1);
                return i.length > 2;
            }
        }
    }
    return undefined;
};
var b = function (n) {
    let i = 0;
    let h = 0;
    for (let g = 0; g < n.length; g++) {
        let m = g - 1;
        const k = g;
        let j = g + 1;
        if (m < 0) {
            m = n.length - 1;
        }
        if (j >= n.length) {
            j = 0;
        }
        if (e(n, m, k, j) < 0) {
            h++;
        } else {
            i++;
        }
    }
    if (h > i) {
        return true;
    } else {
        false;
    }
};
var d = function (o, h, n, m, k) {
    const j = e(o, h, n, m) < 0;
    const i = e(o, h, m, k) < 0;
    const g = e(o, h, k, n) < 0;
    return j === i && j === g;
};
var e = function (j, i, h, g) {
    return (j[i].x - j[g].x) * (j[h].y - j[g].y) - (j[h].x - j[g].x) * (j[i].y - j[g].y);
};

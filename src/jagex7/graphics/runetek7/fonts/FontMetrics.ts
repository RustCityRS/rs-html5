// 858 bootstrap.bnw (module 515)
export function FontMetrics(m) {
    const d = {} as {
        member3573: () => number;
        member3570: () => number;
        member3574: () => number;
        member3579: typeof g;
        member3578: typeof e;
    };
    let c = null;
    let b = null;
    let n = -1;
    d.member3573 = function () {
        return n;
    };
    let k = -1;
    d.member3570 = function () {
        return k;
    };
    let j = -1;
    d.member3574 = function () {
        return j;
    };
    let i = -1;
    let h = -1;
    if (
        m.member8367 !== undefined &&
        m.member8368 !== undefined &&
        m.member8369 !== undefined &&
        m.member8370 !== undefined &&
        m.member8371 !== undefined &&
        m.member8372 !== undefined
    ) {
        c = m.member8367;
        if (m.member8373 !== undefined) {
            b = m.member8373;
        }
        n = m.member8368;
        k = m.member8369;
        j = m.member8370;
        i = m.member8371;
        h = m.member8372;
    } else {
        throw new Error('1194 ');
    }
    const g = function (o, q) {
        if (b !== null && q !== -1) {
            return b[q][o];
        } else {
            return 0;
        }
    };
    d.member3579 = g;
    const e = function (o) {
        return c[o];
    };
    d.member3578 = e;
    m = undefined;
    return d;
}

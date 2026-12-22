// 858 bootstrap.bmt (module 765)
export function WearposDefaults(q) {
    const d = {} as {
        member7916: any;
        member7915: any;
        member10300: any;
        member7914: () => any;
        member10301: () => any;
        member7808: () => number;
        member7810: () => number;
        member7809: () => any;
        member7811: () => any;
    };
    const h = 0;
    d.member7916 = h;
    const e = 1;
    d.member7915 = e;
    const c = 2;
    d.member10300 = c;
    let j = null;
    d.member7914 = function () {
        return j;
    };
    let o = null;
    d.member10301 = function () {
        return o;
    };
    let n = 0;
    let s = 0;
    let k = -1;
    d.member7808 = function () {
        return k;
    };
    let b = -1;
    d.member7810 = function () {
        return b;
    };
    let m = null;
    d.member7809 = function () {
        return m;
    };
    let i = null;
    d.member7811 = function () {
        return i;
    };
    if (q.data !== undefined) {
        const packet = q.data;
        while (true) {
            const r = packet.g1();
            if (r === 0) {
                break;
            } else if (r === 1) {
                j = new Array(packet.g1());
                n = 0;
                s = 0;
                for (var g = 0; g < j.length; g++) {
                    j[g] = packet.g1();
                    if (j[g] === h) {
                        n++;
                    } else if (j[g] === c) {
                        s++;
                    }
                }
            } else if (r === 3) {
                k = packet.g1();
            } else if (r === 4) {
                b = packet.g1();
            } else if (r === 5) {
                m = new Array(packet.g1());
                for (var g = 0; g < m.length; g++) {
                    m[g] = packet.g1();
                }
            } else if (r === 6) {
                i = new Array(packet.g1());
                for (var g = 0; g < i.length; g++) {
                    i[g] = packet.g1();
                }
            } else if (r === 7) {
                o = new Array(j.length);
                for (var g = 0; g < j.length; g++) {
                    o[g] = packet.g1() - 1;
                }
            } else {
                throw new Error('1025 ' + r);
            }
        }
    } else {
        throw new Error('1026 ');
    }
    q = undefined;
    return d;
}

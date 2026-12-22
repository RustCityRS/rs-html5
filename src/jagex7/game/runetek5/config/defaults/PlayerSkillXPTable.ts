// 858 bootstrap.bne (module 241)
export function PlayerSkillXPTable(c?: any) {
    const d = {} as {
        member2963: (k?: any) => number;
        member2964: (k?: any) => any;
        member2956: (k?: any) => any;
        member2957: (k?: any) => number;
    };
    let g;
    const e = function () {
        for (let k = 1; k < g.length; k++) {
            if (g[k - 1] < 0) {
                throw new Error('1724 ' + (k - 1));
            }
            if (g[k] < g[k - 1]) {
                throw new Error('1725 ' + k);
            }
        }
    };
    if (c !== undefined && c.member2961 !== undefined) {
        g = c.member2961;
        e();
    } else {
        g = new Array(120);
        let b = 0;
        for (let j = 0; j < 120; j++) {
            const i = j + 1;
            const h = Math.floor(i + 300 * Math.pow(2, i / 7));
            b += h;
            g[j] = Math.floor(b / 4);
        }
        e();
    }
    d.member2963 = function (k) {
        let o = 0;
        for (let m = 0; m < g.length; m++) {
            if (k >= g[m]) {
                o = m + 1;
            } else {
                break;
            }
        }
        return o;
    };
    d.member2964 = function (k) {
        const m = k / 10;
        return d.member2963(m);
    };
    d.member2956 = function (k) {
        if (k < 1) {
            return 0;
        }
        if (k > g.length) {
            k = g.length;
        }
        return g[k - 1];
    };
    d.member2957 = function (k) {
        return d.member2956(k) * 10;
    };
    c = undefined;
    return d;
}
PlayerSkillXPTable.member925 = PlayerSkillXPTable();

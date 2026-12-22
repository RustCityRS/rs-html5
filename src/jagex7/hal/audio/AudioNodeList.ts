// 858 bootstrap.bjc (module 269)
export function AudioNodeList(g) {
    const e = {} as { member3291: typeof d; member3344: typeof c };
    const b = g;
    const d = function (j) {
        for (let h = 0; h < b.length; h++) {
            const i = b[h];
            if (i.member2776() == j) {
                return i;
            }
        }
        return undefined;
    };
    e.member3291 = d;
    const c = function (k) {
        const i = [];
        for (let h = 0; h < b.length; h++) {
            const j = b[h];
            if (j.member2776() == k) {
                i.push(j);
            }
        }
        return i;
    };
    e.member3344 = c;
    return e;
}

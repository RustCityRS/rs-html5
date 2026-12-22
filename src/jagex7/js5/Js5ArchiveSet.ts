// 858 f.dwk, g.eyy, bootstrap.bwz (module 89)
export function Js5ArchiveSet() {
    const e = {} as {
        member771: () => number;
        member772: (i?: any) => void;
        member773: () => void;
        member774: (i?: any) => void;
        member775: () => any;
        add: (i?: any) => any;
        getByID: (i?: any) => any;
        getFirst: () => any;
        getNext: () => any;
    };
    let g = -1;
    const c = [];
    let d;
    const h = [];
    let b;
    e.member771 = function () {
        return g;
    };
    e.member772 = function (i) {
        h.push(i);
    };
    e.member773 = function () {
        for (let i = 0; i < h.length; i++) {
            h[i](d);
        }
    };
    e.member774 = function (i) {
        d = i;
        e.member773();
    };
    e.member775 = function () {
        return d;
    };
    e.add = function (i) {
        if (i === undefined) {
            throw new Error('1618 ');
        }
        const j = i.getID();
        if (c[j] !== undefined) {
            throw new Error('1619 ' + i.getID());
        }
        if (g < j) {
            g = j;
            c.length = g + 1;
        }
        c[j] = i;
        return i;
    };
    e.getByID = function (i) {
        return c[i];
    };
    e.getFirst = function () {
        b = -1;
        return e.getNext();
    };
    e.getNext = function () {
        if (b === undefined) {
            throw new Error('1620 ');
        }
        for (let i = b + 1; i < c.length; i++) {
            if (c[i] !== undefined) {
                b = i;
                return c[i];
            }
        }
        b = undefined;
        return undefined;
    };
    return e;
}

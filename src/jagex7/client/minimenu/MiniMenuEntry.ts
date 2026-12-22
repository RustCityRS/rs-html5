// 858 bootstrap.bfo (module 662)
import { MiniMenuActionType } from './MiniMenuActionType';
export function MiniMenuEntry(u) {
    const h = {} as {
        member9422: () => any;
        member9421: () => any;
        member9697: () => any;
        member9700: (v?: any) => void;
        member9148: () => number;
        member9414: () => number;
        member9412: () => number;
        member9413: () => number;
        member9683: () => any;
        member9688: () => any;
        member9701: () => any;
        member9702: () => any;
        member9423: () => any;
        member9703: (v?: any) => void;
        member9704: (v?: any) => void;
        member9684: () => any;
        member9705: (x?: any) => boolean;
        opbase: any;
        option: any;
        member3608: () => any;
        member2776: () => any;
    };
    let r = null;
    h.member9422 = function () {
        return r;
    };
    let q = null;
    h.member9421 = function () {
        return q;
    };
    let n = null;
    h.member9697 = function () {
        return n;
    };
    h.member9700 = function (v) {
        n = v;
    };
    let m = -1;
    h.member9148 = function () {
        return m;
    };
    let k = -1;
    let j = -1;
    h.member9414 = function () {
        return j;
    };
    let i = -1;
    h.member9412 = function () {
        return i;
    };
    let g = -1;
    h.member9413 = function () {
        return g;
    };
    let e;
    h.member9683 = function () {
        return e;
    };
    let o;
    h.member9688 = function () {
        return o;
    };
    let d;
    h.member9701 = function () {
        return d;
    };
    let c;
    h.member9702 = function () {
        return c;
    };
    let s = null;
    h.member9423 = function () {
        return s;
    };
    h.member9703 = function (v) {
        s = v;
    };
    let b = null;
    h.member9704 = function (v) {
        if (b === null) {
            b = [v];
            return;
        }
        b.push(v);
    };
    h.member9684 = function () {
        return b;
    };
    h.member9705 = function (x) {
        if (b === null && x === null) {
            return true;
        }
        if (b === null || x === null) {
            return false;
        }
        if (b.length !== x.length) {
            return false;
        }
        for (let v = 0; v < b.length; v++) {
            if (b[v] !== x[v]) {
                return false;
            }
        }
        return true;
    };
    if (
        u.opbase !== undefined &&
        u.option !== undefined &&
        u.optype !== undefined &&
        u.opcursor !== undefined &&
        u.member9710 !== undefined &&
        u.member9711 !== undefined &&
        u.member9712 !== undefined &&
        u.member9713 !== undefined &&
        u.member9714 !== undefined &&
        u.otherLevel !== undefined &&
        u.member9715 !== undefined &&
        u.member9716 !== undefined &&
        u.member9717 !== undefined
    ) {
        r = u.opbase;
        h.opbase = r;
        q = u.option;
        h.option = q;
        n = u.optype;
        m = u.opcursor;
        k = u.member9710;
        j = u.member9711;
        i = u.member9712;
        g = u.member9713;
        e = u.member9714;
        o = u.otherLevel;
        d = u.member9715;
        c = u.member9716;
        b = u.member9717;
    } else {
        throw new Error('1587 ');
    }
    h.member3608 = function () {
        let v = q;
        if (r !== null && r.length > 0) {
            v = v.concat(' ', r);
        }
        if (s !== null && s.length > 0) {
            v = v.concat(' ', s);
        }
        return v;
    };
    const t = h.member3608;
    h.member2776 = function () {
        const v = n.type;
        if (v !== undefined) {
            return v;
        } else {
            return MiniMenuActionType.member9051;
        }
    };
    u = undefined;
    return h;
}

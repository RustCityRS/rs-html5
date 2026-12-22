// 858 bootstrap.vw (module 593)
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
const b = false;
const e = 10;
const q = 5;
const d = 100;
const j = 500;
const g = 300;
export class ComponentPool {
    declare static member6988: typeof c;
    declare static member7459: typeof a;
    static member9065() {
        return i.getLength();
    }
    static init(v, s) {
        o[ComponentType.LINE] = new h(e, v(ComponentType.LINE, 0), s(ComponentType.LINE, 0));
        o[ComponentType.MODEL] = new h(q, v(ComponentType.MODEL, 0), s(ComponentType.MODEL, 0));
        o[ComponentType.RECTANGLE] = new h(d, v(ComponentType.RECTANGLE, 0), s(ComponentType.RECTANGLE, 0));
        o[ComponentType.SPRITE] = new h(j, v(ComponentType.SPRITE, 0), s(ComponentType.SPRITE, 0));
        o[ComponentType.TEXT] = new h(g, v(ComponentType.TEXT, 0), s(ComponentType.TEXT, 0));
        let u;
        for (let r = 0; r < o.length; r++) {
            if (o[r] === undefined) {
                continue;
            }
            u = o[r];
            for (let t = 0; t < u.member9066; t++) {
                u.member9067[t] = new u.member9068(undefined, -1, -1, -1, -1, r);
                if (u.member9069 !== undefined) {
                    u.member9069(u.member9067[t]);
                }
            }
        }
    }
    static service() {
        while (true) {
            const t = i.member2699();
            if (t === undefined) {
                break;
            }
            if (o === undefined) {
                throw new Error('939 ');
            }
            const s = t.member2776();
            if (o[s] === undefined) {
                throw new Error('940 ' + s);
            }
            const r = o[s];
            if (r.member9067[r.member9071] !== undefined) {
                continue;
            }
            t.member6909();
            r.member9067[r.member9071++] = t;
            r.member9071 = r.member9071 % r.member9067.length;
        }
    }
}
const n = 0;
var o = new Array(5);
var i = new ArrayQueue(false);
var h = function (t, s, r) {
    this.member9066 = t;
    this.member9067 = new Array(t);
    this.member9070 = 0;
    this.member9071 = 0;
    this.member9068 = s;
    this.member9069 = r;
};
var c = function (x, v, u, t, r, z) {
    if (o === undefined) {
        throw new Error('935 ');
    }
    if (o[z] === undefined) {
        throw new Error('936 ' + z);
    }
    const s = o[z];
    if (s.member9067[s.member9070] === undefined) {
        m(z);
        return c(x, v, u, t, r, z);
    }
    const y = s.member9067[s.member9070];
    y.member6886(x, v, u, t, r);
    s.member9067[s.member9070++] = undefined;
    s.member9070 = s.member9070 % s.member9067.length;
    return y;
};
ComponentPool.member6988 = c;
var m = function (u) {
    if (o === undefined) {
        throw new Error('937 ');
    }
    if (o[u] === undefined) {
        throw new Error('938 ' + u);
    }
    const s = o[u];
    const t = new Array(s.member9066);
    s.member9067 = t.concat(s.member9067);
    for (let r = 0; r < s.member9066; r++) {
        s.member9067[r] = new s.member9068(undefined, -1, -1, -1, -1, u);
        if (s.member9069 !== undefined) {
            s.member9069(s.member9067[r]);
        }
    }
    s.member9070 = 0;
    s.member9071 = s.member9066;
    if (b) {
        console.debug('Extended pool size of type ' + u + ' to size ' + s.member9067.length);
    }
};
const a = function (r) {
    i.member2698(r);
};
ComponentPool.member7459 = a;

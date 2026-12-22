// 858 bootstrap.bmu (module 473)
import { VarContainerSparse } from './VarContainerSparse';
export function EntityVarDomain(n) {
    const g = {} as {
        member7623: typeof r;
        member7624: typeof o;
        member7625: typeof k;
        getVarValue: typeof j;
        setVarValue: typeof e;
        getVarBitValue: typeof c;
        setVarBitValue: typeof b;
        member2920: typeof q;
        member2921: typeof m;
        member7626: typeof a;
        clear: typeof i;
    };
    let h;
    const d = VarContainerSparse({});
    if (n.entity !== undefined && n.entity !== null) {
        h = n.entity;
    } else {
        throw new Error('1668 ');
    }
    const r = function (s) {
        return true;
    };
    g.member7623 = r;
    const o = function (s) {
        return true;
    };
    g.member7624 = o;
    const k = function (s) {};
    g.member7625 = k;
    const j = function (s) {
        return d.getVarValue(s);
    };
    g.getVarValue = j;
    const e = function (s, t) {
        d.setVarValue(s, t);
    };
    g.setVarValue = e;
    const c = function (s) {
        return d.getVarBitValue(s);
    };
    g.getVarBitValue = c;
    const b = function (t, s) {
        d.setVarBitValue(t, s);
    };
    g.setVarBitValue = b;
    const q = function (s) {
        return d.member2920(s);
    };
    g.member2920 = q;
    const m = function (t, s) {
        d.member2921(t, s);
    };
    g.member2921 = m;
    const a = function () {
        return h.member7626();
    };
    g.member7626 = a;
    const i = function () {
        d.clear();
    };
    g.clear = i;
    n = undefined;
    return g;
}

// 858 bootstrap.cbx (module 244)
import { SkillMembership } from './SkillMembership';
const a = 2000000000;
export const PlayerStat = function (q) {
    const c = {} as {
        member2974: typeof s;
        member2975: typeof r;
        member2976: typeof n;
        member2977: typeof j;
        member2978: typeof i;
        member2979: typeof h;
        member2980: typeof g;
    };
    let o;
    let d = 0;
    let k;
    let e = 1;
    let b = 1;
    if (q.member2972 !== undefined && q.member2973 !== undefined) {
        o = q.member2972;
        k = q.member2973;
    } else {
        throw new Error('1357 ');
    }
    const s = function () {
        return d;
    };
    c.member2974 = s;
    const r = function (u) {
        if (u === SkillMembership.member2970 && o.member2955() && o.member2967()) {
            let t = o.member2965();
            if (!k) {
                t /= 10;
            }
            if (d > t) {
                return t;
            }
        }
        return d;
    };
    c.member2975 = r;
    const n = function (t) {
        d = t;
        if (d < 0) {
            d = 0;
        } else if (k && d > a) {
            d = a;
        } else if (!k && d > a / 10) {
            d = a / 10;
        }
        m();
    };
    c.member2976 = n;
    const j = function (t) {
        if (t === SkillMembership.member2970 && o.member2955() && o.member2967()) {
            const u = o.member2966();
            if (e > u) {
                return u;
            }
        }
        return e;
    };
    c.member2977 = j;
    const i = function () {
        return b;
    };
    c.member2978 = i;
    const h = function (t) {
        b = t;
    };
    c.member2979 = h;
    const g = function () {
        return e;
    };
    c.member2980 = g;
    var m = function () {
        if (k) {
            e = o.member2964(d);
        } else {
            e = o.member2963(d);
        }
    };
    q = undefined;
    return c;
};

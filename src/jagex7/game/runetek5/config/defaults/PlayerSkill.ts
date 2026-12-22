// 858 bootstrap.beu (module 240)
export function PlayerSkill(s) {
    const i = {} as {
        member2955: () => any;
        member2956: (t?: any) => any;
        member2957: (t?: any) => number;
        member2963: (t?: any) => any;
        member2964: (t?: any) => any;
        member2965: () => any;
        member2966: () => any;
        member2967: () => boolean;
    };
    let c;
    let q;
    let o;
    i.member2955 = function () {
        return o;
    };
    let n;
    let b;
    let h;
    let r;
    let m;
    let k;
    let j;
    i.member2956 = function (t) {
        if (t > q) {
            t = q;
        }
        return k.member2956(t - j);
    };
    const g = i.member2956;
    i.member2957 = function (t) {
        return g(t) * 10;
    };
    const e = i.member2957;
    if (
        s.id !== undefined &&
        s.member2958 !== undefined &&
        s.member2955 !== undefined &&
        s.getActive !== undefined &&
        s.member2960 !== undefined &&
        s.member2961 !== undefined &&
        s.member2962 !== undefined
    ) {
        c = s.id;
        q = s.member2958;
        o = s.member2955;
        n = s.getActive;
        k = s.member2961;
        j = s.member2962;
        if (o) {
            m = s.member2960;
            r = e(s.member2960);
        } else {
            m = -1;
            r = -1;
        }
    } else {
        throw new Error('1060 ');
    }
    i.member2963 = function (t) {
        const u = k.member2963(t) + j;
        if (u > q) {
            return q;
        }
        return u;
    };
    const d = i.member2963;
    i.member2964 = function (t) {
        const u = t / 10;
        return d(u);
    };
    i.member2965 = function () {
        return r;
    };
    i.member2966 = function () {
        return m;
    };
    i.member2967 = function () {
        return r !== -1;
    };
    s = undefined;
    return i;
}

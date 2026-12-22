// 858 bootstrap.cbo (module 466)
export function Headbar(a) {
    const d = {} as {
        member2776: () => any;
        member7562: () => any;
        member7563: () => any;
        member7564: () => any;
        getStickTime$0: () => any;
        replace: (j?: any) => void;
    };
    let c;
    d.member2776 = function () {
        return c;
    };
    let i;
    d.member7562 = function () {
        return i;
    };
    let h;
    d.member7563 = function () {
        return h;
    };
    let e;
    d.member7564 = function () {
        return e;
    };
    let g;
    d.getStickTime$0 = function () {
        return g;
    };
    d.replace = function (j) {
        if (
            j.type !== undefined &&
            j.member3295 !== undefined &&
            j.member7566 !== undefined &&
            j.member7567 !== undefined &&
            j.duration !== undefined
        ) {
            c = j.type;
            i = j.member3295;
            h = j.member7566;
            e = j.member7567;
            g = j.duration;
        } else {
            throw new Error('1217 ');
        }
    };
    const b = d.replace;
    b(a);
    a = undefined;
    return d;
}

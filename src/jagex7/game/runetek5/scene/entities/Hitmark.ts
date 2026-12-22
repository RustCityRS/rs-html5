// 858 bootstrap.bxm (module 467)
export function Hitmark(d) {
    const e = {} as { getID: () => any; getParam: () => any; member7568: () => any; member7569: () => any; member7570: () => any };
    let h;
    e.getID = function () {
        return h;
    };
    let g;
    e.getParam = function () {
        return g;
    };
    let c;
    e.member7568 = function () {
        return c;
    };
    let b;
    e.member7569 = function () {
        return b;
    };
    let a;
    e.member7570 = function () {
        return a;
    };
    if (d.id !== undefined && d.member7571 !== undefined) {
        h = d.id;
        g = d.param;
        c = d.member7571;
        b = d.member7572;
        a = d.member7573;
    } else {
        throw new Error('1669 ');
    }
    d = undefined;
    return e;
}

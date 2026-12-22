// 858 bootstrap.vt (module 679)
let a = 1;
export const LocTypeCustomisation = function (b) {
    const c = {} as { member6608: () => number; getModels$0: () => any; getRecolD: () => any; getRetexD: () => any };
    const e = a++;
    c.member6608 = function () {
        return e;
    };
    let h;
    c.getModels$0 = function () {
        return h;
    };
    let g;
    c.getRecolD = function () {
        return g;
    };
    let d;
    c.getRetexD = function () {
        return d;
    };
    if (b.model$0 !== undefined || b.recol_d !== undefined || b.member2602 !== undefined) {
        if (b.model$0 !== undefined) {
            h = b.model$0;
        }
        if (b.recol_d !== undefined) {
            g = b.recol_d;
        }
        if (b.member2602 !== undefined) {
            d = b.member2602;
        }
    } else {
        throw new Error('1061 ');
    }
    b = undefined;
    return c;
};

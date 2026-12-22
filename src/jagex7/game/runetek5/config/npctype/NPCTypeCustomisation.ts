// 858 bootstrap.bcz (module 460)
export function NPCTypeCustomisation(q) {
    const g = {} as {
        member6608: () => any;
        member7486: (r?: any) => void;
        getModels$0: () => any;
        member7487: () => any;
        member7488: () => any;
        member7489: () => any;
        getRecolD: () => any;
        getRetexD: () => any;
    };
    let d;
    g.member6608 = function () {
        return d;
    };
    g.member7486 = function (r) {
        d = r;
    };
    let n = undefined;
    g.getModels$0 = function () {
        return n;
    };
    let m = undefined;
    g.member7487 = function () {
        return m;
    };
    let h = undefined;
    g.member7488 = function () {
        return h;
    };
    let e = undefined;
    g.member7489 = function () {
        return e;
    };
    let j = undefined;
    g.getRecolD = function () {
        return j;
    };
    let i = undefined;
    g.getRetexD = function () {
        return i;
    };
    if (q.member2145 !== undefined) {
        d = q.member2145;
        n = q.member7492;
        m = q.member7493;
        h = q.member7494;
        e = q.member7495;
        j = q.recol_d;
        i = q.member2602;
    } else if (q.member7496 !== undefined && q.member7497 !== undefined) {
        if (q.member7497) {
            n = q.member7496.getModels$1().slice(0);
        } else {
            n = q.member7496.getHeadModels().slice(0);
        }
        const recolD = q.member7496.getRecolD();
        if (recolD !== null) {
            j = recolD.slice(0);
        }
        const retexD = q.member7496.getRetexD();
        if (retexD !== null) {
            i = retexD.slice(0);
        }
    } else {
        throw new Error('1213 ');
    }
    q = undefined;
    return g;
}
let a = 1;
NPCTypeCustomisation.member7500 = function () {
    return a++;
};
let c = 1;
NPCTypeCustomisation.member7501 = function () {
    return c++;
};

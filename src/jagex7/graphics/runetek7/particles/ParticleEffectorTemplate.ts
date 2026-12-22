// 858 f.deg, g.ezh, bootstrap.bhs (module 184)
export function ParticleEffectorTemplate(e) {
    const g = {} as { member682: () => any; member1953: () => any; member1954: () => any; serialize: () => any };
    let b;
    g.member682 = function () {
        return b;
    };
    let d;
    g.member1953 = function () {
        return d;
    };
    let c;
    g.member1954 = function () {
        return c;
    };
    if (e.myID !== undefined && e.member1947 !== undefined && e.member1950 !== undefined) {
        b = e.myID;
        d = e.member1947;
        c = e.member1950;
    } else if (e.member680 !== undefined) {
        b = e.member680.myID;
        d = e.member680.member1947;
        c = e.member680.member1950;
    } else {
        throw new Error('1664 ');
    }
    g.serialize = function () {
        return {
            myID: b,
            member1947: d,
            member1950: c
        };
    };
    e = undefined;
    return g;
}

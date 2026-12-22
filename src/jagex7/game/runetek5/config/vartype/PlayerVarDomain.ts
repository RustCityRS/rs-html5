// 858 bootstrap.bjs (module 238)
export function PlayerVarDomain(i) {
    const r = {} as {
        service: typeof n;
        reset: typeof t;
        getVarValue: typeof o;
        setVarValue: typeof j;
        setVarValueFromServer: typeof h;
        getVarBitValue: typeof g;
        setVarBitValue: typeof e;
        setVarBitValueFromServer: typeof d;
        getTotalQuestPoints: typeof b;
    };
    let configProvider;
    const a = 1;
    const m = 1000 / 2;
    let s;
    let u;
    let k = {} as Record<string, any>;
    if (i.configProvider !== undefined) {
        configProvider = i.configProvider;
        s = new Array(10000);
        u = new Array(10000);
    } else {
        throw new Error('1303 ');
    }
    const n = function () {
        const v = Date.now();
        for (let z in k) {
            const x = parseInt(z);
            const y = k[x];
            if (y.delayTime < v) {
                if (y.member2945) {
                    u[x] = s[x];
                    delete k[x];
                    q = undefined;
                    return x;
                } else {
                    delete k[x];
                }
            }
        }
        return -1;
    };
    r.service = n;
    const t = function () {
        for (let v = 0; v < s.length; v++) {
            s[v] = 0;
            u[v] = 0;
        }
        q = undefined;
        k = {};
    };
    r.reset = t;
    const o = function (v) {
        return u[v.getID()];
    };
    r.getVarValue = o;
    const j = function (v, x) {
        u[v.getID()] = x;
        q = undefined;
        const y = k[v.getID()];
        if (y !== undefined) {
            y.delayTime = Date.now() + m;
            y.member2945 = false;
        } else {
            k[v.getID()] = {
                delayTime: Date.now() + m,
                member2945: false
            };
        }
    };
    r.setVarValue = j;
    const h = function (v, x) {
        s[v.getID()] = x;
        const y = k[v.getID()];
        if (y !== undefined) {
            if (y.delayTime !== a && !y.member2945) {
                y.delayTime = Date.now() + m;
                y.member2945 = true;
            }
        } else {
            k[v.getID()] = {
                delayTime: Date.now() + a,
                member2945: true
            };
        }
    };
    r.setVarValueFromServer = h;
    const g = function (v) {
        return v.member2922(u[v.getBaseVar().getID()]);
    };
    r.getVarBitValue = g;
    const e = function (z, x) {
        try {
            const baseVar = z.getBaseVar();
            j(baseVar, z.member2925(o(baseVar), x));
        } catch (y) {}
    };
    r.setVarBitValue = e;
    const d = function (y, x) {
        const baseVar = y.getBaseVar();
        h(baseVar, y.member2925(s[baseVar.getID()], x));
    };
    r.setVarBitValueFromServer = d;
    let q;
    const b = function () {
        if (q) {
            return q;
        }
        const questTypeList = configProvider.getQuestTypeList();
        const y = questTypeList.getCapacity();
        q = 0;
        for (let v = 0; v < y; v++) {
            const x = questTypeList.list(v);
            if (x === null) {
                return null;
            }
            if (x.member2950(r)) {
                q += x.member2951();
            }
        }
        return q;
    };
    r.getTotalQuestPoints = b;
    i = undefined;
    return r;
}

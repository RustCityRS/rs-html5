// 858 bootstrap.sk (module 236)
export function VarContainerSparse(j?: any) {
    const d = {} as {
        member2916: () => any;
        getVarValue: (n?: any) => any;
        setVarValue: (n?: any, o?: any) => void;
        member2920: typeof m;
        member2921: (o?: any, n?: any) => void;
        getVarBitValue: typeof getVarBitValue;
        setVarBitValue: typeof b;
        clear: () => void;
    };
    let i = {} as Record<string, any>;
    d.member2916 = function () {
        return i;
    };
    d.getVarValue = function (n) {
        const o = i[n.getID()];
        if (o === undefined) {
            return n.getDefaultValue();
        } else {
            return o;
        }
    };
    const getVarValue = d.getVarValue;
    d.setVarValue = function (n, o) {
        i[n.getID()] = o;
    };
    const e = d.setVarValue;
    const m = function (n) {
        return i[n];
    };
    d.member2920 = m;
    d.member2921 = function (o, n) {
        i[o] = n;
    };
    const k = d.member2921;
    const getVarBitValue = function (n) {
        return n.member2922(i[n.getBaseVar().getID()]);
    };
    d.getVarBitValue = getVarBitValue;
    const b = function (q, o) {
        const baseVar = q.getBaseVar();
        e(baseVar, q.member2925(getVarValue(baseVar), o));
    };
    d.setVarBitValue = b;
    d.clear = function () {
        i = {};
    };
    const g = d.clear;
    j = undefined;
    return d;
}

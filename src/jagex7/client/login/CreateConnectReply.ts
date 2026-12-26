// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.ia._voe
    field_4104: -1,
    // 783 obf: bootstrap.ia._euu
    field_1522: -2,
    // 783 obf: bootstrap.ia._euv
    field_3682: -3,
    // 783 obf: bootstrap.ia._vog
    field_4105: -4,
    // 783 obf: bootstrap.ia._lgi
    field_4106: -5,
    // 783 obf: bootstrap.ia._eux
    field_1891: 2,
    // 783 obf: bootstrap.ia._euz
    field_3683: 3,
    // 783 obf: bootstrap.ia._voi
    field_4107: 7,
    // 783 obf: bootstrap.ia._jyp
    field_4078: 9,
    // 783 obf: bootstrap.ia._vok
    field_4108: 37
};
// 783 mapped synthetic binding
const entries: Record<string, number> = records;
// 783 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 783 obf: bootstrap.ia.b
const method_5170 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.ia.a
// 783 obf: bootstrap.ia
export const CreateConnectReply = records as typeof records & { method_3437: typeof method_5170 };
// 783 obf: bootstrap.ia._evc
CreateConnectReply.method_3437 = method_5170;

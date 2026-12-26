// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.mw._euu
    field_1522: -2,
    // 783 obf: bootstrap.mw._euv
    field_3682: -3,
    // 783 obf: bootstrap.mw._eux
    field_1891: 2,
    // 783 obf: bootstrap.mw._euz
    field_3683: 3,
    // 783 obf: bootstrap.mw._jyh
    field_3371: 4,
    // 783 obf: bootstrap.mw._jyj
    field_4074: 5,
    // 783 obf: bootstrap.mw._jyk
    field_4075: 6,
    // 783 obf: bootstrap.mw._jyl
    field_4076: 7,
    // 783 obf: bootstrap.mw._jyn
    field_4077: 8,
    // 783 obf: bootstrap.mw._jyp
    field_4078: 9,
    // 783 obf: bootstrap.mw._jyq
    field_4079: 10,
    // 783 obf: bootstrap.mw._evb
    field_3685: 20,
    // 783 obf: bootstrap.mw._eva
    field_3684: 21,
    // 783 obf: bootstrap.mw._jys
    field_4080: 30,
    // 783 obf: bootstrap.mw._jyt
    field_4081: 31,
    // 783 obf: bootstrap.mw._jyu
    field_4082: 32,
    // 783 obf: bootstrap.mw._jyw
    field_4083: 33,
    // 783 obf: bootstrap.mw._jyx
    field_4084: 34,
    // 783 obf: bootstrap.mw._jyy
    field_4085: 38
};
// 783 mapped synthetic binding
const entries: Record<string, number> = records;
// 783 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 783 obf: bootstrap.mw.b
const method_5124 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.mw.a
// 783 obf: bootstrap.mw
export const CreateAccountReply = records as typeof records & { method_3437: typeof method_5124 };
// 783 obf: bootstrap.mw._evc
CreateAccountReply.method_3437 = method_5124;

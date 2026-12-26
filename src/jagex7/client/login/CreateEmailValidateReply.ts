// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.ig._euu
    field_1522: -2,
    // 783 obf: bootstrap.ig._euv
    field_3682: -3,
    // 783 obf: bootstrap.ig._eux
    field_1891: 2,
    // 783 obf: bootstrap.ig._euz
    field_3683: 3,
    // 783 obf: bootstrap.ig._eva
    field_3684: 21,
    // 783 obf: bootstrap.ig._evb
    field_3685: 20
};
// 783 mapped synthetic binding
const entries: Record<string, number> = records;
// 783 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 783 obf: bootstrap.ig.b
const method_4827 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.ig.a
// 783 obf: bootstrap.ig
export const CreateEmailValidateReply = records as typeof records & { method_3437: typeof method_4827 };
// 783 obf: bootstrap.ig._evc
CreateEmailValidateReply.method_3437 = method_4827;

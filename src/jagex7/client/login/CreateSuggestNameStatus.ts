// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.ry._euu
    field_1522: -2,
    // 783 obf: bootstrap.ry._euv
    field_3682: -3,
    // 783 obf: bootstrap.ry._eux
    field_1891: 2,
    // 783 obf: bootstrap.ry._euz
    field_3683: 3,
    // 783 obf: bootstrap.ry._pny
    field_4088: 4
};
// 783 mapped synthetic binding
const entries: Record<string, number> = records;
// 783 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 783 obf: bootstrap.ry.b
const method_5128 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 783 obf: bootstrap.ry.a
// 783 obf: bootstrap.ry
export const CreateSuggestNameStatus = records as typeof records & { method_3437: typeof method_5128 };
// 783 obf: bootstrap.ry._evc
CreateSuggestNameStatus.method_3437 = method_5128;

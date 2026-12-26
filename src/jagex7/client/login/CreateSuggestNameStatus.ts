// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.bgf._ews
    field_326: -2,
    // 855 obf: bootstrap.bgf._ewt
    field_3132: -3,
    // 855 obf: bootstrap.bgf._ewv
    field_1146: 2,
    // 855 obf: bootstrap.bgf._eww
    field_3133: 3,
    // 855 obf: bootstrap.bgf._qob
    field_3134: 4
};
// 855 mapped synthetic binding
const entries: Record<string, number> = records;
// 855 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 855 obf: bootstrap.bgf.c
const method_4783 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.bgf.a
// 855 obf: bootstrap.bgf
export const CreateSuggestNameStatus = records as typeof records & { method_2902: typeof method_4783 };
// 855 obf: bootstrap.bgf._ewz
CreateSuggestNameStatus.method_2902 = method_4783;

// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.ni._ews
    field_326: -2,
    // 855 obf: bootstrap.ni._ewt
    field_3132: -3,
    // 855 obf: bootstrap.ni._ewv
    field_1146: 2,
    // 855 obf: bootstrap.ni._eww
    field_3133: 3,
    // 855 obf: bootstrap.ni._dza
    field_1157: 4,
    // 855 obf: bootstrap.ni._mnd
    field_3140: 5,
    // 855 obf: bootstrap.ni._mnf
    field_3141: 6,
    // 855 obf: bootstrap.ni._mnh
    field_3142: 7,
    // 855 obf: bootstrap.ni._mnj
    field_3143: 8
};
// 855 mapped synthetic binding
const entries: Record<string, number> = records;
// 855 mapped synthetic binding
const byId = new Array<number | undefined>(20);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 855 obf: bootstrap.ni.c
const method_4785 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.ni.a
// 855 obf: bootstrap.ni
export const CreateNameValidateReply = records as typeof records & { method_2902: typeof method_4785 };
// 855 obf: bootstrap.ni._ewz
CreateNameValidateReply.method_2902 = method_4785;

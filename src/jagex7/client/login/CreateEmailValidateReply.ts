// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.vw._ews
    field_326: -2,
    // 855 obf: bootstrap.vw._ewt
    field_3132: -3,
    // 855 obf: bootstrap.vw._ewv
    field_1146: 2,
    // 855 obf: bootstrap.vw._eww
    field_3133: 3,
    // 855 obf: bootstrap.vw._ewx
    field_3152: 21,
    // 855 obf: bootstrap.vw._ewy
    field_3151: 20
};
// 855 mapped synthetic binding
const entries: Record<string, number> = records;
// 855 mapped synthetic binding
const byId = new Array<number | undefined>(10);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 855 obf: bootstrap.vw.c
const method_4790 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.vw.a
// 855 obf: bootstrap.vw
export const CreateEmailValidateReply = records as typeof records & { method_2902: typeof method_4790 };
// 855 obf: bootstrap.vw._ewz
CreateEmailValidateReply.method_2902 = method_4790;

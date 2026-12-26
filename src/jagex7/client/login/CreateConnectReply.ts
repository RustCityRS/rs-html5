// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.btf._xhb
    field_3162: -1,
    // 855 obf: bootstrap.btf._ews
    field_326: -2,
    // 855 obf: bootstrap.btf._ewt
    field_3132: -3,
    // 855 obf: bootstrap.btf._xhd
    field_3163: -4,
    // 855 obf: bootstrap.btf._luk
    field_3164: -5,
    // 855 obf: bootstrap.btf._ewv
    field_1146: 2,
    // 855 obf: bootstrap.btf._eww
    field_3133: 3,
    // 855 obf: bootstrap.btf._xhe
    field_3165: 7,
    // 855 obf: bootstrap.btf._kkd
    field_3149: 9,
    // 855 obf: bootstrap.btf._xhf
    field_3166: 37
};
// 855 mapped synthetic binding
const entries: Record<string, number> = records;
// 855 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 855 obf: bootstrap.btf.c
const method_4788 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.btf.a
// 855 obf: bootstrap.btf
export const CreateConnectReply = records as typeof records & { method_2902: typeof method_4788 };
// 855 obf: bootstrap.btf._ewz
CreateConnectReply.method_2902 = method_4788;

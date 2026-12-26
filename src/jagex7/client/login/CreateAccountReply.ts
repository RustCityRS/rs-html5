// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.oe._ews
    field_326: -2,
    // 855 obf: bootstrap.oe._ewt
    field_3132: -3,
    // 855 obf: bootstrap.oe._ewv
    field_1146: 2,
    // 855 obf: bootstrap.oe._eww
    field_3133: 3,
    // 855 obf: bootstrap.oe._kju
    field_3144: 4,
    // 855 obf: bootstrap.oe._kjw
    field_3145: 5,
    // 855 obf: bootstrap.oe._kjy
    field_3146: 6,
    // 855 obf: bootstrap.oe._kjz
    field_3147: 7,
    // 855 obf: bootstrap.oe._kkb
    field_3148: 8,
    // 855 obf: bootstrap.oe._kkd
    field_3149: 9,
    // 855 obf: bootstrap.oe._kkf
    field_3150: 10,
    // 855 obf: bootstrap.oe._ewy
    field_3151: 20,
    // 855 obf: bootstrap.oe._ewx
    field_3152: 21,
    // 855 obf: bootstrap.oe._kkg
    field_3153: 30,
    // 855 obf: bootstrap.oe._kki
    field_3154: 31,
    // 855 obf: bootstrap.oe._kkk
    field_3155: 32,
    // 855 obf: bootstrap.oe._kkl
    field_3156: 33,
    // 855 obf: bootstrap.oe._kkm
    field_3157: 34,
    // 855 obf: bootstrap.oe._kkn
    field_3158: 38
};
// 855 mapped synthetic binding
const entries: Record<string, number> = records;
// 855 mapped synthetic binding
const byId = new Array<number | undefined>(40);
for (const key in entries) {
    byId[entries[key]] = entries[key];
}

// 855 obf: bootstrap.oe.c
const method_4786 = (id: number): boolean => {
    if (byId[id] === undefined) {
        return false;
    }
    return true;
};
// 855 obf: bootstrap.oe.a
// 855 obf: bootstrap.oe
export const CreateAccountReply = records as typeof records & { method_2902: typeof method_4786 };
// 855 obf: bootstrap.oe._ewz
CreateAccountReply.method_2902 = method_4786;

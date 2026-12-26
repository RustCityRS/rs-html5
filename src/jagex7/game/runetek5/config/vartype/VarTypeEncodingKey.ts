// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.hw._jcn
    field_2988: { serialID: 1 },
    // 855 obf: bootstrap.hw._jco
    field_2989: { serialID: 2 },
    // 855 obf: bootstrap.hw._jcq
    field_2990: { serialID: 3 },
    // 855 obf: bootstrap.hw._jcs
    field_2991: { serialID: 4 },
    // 855 obf: bootstrap.hw._jcu
    field_2992: { serialID: 5 },
    // 855 obf: bootstrap.hw._jcv
    field_2993: { serialID: 7 },
    // 855 obf: bootstrap.hw._jcx
    field_2994: { serialID: 110 }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 obf: bootstrap.hw.a
// 855 obf: bootstrap.hw
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 855 obf: bootstrap.hw.b
const method_4775 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 855 obf: bootstrap.hw.getByID
VarTypeEncodingKey.getByID = method_4775;

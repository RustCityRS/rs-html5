// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.gx._jcl
    field_3514: { serialID: 1 },
    // 854 obf: bootstrap.gx._jcn
    field_3515: { serialID: 2 },
    // 854 obf: bootstrap.gx._jco
    field_3516: { serialID: 3 },
    // 854 obf: bootstrap.gx._jcp
    field_3517: { serialID: 4 },
    // 854 obf: bootstrap.gx._jcq
    field_3518: { serialID: 5 },
    // 854 obf: bootstrap.gx._jcs
    field_3519: { serialID: 7 },
    // 854 obf: bootstrap.gx._jcu
    field_3520: { serialID: 110 }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 obf: bootstrap.gx.a
// 854 obf: bootstrap.gx
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 854 obf: bootstrap.gx.b
const method_4989 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 854 obf: bootstrap.gx.getByID
VarTypeEncodingKey.getByID = method_4989;

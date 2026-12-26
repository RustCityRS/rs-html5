// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bhr._iyw
    field_2840: { serialID: 1 },
    // 822 obf: bootstrap.bhr._iyx
    field_2841: { serialID: 2 },
    // 822 obf: bootstrap.bhr._iyz
    field_2842: { serialID: 3 },
    // 822 obf: bootstrap.bhr._izb
    field_2843: { serialID: 4 },
    // 822 obf: bootstrap.bhr._izc
    field_2844: { serialID: 5 },
    // 822 obf: bootstrap.bhr._izd
    field_2845: { serialID: 7 },
    // 822 obf: bootstrap.bhr._izf
    field_2846: { serialID: 110 }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 obf: bootstrap.bhr.a
// 822 obf: bootstrap.bhr
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 822 obf: bootstrap.bhr.b
const method_4739 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 822 obf: bootstrap.bhr.getByID
VarTypeEncodingKey.getByID = method_4739;

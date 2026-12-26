// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bwa._irk
    field_3896: { serialID: 1 },
    // 783 obf: bootstrap.bwa._irm
    field_3897: { serialID: 2 },
    // 783 obf: bootstrap.bwa._irn
    field_3898: { serialID: 3 },
    // 783 obf: bootstrap.bwa._irp
    field_3899: { serialID: 4 },
    // 783 obf: bootstrap.bwa._irr
    field_3900: { serialID: 5 },
    // 783 obf: bootstrap.bwa._irs
    field_3901: { serialID: 7 },
    // 783 obf: bootstrap.bwa._iru
    field_3902: { serialID: 110 }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 obf: bootstrap.bwa.a
// 783 obf: bootstrap.bwa
export const VarTypeEncodingKey = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 783 obf: bootstrap.bwa.b
const method_4957 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 783 obf: bootstrap.bwa.getByID
VarTypeEncodingKey.getByID = method_4957;

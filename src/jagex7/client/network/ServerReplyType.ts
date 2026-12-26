// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.biy._eab
    field_4131: { field_4132: 0 },
    // 831 obf: bootstrap.biy._eae
    field_4133: { field_4132: 1 },
    // 831 obf: bootstrap.biy._eaf
    field_4134: { field_4132: 2 },
    // 831 obf: bootstrap.biy._eah
    field_4135: { field_4132: 3 },
    // 831 obf: bootstrap.biy._eai
    field_4136: { field_4132: 4 },
    // 831 obf: bootstrap.biy._eak
    field_4137: { field_4132: 5 },
    // 831 obf: bootstrap.biy._eam
    field_4138: { field_4132: 6 },
    // 831 obf: bootstrap.biy._ean
    field_4139: { field_4132: 7 },
    // 831 obf: bootstrap.biy._eap
    field_4140: { field_4132: 8 },
    // 831 obf: bootstrap.biy._eaq
    field_4141: { field_4132: 9 },
    // 831 obf: bootstrap.biy._ear
    field_4142: { field_4132: 10 }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 831 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_4132] = entry;
    namesById[entry.field_4132] = key;
}

// 831 obf: bootstrap.biy.d
// 831 obf: bootstrap.biy
export const ServerReplyType = records as typeof records & {
    field_285: (Entry | undefined)[];
    field_286: (string | undefined)[];
};
// 831 obf: bootstrap.biy._eas
ServerReplyType.field_285 = byId;
// 831 obf: bootstrap.biy._eat
ServerReplyType.field_286 = namesById;

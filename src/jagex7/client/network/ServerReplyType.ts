// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bbi._dzs
    field_3491: { field_3492: 0 },
    // 822 obf: bootstrap.bbi._dzv
    field_3493: { field_3492: 1 },
    // 822 obf: bootstrap.bbi._dzw
    field_3494: { field_3492: 2 },
    // 822 obf: bootstrap.bbi._dzy
    field_3495: { field_3492: 3 },
    // 822 obf: bootstrap.bbi._dzz
    field_3496: { field_3492: 4 },
    // 822 obf: bootstrap.bbi._eaa
    field_3497: { field_3492: 5 },
    // 822 obf: bootstrap.bbi._eab
    field_3498: { field_3492: 6 },
    // 822 obf: bootstrap.bbi._eac
    field_3499: { field_3492: 7 },
    // 822 obf: bootstrap.bbi._eae
    field_3500: { field_3492: 8 },
    // 822 obf: bootstrap.bbi._eaf
    field_3501: { field_3492: 9 },
    // 822 obf: bootstrap.bbi._eah
    field_3502: { field_3492: 10 }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 822 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3492] = entry;
    namesById[entry.field_3492] = key;
}

// 822 obf: bootstrap.bbi.e
// 822 obf: bootstrap.bbi
export const ServerReplyType = records as typeof records & {
    field_2023: (Entry | undefined)[];
    field_2354: (string | undefined)[];
};
// 822 obf: bootstrap.bbi._eaj
ServerReplyType.field_2023 = byId;
// 822 obf: bootstrap.bbi._eal
ServerReplyType.field_2354 = namesById;

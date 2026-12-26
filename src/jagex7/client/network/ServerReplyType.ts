// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.io._dwt
    field_3650: { field_3651: 0 },
    // 855 obf: bootstrap.io._dww
    field_3652: { field_3651: 1 },
    // 855 obf: bootstrap.io._dwy
    field_3653: { field_3651: 2 },
    // 855 obf: bootstrap.io._dwz
    field_3654: { field_3651: 3 },
    // 855 obf: bootstrap.io._dxb
    field_3655: { field_3651: 4 },
    // 855 obf: bootstrap.io._dxc
    field_3656: { field_3651: 5 },
    // 855 obf: bootstrap.io._dxd
    field_3657: { field_3651: 6 },
    // 855 obf: bootstrap.io._dxe
    field_3658: { field_3651: 7 },
    // 855 obf: bootstrap.io._dxf
    field_3659: { field_3651: 8 },
    // 855 obf: bootstrap.io._dxg
    field_3660: { field_3651: 9 },
    // 855 obf: bootstrap.io._dxh
    field_3661: { field_3651: 10 }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 855 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3651] = entry;
    namesById[entry.field_3651] = key;
}

// 855 obf: bootstrap.io.b
// 855 obf: bootstrap.io
export const ServerReplyType = records as typeof records & {
    field_1556: (Entry | undefined)[];
    field_2686: (string | undefined)[];
};
// 855 obf: bootstrap.io._dxj
ServerReplyType.field_1556 = byId;
// 855 obf: bootstrap.io._dxl
ServerReplyType.field_2686 = namesById;

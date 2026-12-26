// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.brt._dxi
    field_4117: { field_4118: 0 },
    // 854 obf: bootstrap.brt._dxl
    field_4119: { field_4118: 1 },
    // 854 obf: bootstrap.brt._dxm
    field_4120: { field_4118: 2 },
    // 854 obf: bootstrap.brt._dxo
    field_4121: { field_4118: 3 },
    // 854 obf: bootstrap.brt._dxp
    field_4122: { field_4118: 4 },
    // 854 obf: bootstrap.brt._dxq
    field_4123: { field_4118: 5 },
    // 854 obf: bootstrap.brt._dxs
    field_4124: { field_4118: 6 },
    // 854 obf: bootstrap.brt._dxu
    field_4125: { field_4118: 7 },
    // 854 obf: bootstrap.brt._dxv
    field_4126: { field_4118: 8 },
    // 854 obf: bootstrap.brt._dxw
    field_4127: { field_4118: 9 },
    // 854 obf: bootstrap.brt._dxx
    field_4128: { field_4118: 10 }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 854 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_4118] = entry;
    namesById[entry.field_4118] = key;
}

// 854 obf: bootstrap.brt.d
// 854 obf: bootstrap.brt
export const ServerReplyType = records as typeof records & {
    field_2580: (Entry | undefined)[];
    field_2581: (string | undefined)[];
};
// 854 obf: bootstrap.brt._dxy
ServerReplyType.field_2580 = byId;
// 854 obf: bootstrap.brt._dxz
ServerReplyType.field_2581 = namesById;

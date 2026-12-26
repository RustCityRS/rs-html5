// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bs._dxg
    field_2313: { field_2314: 0 },
    // 858 obf: bootstrap.bs._dxj
    field_2315: { field_2314: 1 },
    // 858 obf: bootstrap.bs._dxl
    field_2316: { field_2314: 2 },
    // 858 obf: bootstrap.bs._dxn
    field_2317: { field_2314: 3 },
    // 858 obf: bootstrap.bs._dxp
    field_2318: { field_2314: 4 },
    // 858 obf: bootstrap.bs._dxr
    field_2319: { field_2314: 5 },
    // 858 obf: bootstrap.bs._dxt
    field_2320: { field_2314: 6 },
    // 858 obf: bootstrap.bs._dxv
    field_2321: { field_2314: 7 },
    // 858 obf: bootstrap.bs._dxx
    field_2322: { field_2314: 8 },
    // 858 obf: bootstrap.bs._dxy
    field_2323: { field_2314: 9 },
    // 858 obf: bootstrap.bs._dxz
    field_2324: { field_2314: 10 }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 858 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2314] = entry;
    namesById[entry.field_2314] = key;
}

// 858 obf: bootstrap.bs.c
// 858 obf: bootstrap.bs
export const ServerReplyType = records as typeof records & {
    byId: (Entry | undefined)[];
    namesById: (string | undefined)[];
};
// 858 obf: bootstrap.bs._sb
ServerReplyType.byId = byId;
// 858 obf: bootstrap.bs._dya
ServerReplyType.namesById = namesById;

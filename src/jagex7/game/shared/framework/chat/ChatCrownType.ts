// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bjp._ewy
    NONE: {
        serialID: 0,
        field_2262: -1,
        field_2263: false,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._iyz
    field_2265: {
        serialID: 1,
        field_2262: 0,
        field_2263: true,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._izb
    field_2266: {
        serialID: 2,
        field_2262: 1,
        field_2263: true,
        field_2264: false
    },
    // 858 obf: bootstrap.bjp._izd
    field_2267: {
        serialID: 3,
        field_2262: 8,
        field_2263: true,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._ize
    field_2268: {
        serialID: 4,
        field_2262: 9,
        field_2263: false,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._izf
    field_2269: {
        serialID: 5,
        field_2262: 10,
        field_2263: true,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._izg
    field_2270: {
        serialID: 6,
        field_2262: 11,
        field_2263: false,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._izi
    field_2271: {
        serialID: 7,
        field_2262: 12,
        field_2263: false,
        field_2264: true
    },
    // 858 obf: bootstrap.bjp._izk
    field_2272: {
        serialID: 8,
        field_2262: 13,
        field_2263: false,
        field_2264: true
    }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 obf: bootstrap.bjp.a
// 858 obf: bootstrap.bjp
export const ChatCrownType = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 858 obf: bootstrap.bjp.b
const method_4047 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 858 obf: bootstrap.bjp.getByID
ChatCrownType.getByID = method_4047;

// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.hp._fao
    field_288: {
        serialID: 0,
        field_4118: -1,
        field_4119: false,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbd
    field_4121: {
        serialID: 1,
        field_4118: 0,
        field_4119: true,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbe
    field_4122: {
        serialID: 2,
        field_4118: 1,
        field_4119: true,
        field_4120: false
    },
    // 831 obf: bootstrap.hp._jbf
    field_4123: {
        serialID: 3,
        field_4118: 8,
        field_4119: true,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbh
    field_4124: {
        serialID: 4,
        field_4118: 9,
        field_4119: false,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbj
    field_4125: {
        serialID: 5,
        field_4118: 10,
        field_4119: true,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbk
    field_4126: {
        serialID: 6,
        field_4118: 11,
        field_4119: false,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbl
    field_4127: {
        serialID: 7,
        field_4118: 12,
        field_4119: false,
        field_4120: true
    },
    // 831 obf: bootstrap.hp._jbn
    field_4128: {
        serialID: 8,
        field_4118: 13,
        field_4119: false,
        field_4120: true
    }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 obf: bootstrap.hp.a
// 831 obf: bootstrap.hp
export const ChatCrownType = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 831 obf: bootstrap.hp.b
const method_5063 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 831 obf: bootstrap.hp.getByID
ChatCrownType.getByID = method_5063;

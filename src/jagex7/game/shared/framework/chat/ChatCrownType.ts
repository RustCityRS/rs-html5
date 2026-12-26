// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.bik._exp
    field_648: {
        serialID: 0,
        field_2849: -1,
        field_2850: false,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._iyy
    field_2852: {
        serialID: 1,
        field_2849: 0,
        field_2850: true,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._iyz
    field_2853: {
        serialID: 2,
        field_2849: 1,
        field_2850: true,
        field_2851: false
    },
    // 854 obf: bootstrap.bik._iza
    field_2854: {
        serialID: 3,
        field_2849: 8,
        field_2850: true,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._izb
    field_2855: {
        serialID: 4,
        field_2849: 9,
        field_2850: false,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._izd
    field_2856: {
        serialID: 5,
        field_2849: 10,
        field_2850: true,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._ize
    field_2857: {
        serialID: 6,
        field_2849: 11,
        field_2850: false,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._izf
    field_2858: {
        serialID: 7,
        field_2849: 12,
        field_2850: false,
        field_2851: true
    },
    // 854 obf: bootstrap.bik._izh
    field_2859: {
        serialID: 8,
        field_2849: 13,
        field_2850: false,
        field_2851: true
    }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 obf: bootstrap.bik.a
// 854 obf: bootstrap.bik
export const ChatCrownType = records as typeof records & {
    getByID(id: number): Entry | null;
};

// 854 obf: bootstrap.bik.b
const method_4729 = (id: number): Entry | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.serialID === id) {
            return entry;
        }
    }
    return null;
};
// 854 obf: bootstrap.bik.getByID
ChatCrownType.getByID = method_4729;

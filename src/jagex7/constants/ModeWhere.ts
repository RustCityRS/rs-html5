// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.bmn._gef
    field_1115: {
        id: 4,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._gej
    field_1117: {
        id: 3,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._gel
    field_1118: {
        id: 5,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._gen
    field_1119: {
        id: 2,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._gep
    field_1120: {
        id: 1,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._geq
    field_1121: {
        id: 6,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._ges
    field_1122: {
        id: 0,
        field_1116: false ? {} : ''
    },
    // 855 obf: bootstrap.bmn._geu
    field_1123: {
        id: 10,
        field_1116: false ? {} : ''
    }
};
// 855 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 855 obf: bootstrap.bmn.a
// 855 obf: bootstrap.bmn
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_1112(value: ModeWhere): boolean;
};

// 855 obf: bootstrap.bmn.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 855 obf: bootstrap.bmn._gew
ModeWhere.method_1112 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_1120 ||
        arg0 === ModeWhere.field_1119 ||
        arg0 === ModeWhere.field_1117 ||
        arg0 === ModeWhere.field_1118 ||
        arg0 === ModeWhere.field_1121 ||
        arg0 == ModeWhere.field_1123
    );
};

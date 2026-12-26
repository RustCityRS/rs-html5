// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.bnt._gek
    field_1056: {
        id: 4,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._geo
    field_1058: {
        id: 3,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._geq
    field_1059: {
        id: 5,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._ger
    field_1060: {
        id: 2,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._geu
    field_1061: {
        id: 1,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._gev
    field_1062: {
        id: 6,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._gex
    field_1063: {
        id: 0,
        field_1057: false ? {} : ''
    },
    // 854 obf: bootstrap.bnt._gez
    field_1064: {
        id: 10,
        field_1057: false ? {} : ''
    }
};
// 854 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 854 obf: bootstrap.bnt.a
// 854 obf: bootstrap.bnt
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_990(value: ModeWhere): boolean;
};

// 854 obf: bootstrap.bnt.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 854 obf: bootstrap.bnt._gfb
ModeWhere.method_990 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_1061 ||
        arg0 === ModeWhere.field_1060 ||
        arg0 === ModeWhere.field_1058 ||
        arg0 === ModeWhere.field_1059 ||
        arg0 === ModeWhere.field_1062 ||
        arg0 == ModeWhere.field_1064
    );
};

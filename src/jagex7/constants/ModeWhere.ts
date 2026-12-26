// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bif._gcy
    field_1167: {
        id: 4,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdb
    field_1169: {
        id: 3,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdd
    field_1170: {
        id: 5,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gde
    field_1171: {
        id: 2,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdg
    field_1172: {
        id: 1,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdh
    field_1173: {
        id: 6,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdi
    field_1174: {
        id: 0,
        field_1168: false ? {} : ''
    },
    // 789 obf: bootstrap.bif._gdj
    field_1175: {
        id: 10,
        field_1168: false ? {} : ''
    }
};
// 789 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 789 obf: bootstrap.bif.a
// 789 obf: bootstrap.bif
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_1101(value: ModeWhere): boolean;
};

// 789 obf: bootstrap.bif.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 789 obf: bootstrap.bif._gdl
ModeWhere.method_1101 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_1172 ||
        arg0 === ModeWhere.field_1171 ||
        arg0 === ModeWhere.field_1169 ||
        arg0 === ModeWhere.field_1170 ||
        arg0 === ModeWhere.field_1173 ||
        arg0 == ModeWhere.field_1175
    );
};

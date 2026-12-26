// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bpd._fzu
    field_546: {
        id: 4,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._fzy
    field_547: {
        id: 3,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gaa
    field_548: {
        id: 5,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gab
    field_549: {
        id: 2,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gac
    field_550: {
        id: 1,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gae
    field_551: {
        id: 6,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gaf
    field_552: {
        id: 0,
        field_172: false ? {} : ''
    },
    // 783 obf: bootstrap.bpd._gag
    field_553: {
        id: 10,
        field_172: false ? {} : ''
    }
};
// 783 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 783 obf: bootstrap.bpd.a
// 783 obf: bootstrap.bpd
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_396(value: ModeWhere): boolean;
};

// 783 obf: bootstrap.bpd.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 783 obf: bootstrap.bpd._gai
ModeWhere.method_396 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_550 ||
        arg0 === ModeWhere.field_549 ||
        arg0 === ModeWhere.field_547 ||
        arg0 === ModeWhere.field_548 ||
        arg0 === ModeWhere.field_551 ||
        arg0 == ModeWhere.field_553
    );
};

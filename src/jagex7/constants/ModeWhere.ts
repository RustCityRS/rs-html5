// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.blt._gab
    field_548: {
        id: 4,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gae
    field_550: {
        id: 3,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gaf
    field_551: {
        id: 5,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gag
    field_552: {
        id: 2,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gah
    field_553: {
        id: 1,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gai
    field_554: {
        id: 6,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gak
    field_555: {
        id: 0,
        field_549: false ? {} : ''
    },
    // 780 obf: bootstrap.blt._gal
    field_556: {
        id: 10,
        field_549: false ? {} : ''
    }
};
// 780 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 780 obf: bootstrap.blt.a
// 780 obf: bootstrap.blt
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_385(value: ModeWhere): boolean;
};

// 780 obf: bootstrap.blt.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 780 obf: bootstrap.blt._gan
ModeWhere.method_385 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_553 ||
        arg0 === ModeWhere.field_552 ||
        arg0 === ModeWhere.field_550 ||
        arg0 === ModeWhere.field_551 ||
        arg0 === ModeWhere.field_554 ||
        arg0 == ModeWhere.field_556
    );
};

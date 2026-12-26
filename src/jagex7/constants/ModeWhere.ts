// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.blf._ggs
    field_361: {
        id: 4,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ggv
    field_363: {
        id: 3,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ggw
    field_364: {
        id: 5,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ggx
    field_365: {
        id: 2,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ggz
    field_366: {
        id: 1,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ghb
    field_367: {
        id: 6,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ghd
    field_368: {
        id: 0,
        field_362: false ? {} : ''
    },
    // 831 obf: bootstrap.blf._ghf
    field_369: {
        id: 10,
        field_362: false ? {} : ''
    }
};
// 831 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 831 obf: bootstrap.blf.a
// 831 obf: bootstrap.blf
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_43(value: ModeWhere): boolean;
};

// 831 obf: bootstrap.blf.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 831 obf: bootstrap.blf._ghg
ModeWhere.method_43 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_366 ||
        arg0 === ModeWhere.field_365 ||
        arg0 === ModeWhere.field_363 ||
        arg0 === ModeWhere.field_364 ||
        arg0 === ModeWhere.field_367 ||
        arg0 == ModeWhere.field_369
    );
};

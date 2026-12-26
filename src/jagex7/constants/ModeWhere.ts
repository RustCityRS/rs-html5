// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bhq._gfp
    field_1291: {
        id: 4,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfs
    field_1293: {
        id: 3,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfu
    field_1294: {
        id: 5,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfv
    field_1295: {
        id: 2,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfw
    field_1296: {
        id: 1,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfy
    field_1297: {
        id: 6,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gfz
    field_1298: {
        id: 0,
        field_1292: false ? {} : ''
    },
    // 822 obf: bootstrap.bhq._gga
    field_1299: {
        id: 10,
        field_1292: false ? {} : ''
    }
};
// 822 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 822 obf: bootstrap.bhq.a
// 822 obf: bootstrap.bhq
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_1281(value: ModeWhere): boolean;
};

// 822 obf: bootstrap.bhq.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 822 obf: bootstrap.bhq._ggb
ModeWhere.method_1281 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.field_1296 ||
        arg0 === ModeWhere.field_1295 ||
        arg0 === ModeWhere.field_1293 ||
        arg0 === ModeWhere.field_1294 ||
        arg0 === ModeWhere.field_1297 ||
        arg0 == ModeWhere.field_1299
    );
};

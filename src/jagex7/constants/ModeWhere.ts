// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.buv._gdk
    LOCAL: {
        id: 4,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdn
    WTWIP: {
        id: 3,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdp
    WTI: {
        id: 5,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdr
    WTQA: {
        id: 2,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gds
    WTRC: {
        id: 1,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdu
    INTBETA: {
        id: 6,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdv
    LIVE: {
        id: 0,
        debugname: false ? {} : ''
    },
    // 858 obf: bootstrap.buv._gdw
    DEMO: {
        id: 10,
        debugname: false ? {} : ''
    }
};
// 858 mapped synthetic type
export type ModeWhere = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, ModeWhere> = records;
// 858 obf: bootstrap.buv.a
// 858 obf: bootstrap.buv
export const ModeWhere = records as typeof records & {
    getByID(id: number): ModeWhere | null;
    method_945(value: ModeWhere): boolean;
};

// 858 obf: bootstrap.buv.getByID
ModeWhere.getByID = (id: number): ModeWhere | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

// 858 obf: bootstrap.buv._gdy
ModeWhere.method_945 = (arg0: ModeWhere): boolean => {
    return (
        arg0 === ModeWhere.WTRC ||
        arg0 === ModeWhere.WTQA ||
        arg0 === ModeWhere.WTWIP ||
        arg0 === ModeWhere.WTI ||
        arg0 === ModeWhere.INTBETA ||
        arg0 == ModeWhere.DEMO
    );
};

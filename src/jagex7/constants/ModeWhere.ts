// 858 bootstrap.buv (module 300)
const ModeWhereEntries = {
    LOCAL: {
        id: 4,
        debugname: ''
    },
    WTWIP: {
        id: 3,
        debugname: ''
    },
    WTI: {
        id: 5,
        debugname: ''
    },
    WTQA: {
        id: 2,
        debugname: ''
    },
    WTRC: {
        id: 1,
        debugname: ''
    },
    INTBETA: {
        id: 6,
        debugname: ''
    },
    LIVE: {
        id: 0,
        debugname: ''
    },
    DEMO: {
        id: 10,
        debugname: ''
    }
};
export const ModeWhere = ModeWhereEntries as typeof ModeWhereEntries & { getByID: (c?: any) => any; member3669: (b?: any) => boolean };
ModeWhere.getByID = function (c) {
    for (let d in ModeWhere) {
        const b = ModeWhere[d];
        if (b.id === c) {
            return b;
        }
    }
    return null;
};
ModeWhere.member3669 = function (b) {
    return (
        b === ModeWhere.WTRC ||
        b === ModeWhere.WTQA ||
        b === ModeWhere.WTWIP ||
        b === ModeWhere.WTI ||
        b === ModeWhere.INTBETA ||
        b == ModeWhere.DEMO
    );
};

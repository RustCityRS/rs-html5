// 858 bootstrap.tv (module 676)
const VarLifetimeEntries = {
    TEMPORARY: {
        serialID: 0
    },
    PERMANENT: {
        serialID: 1
    },
    SERVERPERMANENT: {
        serialID: 2
    }
};
export const VarLifetime = VarLifetimeEntries as typeof VarLifetimeEntries & { getByID: typeof b };
const b = function (e) {
    for (let c in VarLifetime) {
        const d = VarLifetime[c];
        if (d.serialID === e) {
            return d;
        }
    }
    return null;
};
VarLifetime.getByID = b;

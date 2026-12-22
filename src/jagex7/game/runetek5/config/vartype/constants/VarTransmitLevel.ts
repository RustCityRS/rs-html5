// 858 bootstrap.lm (module 442)
const VarTransmitLevelEntries = {
    NEVER: {
        serialID: 0
    },
    ON_SET_DIFFERENT: {
        serialID: 1
    },
    ON_SET_ALWAYS: {
        serialID: 2
    }
};
export const VarTransmitLevel = VarTransmitLevelEntries as typeof VarTransmitLevelEntries & { getByID: typeof getByID };
const getByID = function (id) {
    for (let d in VarTransmitLevel) {
        const c = VarTransmitLevel[d];
        if (c.serialID === id) {
            return c;
        }
    }
    return null;
};
VarTransmitLevel.getByID = getByID;

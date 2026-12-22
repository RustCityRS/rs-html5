// 858 bootstrap.bpg (module 246)
const VarTypeEncodingKeyEntries = {
    DEBUGNAME: {
        serialID: 1
    },
    DOMAIN: {
        serialID: 2
    },
    TYPE: {
        serialID: 3
    },
    LIFETIME: {
        serialID: 4
    },
    TRANSMITLEVEL: {
        serialID: 5
    },
    DOMAINDEFAULT: {
        serialID: 7
    },
    CLIENTCODE: {
        serialID: 110
    }
};
export const VarTypeEncodingKey = VarTypeEncodingKeyEntries as typeof VarTypeEncodingKeyEntries & { getByID: typeof getByID };
const getByID = function (e) {
    for (let c in VarTypeEncodingKey) {
        const d = VarTypeEncodingKey[c];
        if (d.serialID === e) {
            return d;
        }
    }
    return null;
};
VarTypeEncodingKey.getByID = getByID;

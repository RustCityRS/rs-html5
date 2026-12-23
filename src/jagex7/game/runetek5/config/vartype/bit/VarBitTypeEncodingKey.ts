// 858 bootstrap.bsu (module 239)
export const VarBitTypeEncodingKey = {
    BASEVAR: {
        serialID: 1
    },
    BITS: {
        serialID: 2
    },
    getByID(id: number) {
        for (const type of [VarBitTypeEncodingKey.BASEVAR, VarBitTypeEncodingKey.BITS]) {
            if (type.serialID === id) {
                return type;
            }
        }
        return null;
    }
};

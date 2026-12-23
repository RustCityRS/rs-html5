// 858 bootstrap.bpg (module 246)
export interface VarTypeEncodingKey {
    readonly serialID: number;
}

export const VarTypeEncodingKey = {
    DEBUGNAME: { serialID: 1 },
    DOMAIN: { serialID: 2 },
    TYPE: { serialID: 3 },
    LIFETIME: { serialID: 4 },
    TRANSMITLEVEL: { serialID: 5 },
    DOMAINDEFAULT: { serialID: 7 },
    CLIENTCODE: { serialID: 110 },
    getByID(id: number): VarTypeEncodingKey | null {
        for (const entry of Object.values(VarTypeEncodingKey)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;

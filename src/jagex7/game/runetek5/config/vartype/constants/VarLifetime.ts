// 858 bootstrap.tv (module 676)
export interface VarLifetime {
    readonly serialID: number;
}

export const VarLifetime = {
    TEMPORARY: { serialID: 0 },
    PERMANENT: { serialID: 1 },
    SERVERPERMANENT: { serialID: 2 },
    getByID(id: number): VarLifetime | null {
        for (const entry of Object.values(VarLifetime)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;

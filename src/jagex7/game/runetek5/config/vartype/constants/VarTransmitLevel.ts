// 858 bootstrap.lm (module 442)
export interface VarTransmitLevel {
    readonly serialID: number;
}

export const VarTransmitLevel = {
    NEVER: { serialID: 0 },
    ON_SET_DIFFERENT: { serialID: 1 },
    ON_SET_ALWAYS: { serialID: 2 },
    getByID(id: number): VarTransmitLevel | null {
        for (const entry of Object.values(VarTransmitLevel)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;

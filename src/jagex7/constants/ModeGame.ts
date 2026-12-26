// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.bay._qqo
    field_1080: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 854 obf: bootstrap.bay._vex
    field_2199: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 854 obf: bootstrap.bay._vez
    field_2200: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 854 obf: bootstrap.bay._qqq
    field_1078: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 854 obf: bootstrap.bay._vfa
    field_2201: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 854 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 854 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 854 obf: bootstrap.bay.a
// 854 obf: bootstrap.bay
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 854 obf: bootstrap.bay.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

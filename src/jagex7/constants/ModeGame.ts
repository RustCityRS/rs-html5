// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.ot._pyg
    field_1232: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 789 obf: bootstrap.ot._ucp
    field_3394: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 789 obf: bootstrap.ot._ucq
    field_3395: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 789 obf: bootstrap.ot._pyh
    field_1230: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 789 obf: bootstrap.ot._ucs
    field_3396: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 789 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 789 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 789 obf: bootstrap.ot.a
// 789 obf: bootstrap.ot
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 789 obf: bootstrap.ot.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

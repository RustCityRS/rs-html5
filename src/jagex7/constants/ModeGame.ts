// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.wr._qov
    field_385: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 831 obf: bootstrap.wr._vch
    field_2499: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 831 obf: bootstrap.wr._vci
    field_2500: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 831 obf: bootstrap.wr._qox
    field_383: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 831 obf: bootstrap.wr._vck
    field_2501: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 831 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 831 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 831 obf: bootstrap.wr.a
// 831 obf: bootstrap.wr
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 831 obf: bootstrap.wr.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

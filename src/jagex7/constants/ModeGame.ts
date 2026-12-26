// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.bdf._pqc
    field_707: {
        field_2009: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 780 obf: bootstrap.bdf._tqv
    field_2054: {
        field_2009: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 780 obf: bootstrap.bdf._tqw
    field_2055: {
        field_2009: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 780 obf: bootstrap.bdf._pqe
    field_705: {
        field_2009: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 780 obf: bootstrap.bdf._tqx
    field_2056: {
        field_2009: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 780 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 780 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 780 obf: bootstrap.bdf.b
// 780 obf: bootstrap.bdf
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 780 obf: bootstrap.bdf.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

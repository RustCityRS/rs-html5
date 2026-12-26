// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.ben._pqd
    field_573: {
        field_1820: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 783 obf: bootstrap.ben._trv
    field_1821: {
        field_1820: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 783 obf: bootstrap.ben._trw
    field_1822: {
        field_1820: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 783 obf: bootstrap.ben._pqe
    field_571: {
        field_1820: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 783 obf: bootstrap.ben._trx
    field_1823: {
        field_1820: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 783 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 783 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 783 obf: bootstrap.ben.b
// 783 obf: bootstrap.ben
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 783 obf: bootstrap.ben.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

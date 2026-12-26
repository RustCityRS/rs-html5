// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.ccq._qqj
    field_1710: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 855 obf: bootstrap.ccq._veo
    field_2687: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 855 obf: bootstrap.ccq._veq
    field_2688: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 855 obf: bootstrap.ccq._qql
    field_1708: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 855 obf: bootstrap.ccq._ves
    field_2689: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 855 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 855 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 855 obf: bootstrap.ccq.a
// 855 obf: bootstrap.ccq
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 855 obf: bootstrap.ccq.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

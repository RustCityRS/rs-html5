// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.buy._qpe
    RUNESCAPE: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 858 obf: bootstrap.buy._vdm
    STELLARDAWN: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 858 obf: bootstrap.buy._vdo
    ALTERNATEREALITY: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 858 obf: bootstrap.buy._qpg
    TRANSFORMERS: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 858 obf: bootstrap.buy._vdq
    SCRATCH: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 858 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 858 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 858 obf: bootstrap.buy.a
// 858 obf: bootstrap.buy
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 858 obf: bootstrap.buy.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

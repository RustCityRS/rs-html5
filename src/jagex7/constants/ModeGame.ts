// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bgr._qhj
    field_1394: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    // 822 obf: bootstrap.bgr._urz
    field_2693: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    // 822 obf: bootstrap.bgr._usb
    field_2694: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    // 822 obf: bootstrap.bgr._qhk
    field_1392: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    // 822 obf: bootstrap.bgr._usc
    field_2695: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
// 822 mapped synthetic type
export type ModeGame = (typeof records)[keyof typeof records];
// 822 mapped synthetic binding
const entries: Record<string, ModeGame> = records;
// 822 obf: bootstrap.bgr.a
// 822 obf: bootstrap.bgr
export const ModeGame = records as typeof records & {
    getByID(id: number): ModeGame | null;
};

// 822 obf: bootstrap.bgr.getByID
ModeGame.getByID = (id: number): ModeGame | null => {
    for (const key in entries) {
        const entry = entries[key];
        if (entry.id === id) {
            return entry;
        }
    }
    return null;
};

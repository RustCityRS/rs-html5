// 858 bootstrap.buy (module 439)
const ModeGameEntries = {
    RUNESCAPE: {
        domain$0: 'runescape',
        title: 'RuneScape',
        id: 0
    },
    STELLARDAWN: {
        domain$0: 'stellardawn',
        title: 'Stellar Dawn',
        id: 1
    },
    ALTERNATEREALITY: {
        domain$0: 'alternatereality',
        title: 'Alternate Reality',
        id: 2
    },
    TRANSFORMERS: {
        domain$0: 'transformers',
        title: 'Transformers',
        id: 3
    },
    SCRATCH: {
        domain$0: 'scratch',
        title: 'Scratch',
        id: 4
    }
};
export const ModeGame = ModeGameEntries as typeof ModeGameEntries & { getByID: (c?: any) => any };
ModeGame.getByID = function (c) {
    for (let b in ModeGame) {
        const d = ModeGame[b];
        if (d.id === c) {
            return d;
        }
    }
    return null;
};

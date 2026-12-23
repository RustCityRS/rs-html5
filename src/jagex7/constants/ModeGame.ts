// 858 bootstrap.buy (module 439)

export interface ModeGame {
    readonly domain$0: string;
    readonly title: string;
    readonly id: number;
}

export const ModeGame = {
    RUNESCAPE: { domain$0: 'runescape', title: 'RuneScape', id: 0 },
    STELLARDAWN: { domain$0: 'stellardawn', title: 'Stellar Dawn', id: 1 },
    ALTERNATEREALITY: { domain$0: 'alternatereality', title: 'Alternate Reality', id: 2 },
    TRANSFORMERS: { domain$0: 'transformers', title: 'Transformers', id: 3 },
    SCRATCH: { domain$0: 'scratch', title: 'Scratch', id: 4 },

    getByID(id: number | undefined): ModeGame | null {
        for (const game of Object.values(ModeGame)) {
            if (typeof game !== 'function' && game.id === id) {
                return game;
            }
        }
        return null;
    }
} as const;

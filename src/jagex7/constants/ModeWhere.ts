// 858 bootstrap.buv (module 300)

export interface ModeWhere {
    readonly id: number;
    readonly debugname: string;
}

export const ModeWhere = {
    LOCAL: { id: 4, debugname: '' },
    WTWIP: { id: 3, debugname: '' },
    WTI: { id: 5, debugname: '' },
    WTQA: { id: 2, debugname: '' },
    WTRC: { id: 1, debugname: '' },
    INTBETA: { id: 6, debugname: '' },
    LIVE: { id: 0, debugname: '' },
    DEMO: { id: 10, debugname: '' },

    getByID(id: number | undefined): ModeWhere | null {
        for (const mode of Object.values(ModeWhere)) {
            if (typeof mode !== 'function' && mode.id === id) {
                return mode;
            }
        }
        return null;
    },

    member3669(mode: ModeWhere): boolean {
        return (
            mode === ModeWhere.WTRC ||
            mode === ModeWhere.WTQA ||
            mode === ModeWhere.WTWIP ||
            mode === ModeWhere.WTI ||
            mode === ModeWhere.INTBETA ||
            mode === ModeWhere.DEMO
        );
    }
} as const;

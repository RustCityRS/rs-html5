// 858 bootstrap.bjp (module 704)
export interface ChatCrownType {
    readonly serialID: number;
    readonly id: number;
    readonly moderator: boolean;
    readonly ignorable: boolean;
}

export const ChatCrownType = {
    NONE: {
        serialID: 0,
        id: -1,
        moderator: false,
        ignorable: true
    },
    PLAYER_MOD: {
        serialID: 1,
        id: 0,
        moderator: true,
        ignorable: true
    },
    STAFF_MOD: {
        serialID: 2,
        id: 1,
        moderator: true,
        ignorable: false
    },
    LOCAL_MOD: {
        serialID: 3,
        id: 8,
        moderator: true,
        ignorable: true
    },
    PREMIER_CLUB: {
        serialID: 4,
        id: 9,
        moderator: false,
        ignorable: true
    },
    PREMIER_CLUB_PLAYER_MOD: {
        serialID: 5,
        id: 10,
        moderator: true,
        ignorable: true
    },
    IRONMAN: {
        serialID: 6,
        id: 11,
        moderator: false,
        ignorable: true
    },
    HARDCORE: {
        serialID: 7,
        id: 12,
        moderator: false,
        ignorable: true
    },
    HARDCORE_IRONMAN: {
        serialID: 8,
        id: 13,
        moderator: false,
        ignorable: true
    },
    getByID(id: number): ChatCrownType | null {
        for (const entry of Object.values(ChatCrownType)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;

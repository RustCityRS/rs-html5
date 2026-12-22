// 858 bootstrap.pq (module 620)
import { MiniMenuActionType } from './MiniMenuActionType';
import type { MiniMenuEntry } from './MiniMenuEntry';

interface MenuAction {
    readonly id: number;
    readonly type?: number;
    member9411?: MenuAction;
    execute?(entry: ReturnType<typeof MiniMenuEntry>): void;
}

const actions = {
    TGT_LOC: {
        id: 2,
        type: MiniMenuActionType.LOC
    },
    OP_LOC1: {
        id: 3,
        type: MiniMenuActionType.LOC
    },
    OP_LOC2: {
        id: 4,
        type: MiniMenuActionType.LOC
    },
    OP_LOC3: {
        id: 5,
        type: MiniMenuActionType.LOC
    },
    OP_LOC4: {
        id: 6,
        type: MiniMenuActionType.LOC
    },
    TGT_NPC: {
        id: 8,
        type: MiniMenuActionType.NPC
    },
    OP_NPC1: {
        id: 9,
        type: MiniMenuActionType.NPC
    },
    OP_NPC2: {
        id: 10,
        type: MiniMenuActionType.NPC
    },
    OP_NPC3: {
        id: 11,
        type: MiniMenuActionType.NPC
    },
    OP_NPC4: {
        id: 12,
        type: MiniMenuActionType.NPC
    },
    OP_NPC5: {
        id: 13,
        type: MiniMenuActionType.NPC
    },
    TGT_PLAYER: {
        id: 15,
        type: MiniMenuActionType.PLAYER
    },
    TGT_SELF: {
        id: 16,
        type: MiniMenuActionType.SELF
    },
    TGT_OBJ: {
        id: 17,
        type: MiniMenuActionType.OBJ
    },
    OP_OBJ1: {
        id: 18,
        type: MiniMenuActionType.OBJ
    },
    OP_OBJ2: {
        id: 19,
        type: MiniMenuActionType.OBJ
    },
    OP_OBJ3: {
        id: 20,
        type: MiniMenuActionType.OBJ
    },
    OP_OBJ4: {
        id: 21,
        type: MiniMenuActionType.OBJ
    },
    OP_OBJ5: {
        id: 22,
        type: MiniMenuActionType.OBJ
    },
    WALK: {
        id: 23
    },
    TGT_BUTTON: {
        id: 25,
        type: MiniMenuActionType.INTERFACE
    },
    PAUSE_BUTTON: {
        id: 30,
        type: MiniMenuActionType.INTERFACE
    },
    OP_PLAYER1: {
        id: 44,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER2: {
        id: 45,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER3: {
        id: 46,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER4: {
        id: 47,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER5: {
        id: 48,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER6: {
        id: 49,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER7: {
        id: 50,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER8: {
        id: 51,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER9: {
        id: 52,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER10: {
        id: 53,
        type: MiniMenuActionType.PLAYER
    },
    IF_BUTTONX1: {
        id: 57,
        type: MiniMenuActionType.INTERFACE
    },
    IF_BUTTONT: {
        id: 58,
        type: MiniMenuActionType.INTERFACE
    },
    TGT_GROUND: {
        id: 59
    },
    FACE_SQUARE: {
        id: 60
    },
    OP_LOC5: {
        id: 1001,
        type: MiniMenuActionType.LOC
    },
    OP_LOC6: {
        id: 1002,
        type: MiniMenuActionType.LOC
    },
    OP_NPC6: {
        id: 1003,
        type: MiniMenuActionType.NPC
    },
    OP_OBJ6: {
        id: 1004,
        type: MiniMenuActionType.OBJ
    },
    CANCEL: {
        id: 1006
    },
    IF_BUTTONX2: {
        id: 1007,
        type: MiniMenuActionType.INTERFACE
    },
    OP_MAPELEMENT1: {
        id: 1008,
        type: MiniMenuActionType.MAP
    },
    OP_MAPELEMENT2: {
        id: 1009,
        type: MiniMenuActionType.MAP
    },
    OP_MAPELEMENT3: {
        id: 1010,
        type: MiniMenuActionType.MAP
    },
    OP_MAPELEMENT4: {
        id: 1011,
        type: MiniMenuActionType.MAP
    },
    OP_MAPELEMENT5: {
        id: 1012,
        type: MiniMenuActionType.MAP
    },
    OP_NPC1_LOWPRIORITY: {
        id: 9 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_NPC2_LOWPRIORITY: {
        id: 10 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_NPC3_LOWPRIORITY: {
        id: 11 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_NPC4_LOWPRIORITY: {
        id: 12 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_NPC5_LOWPRIORITY: {
        id: 13 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_NPC6_LOWPRIORITY: {
        id: 1003 + 2000,
        type: MiniMenuActionType.NPC
    },
    OP_PLAYER1_LOWPRIORITY: {
        id: 44 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER2_LOWPRIORITY: {
        id: 45 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER3_LOWPRIORITY: {
        id: 46 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER4_LOWPRIORITY: {
        id: 47 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER5_LOWPRIORITY: {
        id: 48 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER6_LOWPRIORITY: {
        id: 49 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER7_LOWPRIORITY: {
        id: 50 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER8_LOWPRIORITY: {
        id: 51 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER9_LOWPRIORITY: {
        id: 52 + 2000,
        type: MiniMenuActionType.PLAYER
    },
    OP_PLAYER10_LOWPRIORITY: {
        id: 53 + 2000,
        type: MiniMenuActionType.PLAYER
    }
};
export const MiniMenuAction: Record<keyof typeof actions, MenuAction> = actions;
MiniMenuAction.OP_NPC1.member9411 = MiniMenuAction.OP_NPC1_LOWPRIORITY;
MiniMenuAction.OP_NPC2.member9411 = MiniMenuAction.OP_NPC2_LOWPRIORITY;
MiniMenuAction.OP_NPC3.member9411 = MiniMenuAction.OP_NPC3_LOWPRIORITY;
MiniMenuAction.OP_NPC4.member9411 = MiniMenuAction.OP_NPC4_LOWPRIORITY;
MiniMenuAction.OP_NPC5.member9411 = MiniMenuAction.OP_NPC5_LOWPRIORITY;
MiniMenuAction.OP_NPC6.member9411 = MiniMenuAction.OP_NPC6_LOWPRIORITY;

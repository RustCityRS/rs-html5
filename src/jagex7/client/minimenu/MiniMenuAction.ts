import { MiniMenuActionType } from './MiniMenuActionType';
import type { MiniMenuEntry } from './MiniMenuEntry';

export type MiniMenuAction = {
    readonly id: number;
    readonly type?: number;
    field_2114?: MiniMenuAction;
    execute?: (arg0: MiniMenuEntry) => void;
};

// 858 obf: bootstrap.pq.a
// 858 obf: bootstrap.pq
export const MiniMenuAction: {
    readonly TGT_LOC: MiniMenuAction;
    readonly OP_LOC1: MiniMenuAction;
    readonly OP_LOC2: MiniMenuAction;
    readonly OP_LOC3: MiniMenuAction;
    readonly OP_LOC4: MiniMenuAction;
    readonly TGT_NPC: MiniMenuAction;
    readonly OP_NPC1: MiniMenuAction;
    readonly OP_NPC2: MiniMenuAction;
    readonly OP_NPC3: MiniMenuAction;
    readonly OP_NPC4: MiniMenuAction;
    readonly OP_NPC5: MiniMenuAction;
    readonly TGT_PLAYER: MiniMenuAction;
    readonly TGT_SELF: MiniMenuAction;
    readonly TGT_OBJ: MiniMenuAction;
    readonly OP_OBJ1: MiniMenuAction;
    readonly OP_OBJ2: MiniMenuAction;
    readonly OP_OBJ3: MiniMenuAction;
    readonly OP_OBJ4: MiniMenuAction;
    readonly OP_OBJ5: MiniMenuAction;
    readonly WALK: MiniMenuAction;
    readonly TGT_BUTTON: MiniMenuAction;
    readonly PAUSE_BUTTON: MiniMenuAction;
    readonly OP_PLAYER1: MiniMenuAction;
    readonly OP_PLAYER2: MiniMenuAction;
    readonly OP_PLAYER3: MiniMenuAction;
    readonly OP_PLAYER4: MiniMenuAction;
    readonly OP_PLAYER5: MiniMenuAction;
    readonly OP_PLAYER6: MiniMenuAction;
    readonly OP_PLAYER7: MiniMenuAction;
    readonly OP_PLAYER8: MiniMenuAction;
    readonly OP_PLAYER9: MiniMenuAction;
    readonly OP_PLAYER10: MiniMenuAction;
    readonly IF_BUTTONX1: MiniMenuAction;
    readonly IF_BUTTONT: MiniMenuAction;
    readonly TGT_GROUND: MiniMenuAction;
    readonly FACE_SQUARE: MiniMenuAction;
    readonly OP_LOC5: MiniMenuAction;
    readonly OP_LOC6: MiniMenuAction;
    readonly OP_NPC6: MiniMenuAction;
    readonly OP_OBJ6: MiniMenuAction;
    readonly CANCEL: MiniMenuAction;
    readonly IF_BUTTONX2: MiniMenuAction;
    readonly OP_MAPELEMENT1: MiniMenuAction;
    readonly OP_MAPELEMENT2: MiniMenuAction;
    readonly OP_MAPELEMENT3: MiniMenuAction;
    readonly OP_MAPELEMENT4: MiniMenuAction;
    readonly OP_MAPELEMENT5: MiniMenuAction;
    readonly OP_NPC1_LOWPRIORITY: MiniMenuAction;
    readonly OP_NPC2_LOWPRIORITY: MiniMenuAction;
    readonly OP_NPC3_LOWPRIORITY: MiniMenuAction;
    readonly OP_NPC4_LOWPRIORITY: MiniMenuAction;
    readonly OP_NPC5_LOWPRIORITY: MiniMenuAction;
    readonly OP_NPC6_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER1_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER2_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER3_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER4_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER5_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER6_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER7_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER8_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER9_LOWPRIORITY: MiniMenuAction;
    readonly OP_PLAYER10_LOWPRIORITY: MiniMenuAction;
} = {
    // 858 obf: bootstrap.pq._njs
    TGT_LOC: {
        id: 2,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._chl
    OP_LOC1: {
        id: 3,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._chn
    OP_LOC2: {
        id: 4,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._cho
    OP_LOC3: {
        id: 5,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._chq
    OP_LOC4: {
        id: 6,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._njt
    TGT_NPC: {
        id: 8,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._chb
    OP_NPC1: {
        id: 9,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._chc
    OP_NPC2: {
        id: 10,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._che
    OP_NPC3: {
        id: 11,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._chg
    OP_NPC4: {
        id: 12,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._chh
    OP_NPC5: {
        id: 13,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nju
    TGT_PLAYER: {
        id: 15,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._njw
    TGT_SELF: {
        id: 16,
        type: MiniMenuActionType.SELF
    },
    // 858 obf: bootstrap.pq._njx
    TGT_OBJ: {
        id: 17,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._chw
    OP_OBJ1: {
        id: 18,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._chx
    OP_OBJ2: {
        id: 19,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._chy
    OP_OBJ3: {
        id: 20,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._chz
    OP_OBJ4: {
        id: 21,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._cib
    OP_OBJ5: {
        id: 22,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._njy
    WALK: { id: 23 },
    // 858 obf: bootstrap.pq._nka
    TGT_BUTTON: {
        id: 25,
        type: MiniMenuActionType.INTERFACE
    },
    // 858 obf: bootstrap.pq._nkc
    PAUSE_BUTTON: {
        id: 30,
        type: MiniMenuActionType.INTERFACE
    },
    // 858 obf: bootstrap.pq._nkd
    OP_PLAYER1: {
        id: 44,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkf
    OP_PLAYER2: {
        id: 45,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkh
    OP_PLAYER3: {
        id: 46,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nki
    OP_PLAYER4: {
        id: 47,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkj
    OP_PLAYER5: {
        id: 48,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkk
    OP_PLAYER6: {
        id: 49,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkl
    OP_PLAYER7: {
        id: 50,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkn
    OP_PLAYER8: {
        id: 51,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nko
    OP_PLAYER9: {
        id: 52,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkp
    OP_PLAYER10: {
        id: 53,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nkr
    IF_BUTTONX1: {
        id: 57,
        type: MiniMenuActionType.INTERFACE
    },
    // 858 obf: bootstrap.pq._nks
    IF_BUTTONT: {
        id: 58,
        type: MiniMenuActionType.INTERFACE
    },
    // 858 obf: bootstrap.pq._nku
    TGT_GROUND: { id: 59 },
    // 858 obf: bootstrap.pq._nkv
    FACE_SQUARE: { id: 60 },
    // 858 obf: bootstrap.pq._chs
    OP_LOC5: {
        id: 1001,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._chu
    OP_LOC6: {
        id: 1002,
        type: MiniMenuActionType.LOC
    },
    // 858 obf: bootstrap.pq._chj
    OP_NPC6: {
        id: 1003,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._cic
    OP_OBJ6: {
        id: 1004,
        type: MiniMenuActionType.OBJ
    },
    // 858 obf: bootstrap.pq._ced
    CANCEL: { id: 1006 },
    // 858 obf: bootstrap.pq._nkx
    IF_BUTTONX2: {
        id: 1007,
        type: MiniMenuActionType.INTERFACE
    },
    // 858 obf: bootstrap.pq._nkz
    OP_MAPELEMENT1: {
        id: 1008,
        type: MiniMenuActionType.MAP
    },
    // 858 obf: bootstrap.pq._nla
    OP_MAPELEMENT2: {
        id: 1009,
        type: MiniMenuActionType.MAP
    },
    // 858 obf: bootstrap.pq._nlb
    OP_MAPELEMENT3: {
        id: 1010,
        type: MiniMenuActionType.MAP
    },
    // 858 obf: bootstrap.pq._nlc
    OP_MAPELEMENT4: {
        id: 1011,
        type: MiniMenuActionType.MAP
    },
    // 858 obf: bootstrap.pq._nle
    OP_MAPELEMENT5: {
        id: 1012,
        type: MiniMenuActionType.MAP
    },
    // 858 obf: bootstrap.pq._nlg
    OP_NPC1_LOWPRIORITY: {
        id: 2009,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nlh
    OP_NPC2_LOWPRIORITY: {
        id: 2010,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nli
    OP_NPC3_LOWPRIORITY: {
        id: 2011,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nlj
    OP_NPC4_LOWPRIORITY: {
        id: 2012,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nll
    OP_NPC5_LOWPRIORITY: {
        id: 2013,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nlm
    OP_NPC6_LOWPRIORITY: {
        id: 3003,
        type: MiniMenuActionType.NPC
    },
    // 858 obf: bootstrap.pq._nln
    OP_PLAYER1_LOWPRIORITY: {
        id: 2044,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlp
    OP_PLAYER2_LOWPRIORITY: {
        id: 2045,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlr
    OP_PLAYER3_LOWPRIORITY: {
        id: 2046,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlt
    OP_PLAYER4_LOWPRIORITY: {
        id: 2047,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlu
    OP_PLAYER5_LOWPRIORITY: {
        id: 2048,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlv
    OP_PLAYER6_LOWPRIORITY: {
        id: 2049,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlw
    OP_PLAYER7_LOWPRIORITY: {
        id: 2050,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nly
    OP_PLAYER8_LOWPRIORITY: {
        id: 2051,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nlz
    OP_PLAYER9_LOWPRIORITY: {
        id: 2052,
        type: MiniMenuActionType.PLAYER
    },
    // 858 obf: bootstrap.pq._nmb
    OP_PLAYER10_LOWPRIORITY: {
        id: 2053,
        type: MiniMenuActionType.PLAYER
    }
};
// 858 obf: bootstrap.pq._chb._chk
MiniMenuAction.OP_NPC1.field_2114 = MiniMenuAction.OP_NPC1_LOWPRIORITY;
// 858 obf: bootstrap.pq._chc._chk
MiniMenuAction.OP_NPC2.field_2114 = MiniMenuAction.OP_NPC2_LOWPRIORITY;
// 858 obf: bootstrap.pq._che._chk
MiniMenuAction.OP_NPC3.field_2114 = MiniMenuAction.OP_NPC3_LOWPRIORITY;
// 858 obf: bootstrap.pq._chg._chk
MiniMenuAction.OP_NPC4.field_2114 = MiniMenuAction.OP_NPC4_LOWPRIORITY;
// 858 obf: bootstrap.pq._chh._chk
MiniMenuAction.OP_NPC5.field_2114 = MiniMenuAction.OP_NPC5_LOWPRIORITY;
// 858 obf: bootstrap.pq._chj._chk
MiniMenuAction.OP_NPC6.field_2114 = MiniMenuAction.OP_NPC6_LOWPRIORITY;

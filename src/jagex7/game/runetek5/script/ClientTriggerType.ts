// 858 obf: bootstrap.bfr
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_1679>>;

// 858 obf: bootstrap.bfr.a
const field_4072 = {
    // 858 obf: bootstrap.bfr._ecw
    field_1613: 10,
    // 858 obf: bootstrap.bfr._ecx
    OPWORLDMAPELEMENT1: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 858 obf: bootstrap.bfr._ecz
    OPWORLDMAPELEMENT2: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 858 obf: bootstrap.bfr._eda
    OPWORLDMAPELEMENT3: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 858 obf: bootstrap.bfr._edb
    OPWORLDMAPELEMENT4: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 858 obf: bootstrap.bfr._edc
    OPWORLDMAPELEMENT5: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 858 obf: bootstrap.bfr._ede
    WORLDMAPELEMENTMOUSEOVER: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 858 obf: bootstrap.bfr._edf
    WORLDMAPELEMENTMOUSELEAVE: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 858 obf: bootstrap.bfr._edg
    WORLDMAPELEMENTMOUSEREPEAT: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 858 obf: bootstrap.bfr._edh
    VIDEO_END: {
        name: 'video_end',
        id: 18
    },
    // 858 obf: bootstrap.bfr._edi
    JCOINS_UPDATED: {
        name: 'jcoins_updated',
        id: 19
    },
    // 858 obf: bootstrap.bfr._edj
    CUTSCENE_SUBTITLE: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 858 obf: bootstrap.bfr._edk
    LOYALTY_UPDATED: {
        name: 'loyalty_updated',
        id: 21
    },
    // 858 obf: bootstrap.bfr._edl
    PROCESS_NPC: {
        name: 'process_npc',
        id: 22
    },
    // 858 obf: bootstrap.bfr._edn
    PROCESS_PLAYER: {
        name: 'process_player',
        id: 23
    },
    // 858 obf: bootstrap.bfr._edo
    IF_PROCESS_ACTIVE_NPC: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 858 obf: bootstrap.bfr._edp
    IF_PROCESS_ACTIVE_PLAYER: {
        name: 'if_process_active_player',
        id: 25
    },
    // 858 obf: bootstrap.bfr._edq
    IF_PROCESS_ACTIVE_LOC: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 858 obf: bootstrap.bfr._edr
    IF_PROCESS_ACTIVE_OBJ: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 858 obf: bootstrap.bfr._edt
    PROC: {
        name: 'proc',
        id: 73
    },
    // 858 obf: bootstrap.bfr._edv
    CLIENTSCRIPT: {
        name: 'clientscript',
        id: 76
    }
};

// 858 mapped synthetic type
type Entry = Extract<(typeof field_4072)[keyof typeof field_4072], object>;

// 858 obf: bootstrap.bfr.b
const method_3511 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_4072)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 858 obf: bootstrap.bfr._edw
(
    field_4072 as typeof field_4072 & {
        // 858 obf: bootstrap._edw
        method_1679(key: number): Entry | null;
    }
).method_1679 = method_3511;

// 858 obf: bootstrap.bfr
export const ClientTriggerType = field_4072 as typeof field_4072 & {
    // 858 obf: bootstrap._edw
    method_1679(key: number): Entry | null;
};

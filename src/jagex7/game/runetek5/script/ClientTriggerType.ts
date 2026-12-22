// 858 bootstrap.bfr (module 452)
const ClientTriggerTypeEntries = {
    member7290: 10,
    OPWORLDMAPELEMENT1: {
        name: 'opworldmapelement1',
        id: 10
    },
    OPWORLDMAPELEMENT2: {
        name: 'opworldmapelement2',
        id: 11
    },
    OPWORLDMAPELEMENT3: {
        name: 'opworldmapelement3',
        id: 12
    },
    OPWORLDMAPELEMENT4: {
        name: 'opworldmapelement4',
        id: 13
    },
    OPWORLDMAPELEMENT5: {
        name: 'opworldmapelement5',
        id: 14
    },
    WORLDMAPELEMENTMOUSEOVER: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    WORLDMAPELEMENTMOUSELEAVE: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    WORLDMAPELEMENTMOUSEREPEAT: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    VIDEO_END: {
        name: 'video_end',
        id: 18
    },
    JCOINS_UPDATED: {
        name: 'jcoins_updated',
        id: 19
    },
    CUTSCENE_SUBTITLE: {
        name: 'cutscene_subtitle',
        id: 20
    },
    LOYALTY_UPDATED: {
        name: 'loyalty_updated',
        id: 21
    },
    PROCESS_NPC: {
        name: 'process_npc',
        id: 22
    },
    PROCESS_PLAYER: {
        name: 'process_player',
        id: 23
    },
    IF_PROCESS_ACTIVE_NPC: {
        name: 'if_process_active_npc',
        id: 24
    },
    IF_PROCESS_ACTIVE_PLAYER: {
        name: 'if_process_active_player',
        id: 25
    },
    IF_PROCESS_ACTIVE_LOC: {
        name: 'if_process_active_loc',
        id: 26
    },
    IF_PROCESS_ACTIVE_OBJ: {
        name: 'if_process_active_obj',
        id: 27
    },
    PROC: {
        name: 'proc',
        id: 73
    },
    CLIENTSCRIPT: {
        name: 'clientscript',
        id: 76
    }
};
export const ClientTriggerType = ClientTriggerTypeEntries as typeof ClientTriggerTypeEntries & { member7312: typeof b };
const b = function (d) {
    for (const c of Object.values(ClientTriggerType)) {
        if (typeof c === 'object' && c.id === d) {
            return c;
        }
    }
    return null;
};
ClientTriggerType.member7312 = b;

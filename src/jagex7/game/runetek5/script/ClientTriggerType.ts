// 780 obf: bootstrap.bry
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_2671>>;

// 780 obf: bootstrap.bry.b
const field_5608 = {
    // 780 obf: bootstrap.bry._eav
    field_3101: 10,
    // 780 obf: bootstrap.bry._eax
    field_3102: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 780 obf: bootstrap.bry._eay
    field_3103: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 780 obf: bootstrap.bry._eaz
    field_3104: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 780 obf: bootstrap.bry._ebb
    field_3105: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 780 obf: bootstrap.bry._ebd
    field_3106: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 780 obf: bootstrap.bry._ebe
    field_3107: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 780 obf: bootstrap.bry._ebf
    field_3108: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 780 obf: bootstrap.bry._ebg
    field_3109: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 780 obf: bootstrap.bry._ebh
    field_1791: {
        name: 'video_end',
        id: 18
    },
    // 780 obf: bootstrap.bry._ebi
    field_3110: {
        name: 'jcoins_updated',
        id: 19
    },
    // 780 obf: bootstrap.bry._ebk
    field_3111: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 780 obf: bootstrap.bry._ebl
    field_3112: {
        name: 'loyalty_updated',
        id: 21
    },
    // 780 obf: bootstrap.bry._ebn
    field_3113: {
        name: 'process_npc',
        id: 22
    },
    // 780 obf: bootstrap.bry._ebo
    field_3114: {
        name: 'process_player',
        id: 23
    },
    // 780 obf: bootstrap.bry._ebp
    field_3115: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 780 obf: bootstrap.bry._ebq
    field_3116: {
        name: 'if_process_active_player',
        id: 25
    },
    // 780 obf: bootstrap.bry._ebr
    field_3117: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 780 obf: bootstrap.bry._ebt
    field_3118: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 780 obf: bootstrap.bry._ebu
    field_3119: {
        name: 'proc',
        id: 73
    },
    // 780 obf: bootstrap.bry._ebv
    field_3120: {
        name: 'clientscript',
        id: 76
    }
};

// 780 mapped synthetic type
type Entry = Extract<(typeof field_5608)[keyof typeof field_5608], object>;

// 780 obf: bootstrap.bry.a
const method_4516 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5608)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 780 obf: bootstrap.bry._ebx
(
    field_5608 as typeof field_5608 & {
        // 780 obf: bootstrap._ebx
        method_2671(key: number): Entry | null;
    }
).method_2671 = method_4516;

// 780 obf: bootstrap.bry
export const ClientTriggerType = field_5608 as typeof field_5608 & {
    // 780 obf: bootstrap._ebx
    method_2671(key: number): Entry | null;
};

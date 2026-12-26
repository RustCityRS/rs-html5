// 854 obf: bootstrap.ev
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_2463>>;

// 854 obf: bootstrap.ev.b
const field_5870 = {
    // 854 obf: bootstrap.ev._ecr
    field_3102: 10,
    // 854 obf: bootstrap.ev._ecs
    field_3103: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 854 obf: bootstrap.ev._ect
    field_3104: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 854 obf: bootstrap.ev._ecv
    field_3105: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 854 obf: bootstrap.ev._ecx
    field_3106: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 854 obf: bootstrap.ev._ecz
    field_3107: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 854 obf: bootstrap.ev._edb
    field_3108: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 854 obf: bootstrap.ev._edd
    field_3109: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 854 obf: bootstrap.ev._ede
    field_3110: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 854 obf: bootstrap.ev._edg
    field_3111: {
        name: 'video_end',
        id: 18
    },
    // 854 obf: bootstrap.ev._edi
    field_3112: {
        name: 'jcoins_updated',
        id: 19
    },
    // 854 obf: bootstrap.ev._edj
    field_3113: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 854 obf: bootstrap.ev._edl
    field_3114: {
        name: 'loyalty_updated',
        id: 21
    },
    // 854 obf: bootstrap.ev._edn
    field_3115: {
        name: 'process_npc',
        id: 22
    },
    // 854 obf: bootstrap.ev._edo
    field_3116: {
        name: 'process_player',
        id: 23
    },
    // 854 obf: bootstrap.ev._edp
    field_3117: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 854 obf: bootstrap.ev._edr
    field_3118: {
        name: 'if_process_active_player',
        id: 25
    },
    // 854 obf: bootstrap.ev._eds
    field_3119: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 854 obf: bootstrap.ev._edu
    field_3120: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 854 obf: bootstrap.ev._edv
    field_3121: {
        name: 'proc',
        id: 73
    },
    // 854 obf: bootstrap.ev._edx
    field_3122: {
        name: 'clientscript',
        id: 76
    }
};

// 854 mapped synthetic type
type Entry = Extract<(typeof field_5870)[keyof typeof field_5870], object>;

// 854 obf: bootstrap.ev.a
const method_4740 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5870)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 854 obf: bootstrap.ev._edy
(
    field_5870 as typeof field_5870 & {
        // 854 obf: bootstrap._edy
        method_2463(key: number): Entry | null;
    }
).method_2463 = method_4740;

// 854 obf: bootstrap.ev
export const ClientTriggerType = field_5870 as typeof field_5870 & {
    // 854 obf: bootstrap._edy
    method_2463(key: number): Entry | null;
};

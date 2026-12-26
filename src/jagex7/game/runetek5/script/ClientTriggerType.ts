// 783 obf: bootstrap.qs
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_2519>>;

// 783 obf: bootstrap.qs.a
const field_5598 = {
    // 783 obf: bootstrap.qs._dzx
    field_3019: 10,
    // 783 obf: bootstrap.qs._dzy
    field_3020: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 783 obf: bootstrap.qs._eaa
    field_3021: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 783 obf: bootstrap.qs._eac
    field_3022: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 783 obf: bootstrap.qs._eae
    field_3023: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 783 obf: bootstrap.qs._eag
    field_3024: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 783 obf: bootstrap.qs._eai
    field_3025: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 783 obf: bootstrap.qs._eak
    field_3026: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 783 obf: bootstrap.qs._eal
    field_3027: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 783 obf: bootstrap.qs._ean
    field_2431: {
        name: 'video_end',
        id: 18
    },
    // 783 obf: bootstrap.qs._eap
    field_3028: {
        name: 'jcoins_updated',
        id: 19
    },
    // 783 obf: bootstrap.qs._eaq
    field_3029: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 783 obf: bootstrap.qs._ear
    field_3030: {
        name: 'loyalty_updated',
        id: 21
    },
    // 783 obf: bootstrap.qs._eat
    field_3031: {
        name: 'process_npc',
        id: 22
    },
    // 783 obf: bootstrap.qs._eau
    field_3032: {
        name: 'process_player',
        id: 23
    },
    // 783 obf: bootstrap.qs._eaw
    field_3033: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 783 obf: bootstrap.qs._eay
    field_3034: {
        name: 'if_process_active_player',
        id: 25
    },
    // 783 obf: bootstrap.qs._eaz
    field_3035: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 783 obf: bootstrap.qs._ebb
    field_3036: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 783 obf: bootstrap.qs._ebd
    field_3037: {
        name: 'proc',
        id: 73
    },
    // 783 obf: bootstrap.qs._ebf
    field_3038: {
        name: 'clientscript',
        id: 76
    }
};

// 783 mapped synthetic type
type Entry = Extract<(typeof field_5598)[keyof typeof field_5598], object>;

// 783 obf: bootstrap.qs.b
const method_4534 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5598)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 783 obf: bootstrap.qs._ebh
(
    field_5598 as typeof field_5598 & {
        // 783 obf: bootstrap._ebh
        method_2519(key: number): Entry | null;
    }
).method_2519 = method_4534;

// 783 obf: bootstrap.qs
export const ClientTriggerType = field_5598 as typeof field_5598 & {
    // 783 obf: bootstrap._ebh
    method_2519(key: number): Entry | null;
};

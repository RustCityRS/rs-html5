// 831 obf: bootstrap.bzf
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_1912>>;

// 831 obf: bootstrap.bzf.b
const field_5558 = {
    // 831 obf: bootstrap.bzf._efl
    field_2356: 10,
    // 831 obf: bootstrap.bzf._efn
    field_2357: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 831 obf: bootstrap.bzf._efo
    field_2358: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 831 obf: bootstrap.bzf._efq
    field_2359: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 831 obf: bootstrap.bzf._efs
    field_2360: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 831 obf: bootstrap.bzf._eft
    field_2361: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 831 obf: bootstrap.bzf._efu
    field_2362: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 831 obf: bootstrap.bzf._efw
    field_2363: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 831 obf: bootstrap.bzf._efx
    field_2364: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 831 obf: bootstrap.bzf._efy
    field_2365: {
        name: 'video_end',
        id: 18
    },
    // 831 obf: bootstrap.bzf._efz
    field_2366: {
        name: 'jcoins_updated',
        id: 19
    },
    // 831 obf: bootstrap.bzf._egb
    field_2367: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 831 obf: bootstrap.bzf._egd
    field_2368: {
        name: 'loyalty_updated',
        id: 21
    },
    // 831 obf: bootstrap.bzf._ege
    field_2369: {
        name: 'process_npc',
        id: 22
    },
    // 831 obf: bootstrap.bzf._egg
    field_2370: {
        name: 'process_player',
        id: 23
    },
    // 831 obf: bootstrap.bzf._egi
    field_2371: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 831 obf: bootstrap.bzf._egj
    field_2372: {
        name: 'if_process_active_player',
        id: 25
    },
    // 831 obf: bootstrap.bzf._egl
    field_2373: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 831 obf: bootstrap.bzf._egn
    field_2374: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 831 obf: bootstrap.bzf._egp
    field_2375: {
        name: 'proc',
        id: 73
    },
    // 831 obf: bootstrap.bzf._egr
    field_2376: {
        name: 'clientscript',
        id: 76
    }
};

// 831 mapped synthetic type
type Entry = Extract<(typeof field_5558)[keyof typeof field_5558], object>;

// 831 obf: bootstrap.bzf.a
const method_4673 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5558)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 831 obf: bootstrap.bzf._egt
(
    field_5558 as typeof field_5558 & {
        // 831 obf: bootstrap._egt
        method_1912(key: number): Entry | null;
    }
).method_1912 = method_4673;

// 831 obf: bootstrap.bzf
export const ClientTriggerType = field_5558 as typeof field_5558 & {
    // 831 obf: bootstrap._egt
    method_1912(key: number): Entry | null;
};

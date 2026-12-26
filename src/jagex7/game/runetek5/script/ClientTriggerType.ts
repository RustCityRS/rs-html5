// 789 obf: bootstrap.blm
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_1864>>;

// 789 obf: bootstrap.blm.b
const field_5310 = {
    // 789 obf: bootstrap.blm._ecu
    field_1878: 10,
    // 789 obf: bootstrap.blm._ecw
    field_1879: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 789 obf: bootstrap.blm._ecy
    field_1880: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 789 obf: bootstrap.blm._eda
    field_1881: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 789 obf: bootstrap.blm._edb
    field_1882: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 789 obf: bootstrap.blm._edc
    field_1883: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 789 obf: bootstrap.blm._edd
    field_1884: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 789 obf: bootstrap.blm._edf
    field_1885: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 789 obf: bootstrap.blm._edg
    field_1886: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 789 obf: bootstrap.blm._edh
    field_1887: {
        name: 'video_end',
        id: 18
    },
    // 789 obf: bootstrap.blm._edi
    field_1888: {
        name: 'jcoins_updated',
        id: 19
    },
    // 789 obf: bootstrap.blm._edk
    field_1889: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 789 obf: bootstrap.blm._edl
    field_1890: {
        name: 'loyalty_updated',
        id: 21
    },
    // 789 obf: bootstrap.blm._edm
    field_1891: {
        name: 'process_npc',
        id: 22
    },
    // 789 obf: bootstrap.blm._edn
    field_1892: {
        name: 'process_player',
        id: 23
    },
    // 789 obf: bootstrap.blm._edo
    field_1893: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 789 obf: bootstrap.blm._edq
    field_1894: {
        name: 'if_process_active_player',
        id: 25
    },
    // 789 obf: bootstrap.blm._edr
    field_1895: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 789 obf: bootstrap.blm._edt
    field_1896: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 789 obf: bootstrap.blm._edu
    field_1897: {
        name: 'proc',
        id: 73
    },
    // 789 obf: bootstrap.blm._edw
    field_1898: {
        name: 'clientscript',
        id: 76
    }
};

// 789 mapped synthetic type
type Entry = Extract<(typeof field_5310)[keyof typeof field_5310], object>;

// 789 obf: bootstrap.blm.a
const method_4551 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5310)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 789 obf: bootstrap.blm._edy
(
    field_5310 as typeof field_5310 & {
        // 789 obf: bootstrap._edy
        method_1864(key: number): Entry | null;
    }
).method_1864 = method_4551;

// 789 obf: bootstrap.blm
export const ClientTriggerType = field_5310 as typeof field_5310 & {
    // 789 obf: bootstrap._edy
    method_1864(key: number): Entry | null;
};

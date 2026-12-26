// 855 obf: bootstrap.bff
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_1148>>;

// 855 obf: bootstrap.bff.b
const field_5178 = {
    // 855 obf: bootstrap.bff._eca
    field_1557: 10,
    // 855 obf: bootstrap.bff._ecb
    field_1558: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 855 obf: bootstrap.bff._ecc
    field_1559: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 855 obf: bootstrap.bff._ecd
    field_1560: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 855 obf: bootstrap.bff._ece
    field_1561: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 855 obf: bootstrap.bff._ecf
    field_1562: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 855 obf: bootstrap.bff._ecg
    field_1563: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 855 obf: bootstrap.bff._eci
    field_1564: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 855 obf: bootstrap.bff._ecj
    field_1565: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 855 obf: bootstrap.bff._eck
    field_1566: {
        name: 'video_end',
        id: 18
    },
    // 855 obf: bootstrap.bff._ecm
    field_1567: {
        name: 'jcoins_updated',
        id: 19
    },
    // 855 obf: bootstrap.bff._eco
    field_1568: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 855 obf: bootstrap.bff._ecq
    field_1569: {
        name: 'loyalty_updated',
        id: 21
    },
    // 855 obf: bootstrap.bff._ecs
    field_1570: {
        name: 'process_npc',
        id: 22
    },
    // 855 obf: bootstrap.bff._ect
    field_1571: {
        name: 'process_player',
        id: 23
    },
    // 855 obf: bootstrap.bff._ecu
    field_1572: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 855 obf: bootstrap.bff._ecw
    field_1573: {
        name: 'if_process_active_player',
        id: 25
    },
    // 855 obf: bootstrap.bff._ecx
    field_1574: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 855 obf: bootstrap.bff._ecz
    field_1575: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 855 obf: bootstrap.bff._edb
    field_1576: {
        name: 'proc',
        id: 73
    },
    // 855 obf: bootstrap.bff._edd
    field_1577: {
        name: 'clientscript',
        id: 76
    }
};

// 855 mapped synthetic type
type Entry = Extract<(typeof field_5178)[keyof typeof field_5178], object>;

// 855 obf: bootstrap.bff.a
const method_4451 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5178)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 855 obf: bootstrap.bff._ede
(
    field_5178 as typeof field_5178 & {
        // 855 obf: bootstrap._ede
        method_1148(key: number): Entry | null;
    }
).method_1148 = method_4451;

// 855 obf: bootstrap.bff
export const ClientTriggerType = field_5178 as typeof field_5178 & {
    // 855 obf: bootstrap._ede
    method_1148(key: number): Entry | null;
};

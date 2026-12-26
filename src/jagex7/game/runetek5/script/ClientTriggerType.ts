// 822 obf: bootstrap.vk
export type ClientTriggerType = NonNullable<ReturnType<typeof ClientTriggerType.method_2981>>;

// 822 obf: bootstrap.vk.b
const field_5984 = {
    // 822 obf: bootstrap.vk._efc
    field_3329: 10,
    // 822 obf: bootstrap.vk._efe
    field_3330: {
        name: 'opworldmapelement1',
        id: 10
    },
    // 822 obf: bootstrap.vk._efg
    field_3331: {
        name: 'opworldmapelement2',
        id: 11
    },
    // 822 obf: bootstrap.vk._efi
    field_3332: {
        name: 'opworldmapelement3',
        id: 12
    },
    // 822 obf: bootstrap.vk._efk
    field_3333: {
        name: 'opworldmapelement4',
        id: 13
    },
    // 822 obf: bootstrap.vk._efl
    field_3334: {
        name: 'opworldmapelement5',
        id: 14
    },
    // 822 obf: bootstrap.vk._efm
    field_3335: {
        name: 'worldmapelementmouseover',
        id: 15
    },
    // 822 obf: bootstrap.vk._efo
    field_3336: {
        name: 'worldmapelementmouseleave',
        id: 16
    },
    // 822 obf: bootstrap.vk._efq
    field_3337: {
        name: 'worldmapelementmouserepeat',
        id: 17
    },
    // 822 obf: bootstrap.vk._efr
    field_3338: {
        name: 'video_end',
        id: 18
    },
    // 822 obf: bootstrap.vk._eft
    field_3339: {
        name: 'jcoins_updated',
        id: 19
    },
    // 822 obf: bootstrap.vk._efv
    field_3340: {
        name: 'cutscene_subtitle',
        id: 20
    },
    // 822 obf: bootstrap.vk._efx
    field_3341: {
        name: 'loyalty_updated',
        id: 21
    },
    // 822 obf: bootstrap.vk._efz
    field_3342: {
        name: 'process_npc',
        id: 22
    },
    // 822 obf: bootstrap.vk._ega
    field_3343: {
        name: 'process_player',
        id: 23
    },
    // 822 obf: bootstrap.vk._egb
    field_3344: {
        name: 'if_process_active_npc',
        id: 24
    },
    // 822 obf: bootstrap.vk._egd
    field_3345: {
        name: 'if_process_active_player',
        id: 25
    },
    // 822 obf: bootstrap.vk._egf
    field_3346: {
        name: 'if_process_active_loc',
        id: 26
    },
    // 822 obf: bootstrap.vk._egg
    field_3347: {
        name: 'if_process_active_obj',
        id: 27
    },
    // 822 obf: bootstrap.vk._egh
    field_3348: {
        name: 'proc',
        id: 73
    },
    // 822 obf: bootstrap.vk._egi
    field_3349: {
        name: 'clientscript',
        id: 76
    }
};

// 822 mapped synthetic type
type Entry = Extract<(typeof field_5984)[keyof typeof field_5984], object>;

// 822 obf: bootstrap.vk.a
const method_4798 = (arg0: number): Entry | null => {
    for (const var1 of Object.values(field_5984)) {
        if (typeof var1 === 'object' && var1.id === arg0) {
            return var1;
        }
    }
    return null;
};
// 822 obf: bootstrap.vk._egj
(
    field_5984 as typeof field_5984 & {
        // 822 obf: bootstrap._egj
        method_2981(key: number): Entry | null;
    }
).method_2981 = method_4798;

// 822 obf: bootstrap.vk
export const ClientTriggerType = field_5984 as typeof field_5984 & {
    // 822 obf: bootstrap._egj
    method_2981(key: number): Entry | null;
};

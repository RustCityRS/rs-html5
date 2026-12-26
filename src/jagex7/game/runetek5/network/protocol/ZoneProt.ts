import type { Packet } from '../../../../bytepacking/Packet';
// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bci._flb
    LOC_ADD_CHANGE: {
        field_2196: 8,
        protSize: 6
    },
    // 858 obf: bootstrap.bci._fld
    LOC_DEL: {
        field_2196: 11,
        protSize: 2
    },
    // 858 obf: bootstrap.bci._fle
    LOC_CUSTOMISE: {
        field_2196: 1,
        protSize: -1
    },
    // 858 obf: bootstrap.bci._fli
    LOC_ANIM: {
        field_2196: 12,
        protSize: 7
    },
    // 858 obf: bootstrap.bci._flk
    OBJ_ADD: {
        field_2196: 4,
        protSize: 5
    },
    // 858 obf: bootstrap.bci._flm
    OBJ_DEL: {
        field_2196: 10,
        protSize: 3
    },
    // 858 obf: bootstrap.bci._flo
    MAP_PROJANIM: {
        field_2196: 7,
        protSize: 18
    },
    // 858 obf: bootstrap.bci._flq
    MAP_ANIM: {
        field_2196: 13,
        protSize: 10
    },
    // 858 obf: bootstrap.bci._flr
    OBJ_REVEAL: {
        field_2196: 2,
        protSize: 7
    },
    // 858 obf: bootstrap.bci._fls
    OBJ_COUNT: {
        field_2196: 9,
        protSize: 7
    },
    // 858 obf: bootstrap.bci._flu
    SOUND_AREA: {
        field_2196: 5,
        protSize: 8
    },
    // 858 obf: bootstrap.bci._mnl
    SOUND_VORBIS_AREA: {
        field_2196: 0,
        protSize: 9
    },
    // 858 obf: bootstrap.bci._flv
    MAP_PROJANIM_HALFSQ: {
        field_2196: 3,
        protSize: 21
    },
    // 858 obf: bootstrap.bci._flx
    LOC_PREFETCH: {
        field_2196: 6,
        protSize: 5
    },
    // 858 obf: bootstrap.bci._fly
    TEXT_COORD: {
        field_2196: 14,
        protSize: -1
    }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 858 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2196] = entry;
    namesById[entry.field_2196] = key;
}

// 858 obf: bootstrap.bci.c
// 858 obf: bootstrap.bci
export const ZoneProt = records as Record<keyof typeof records, Entry> & {
    byId: (Entry | undefined)[];
    namesById: (string | undefined)[];
};
// 858 obf: bootstrap.bci._sb
ZoneProt.byId = byId;
// 858 obf: bootstrap.bci._dya
ZoneProt.namesById = namesById;

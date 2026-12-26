import type { Packet } from '../bytepacking/Packet';
// 783 mapped synthetic binding
const records = {
    // 783 obf: bootstrap.bni._fjd
    field_2168: {
        field_3555: 1,
        field_2067: 6
    },
    // 783 obf: bootstrap.bni._fje
    field_2169: {
        field_3555: 0,
        field_2067: 2
    },
    // 783 obf: bootstrap.bni._fjg
    field_2170: {
        field_3555: 7,
        field_2067: -1
    },
    // 783 obf: bootstrap.bni._fjh
    field_2171: {
        field_3555: 13,
        field_2067: 7
    },
    // 783 obf: bootstrap.bni._fji
    field_2172: {
        field_3555: 4,
        field_2067: 5
    },
    // 783 obf: bootstrap.bni._fjj
    field_2173: {
        field_3555: 3,
        field_2067: 3
    },
    // 783 obf: bootstrap.bni._fjl
    field_2174: {
        field_3555: 10,
        field_2067: 18
    },
    // 783 obf: bootstrap.bni._fjm
    field_2175: {
        field_3555: 11,
        field_2067: 10
    },
    // 783 obf: bootstrap.bni._fjn
    field_2176: {
        field_3555: 12,
        field_2067: 7
    },
    // 783 obf: bootstrap.bni._fjo
    field_2177: {
        field_3555: 9,
        field_2067: 7
    },
    // 783 obf: bootstrap.bni._fjp
    field_2178: {
        field_3555: 5,
        field_2067: 8
    },
    // 783 obf: bootstrap.bni._lyt
    field_3556: {
        field_3555: 2,
        field_2067: 9
    },
    // 783 obf: bootstrap.bni._fjr
    field_2179: {
        field_3555: 6,
        field_2067: 21
    },
    // 783 obf: bootstrap.bni._fjs
    field_2180: {
        field_3555: 14,
        field_2067: 5
    },
    // 783 obf: bootstrap.bni._fjt
    field_2181: {
        field_3555: 8,
        field_2067: -1
    }
};
// 783 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_1925?: (arg0: Packet, arg1: number) => unknown };
// 783 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 783 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 783 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3555] = entry;
    namesById[entry.field_3555] = key;
}

// 783 obf: bootstrap.bni.d
// 783 obf: bootstrap.bni
export const class_49 = records as Record<keyof typeof records, Entry> & {
    field_820: (Entry | undefined)[];
    field_821: (string | undefined)[];
};
// 783 obf: bootstrap.bni._fmu
class_49.field_820 = byId;
// 783 obf: bootstrap.bni._fmw
class_49.field_821 = namesById;

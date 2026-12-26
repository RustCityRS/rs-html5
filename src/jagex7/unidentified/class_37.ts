import type { Packet } from '../bytepacking/Packet';
// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.bmq._flq
    field_2491: {
        field_2807: 4,
        field_2391: 6
    },
    // 854 obf: bootstrap.bmq._flr
    field_2492: {
        field_2807: 6,
        field_2391: 2
    },
    // 854 obf: bootstrap.bmq._flt
    field_2493: {
        field_2807: 13,
        field_2391: -1
    },
    // 854 obf: bootstrap.bmq._flu
    field_2494: {
        field_2807: 2,
        field_2391: 7
    },
    // 854 obf: bootstrap.bmq._flw
    field_2495: {
        field_2807: 11,
        field_2391: 5
    },
    // 854 obf: bootstrap.bmq._flx
    field_2496: {
        field_2807: 5,
        field_2391: 3
    },
    // 854 obf: bootstrap.bmq._fly
    field_2497: {
        field_2807: 7,
        field_2391: 18
    },
    // 854 obf: bootstrap.bmq._flz
    field_2498: {
        field_2807: 1,
        field_2391: 10
    },
    // 854 obf: bootstrap.bmq._fmb
    field_2499: {
        field_2807: 0,
        field_2391: 7
    },
    // 854 obf: bootstrap.bmq._fmd
    field_2500: {
        field_2807: 9,
        field_2391: 7
    },
    // 854 obf: bootstrap.bmq._fmf
    field_2501: {
        field_2807: 8,
        field_2391: 8
    },
    // 854 obf: bootstrap.bmq._mnl
    field_2808: {
        field_2807: 10,
        field_2391: 9
    },
    // 854 obf: bootstrap.bmq._fmh
    field_2502: {
        field_2807: 12,
        field_2391: 21
    },
    // 854 obf: bootstrap.bmq._fmj
    field_2503: {
        field_2807: 14,
        field_2391: 5
    },
    // 854 obf: bootstrap.bmq._fml
    field_2504: {
        field_2807: 3,
        field_2391: -1
    }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 854 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2807] = entry;
    namesById[entry.field_2807] = key;
}

// 854 obf: bootstrap.bmq.d
// 854 obf: bootstrap.bmq
export const class_37 = records as Record<keyof typeof records, Entry> & {
    field_2580: (Entry | undefined)[];
    field_2581: (string | undefined)[];
};
// 854 obf: bootstrap.bmq._dxy
class_37.field_2580 = byId;
// 854 obf: bootstrap.bmq._dxz
class_37.field_2581 = namesById;

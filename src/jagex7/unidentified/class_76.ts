import type { Packet } from '../bytepacking/Packet';
// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.bps._flf
    field_2521: {
        field_2522: 2,
        field_2252: 6
    },
    // 789 obf: bootstrap.bps._flh
    field_2523: {
        field_2522: 1,
        field_2252: 2
    },
    // 789 obf: bootstrap.bps._flj
    field_2524: {
        field_2522: 13,
        field_2252: -1
    },
    // 789 obf: bootstrap.bps._flk
    field_2525: {
        field_2522: 4,
        field_2252: 7
    },
    // 789 obf: bootstrap.bps._flm
    field_2526: {
        field_2522: 10,
        field_2252: 5
    },
    // 789 obf: bootstrap.bps._flo
    field_2527: {
        field_2522: 0,
        field_2252: 3
    },
    // 789 obf: bootstrap.bps._flq
    field_2528: {
        field_2522: 6,
        field_2252: 18
    },
    // 789 obf: bootstrap.bps._flr
    field_2529: {
        field_2522: 12,
        field_2252: 10
    },
    // 789 obf: bootstrap.bps._flt
    field_2530: {
        field_2522: 8,
        field_2252: 7
    },
    // 789 obf: bootstrap.bps._flu
    field_2531: {
        field_2522: 3,
        field_2252: 7
    },
    // 789 obf: bootstrap.bps._flv
    field_2532: {
        field_2522: 9,
        field_2252: 8
    },
    // 789 obf: bootstrap.bps._mdv
    field_2533: {
        field_2522: 14,
        field_2252: 9
    },
    // 789 obf: bootstrap.bps._flw
    field_2534: {
        field_2522: 11,
        field_2252: 21
    },
    // 789 obf: bootstrap.bps._flx
    field_2535: {
        field_2522: 7,
        field_2252: 5
    },
    // 789 obf: bootstrap.bps._fly
    field_2536: {
        field_2522: 5,
        field_2252: -1
    }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_2309?: (arg0: Packet, arg1: number) => unknown };
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 789 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2522] = entry;
    namesById[entry.field_2522] = key;
}

// 789 obf: bootstrap.bps.e
// 789 obf: bootstrap.bps
export const class_76 = records as Record<keyof typeof records, Entry> & {
    field_2151: (Entry | undefined)[];
    field_2152: (string | undefined)[];
};
// 789 obf: bootstrap.bps._dyf
class_76.field_2151 = byId;
// 789 obf: bootstrap.bps._dyh
class_76.field_2152 = namesById;

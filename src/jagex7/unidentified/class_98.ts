import type { Packet } from '../bytepacking/Packet';
// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.ob._flm
    field_2599: {
        field_3663: 13,
        field_1436: 6
    },
    // 855 obf: bootstrap.ob._flo
    field_2600: {
        field_3663: 5,
        field_1436: 2
    },
    // 855 obf: bootstrap.ob._flp
    field_2601: {
        field_3663: 7,
        field_1436: -1
    },
    // 855 obf: bootstrap.ob._flr
    field_2602: {
        field_3663: 3,
        field_1436: 7
    },
    // 855 obf: bootstrap.ob._flt
    field_2603: {
        field_3663: 1,
        field_1436: 5
    },
    // 855 obf: bootstrap.ob._flu
    field_2604: {
        field_3663: 8,
        field_1436: 3
    },
    // 855 obf: bootstrap.ob._flw
    field_2605: {
        field_3663: 6,
        field_1436: 18
    },
    // 855 obf: bootstrap.ob._flx
    field_2606: {
        field_3663: 0,
        field_1436: 10
    },
    // 855 obf: bootstrap.ob._flz
    field_2607: {
        field_3663: 12,
        field_1436: 7
    },
    // 855 obf: bootstrap.ob._fma
    field_2608: {
        field_3663: 11,
        field_1436: 7
    },
    // 855 obf: bootstrap.ob._fmc
    field_2609: {
        field_3663: 2,
        field_1436: 8
    },
    // 855 obf: bootstrap.ob._mnw
    field_3664: {
        field_3663: 9,
        field_1436: 9
    },
    // 855 obf: bootstrap.ob._fmd
    field_2610: {
        field_3663: 14,
        field_1436: 21
    },
    // 855 obf: bootstrap.ob._fmf
    field_2611: {
        field_3663: 10,
        field_1436: 5
    },
    // 855 obf: bootstrap.ob._fmg
    field_2612: {
        field_3663: 4,
        field_1436: -1
    }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 855 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3663] = entry;
    namesById[entry.field_3663] = key;
}

// 855 obf: bootstrap.ob.b
// 855 obf: bootstrap.ob
export const class_98 = records as Record<keyof typeof records, Entry> & {
    field_1556: (Entry | undefined)[];
    field_2686: (string | undefined)[];
};
// 855 obf: bootstrap.ob._dxj
class_98.field_1556 = byId;
// 855 obf: bootstrap.ob._dxl
class_98.field_2686 = namesById;

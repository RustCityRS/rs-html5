import type { Packet } from '../bytepacking/Packet';
// 822 mapped synthetic binding
const records = {
    // 822 obf: bootstrap.bfa._fos
    field_2280: {
        field_2988: 10,
        field_1903: 6
    },
    // 822 obf: bootstrap.bfa._fou
    field_2281: {
        field_2988: 9,
        field_1903: 2
    },
    // 822 obf: bootstrap.bfa._fow
    field_2282: {
        field_2988: 0,
        field_1903: -1
    },
    // 822 obf: bootstrap.bfa._fox
    field_2283: {
        field_2988: 13,
        field_1903: 7
    },
    // 822 obf: bootstrap.bfa._foz
    field_2284: {
        field_2988: 2,
        field_1903: 5
    },
    // 822 obf: bootstrap.bfa._fpa
    field_2285: {
        field_2988: 5,
        field_1903: 3
    },
    // 822 obf: bootstrap.bfa._fpb
    field_2286: {
        field_2988: 4,
        field_1903: 18
    },
    // 822 obf: bootstrap.bfa._fpc
    field_2287: {
        field_2988: 11,
        field_1903: 10
    },
    // 822 obf: bootstrap.bfa._fpd
    field_2288: {
        field_2988: 14,
        field_1903: 7
    },
    // 822 obf: bootstrap.bfa._fpf
    field_2289: {
        field_2988: 1,
        field_1903: 7
    },
    // 822 obf: bootstrap.bfa._fpg
    field_2290: {
        field_2988: 7,
        field_1903: 8
    },
    // 822 obf: bootstrap.bfa._miy
    field_2989: {
        field_2988: 8,
        field_1903: 9
    },
    // 822 obf: bootstrap.bfa._fph
    field_2291: {
        field_2988: 12,
        field_1903: 21
    },
    // 822 obf: bootstrap.bfa._fpi
    field_2292: {
        field_2988: 6,
        field_1903: 5
    },
    // 822 obf: bootstrap.bfa._fpj
    field_2293: {
        field_2988: 3,
        field_1903: -1
    }
};
// 822 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_2159?: (arg0: Packet, arg1: number) => unknown };
// 822 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 822 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 822 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2988] = entry;
    namesById[entry.field_2988] = key;
}

// 822 obf: bootstrap.bfa.d
// 822 obf: bootstrap.bfa
export const class_17 = records as Record<keyof typeof records, Entry> & {
    field_2023: (Entry | undefined)[];
    field_2354: (string | undefined)[];
};
// 822 obf: bootstrap.bfa._eaj
class_17.field_2023 = byId;
// 822 obf: bootstrap.bfa._eal
class_17.field_2354 = namesById;

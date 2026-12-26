import type { Packet } from '../bytepacking/Packet';
// 780 mapped synthetic binding
const records = {
    // 780 obf: bootstrap.hk._fiy
    field_1475: {
        field_1476: 10,
        field_1477: 6
    },
    // 780 obf: bootstrap.hk._fiz
    field_1478: {
        field_1476: 2,
        field_1477: 2
    },
    // 780 obf: bootstrap.hk._fjb
    field_1479: {
        field_1476: 5,
        field_1477: -1
    },
    // 780 obf: bootstrap.hk._fjc
    field_1480: {
        field_1476: 3,
        field_1477: 7
    },
    // 780 obf: bootstrap.hk._fje
    field_1481: {
        field_1476: 7,
        field_1477: 5
    },
    // 780 obf: bootstrap.hk._fjg
    field_1482: {
        field_1476: 1,
        field_1477: 3
    },
    // 780 obf: bootstrap.hk._fji
    field_1483: {
        field_1476: 11,
        field_1477: 18
    },
    // 780 obf: bootstrap.hk._fjj
    field_1484: {
        field_1476: 6,
        field_1477: 10
    },
    // 780 obf: bootstrap.hk._fjk
    field_1485: {
        field_1476: 14,
        field_1477: 7
    },
    // 780 obf: bootstrap.hk._fjl
    field_1486: {
        field_1476: 9,
        field_1477: 7
    },
    // 780 obf: bootstrap.hk._fjm
    field_1487: {
        field_1476: 4,
        field_1477: 8
    },
    // 780 obf: bootstrap.hk._lzn
    field_1488: {
        field_1476: 0,
        field_1477: 9
    },
    // 780 obf: bootstrap.hk._fjn
    field_1489: {
        field_1476: 12,
        field_1477: 21
    },
    // 780 obf: bootstrap.hk._fjp
    field_1490: {
        field_1476: 13,
        field_1477: 5
    },
    // 780 obf: bootstrap.hk._fjr
    field_1491: {
        field_1476: 8,
        field_1477: -1
    }
};
// 780 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_1526?: (arg0: Packet, arg1: number) => unknown };
// 780 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 780 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 780 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_1476] = entry;
    namesById[entry.field_1476] = key;
}

// 780 obf: bootstrap.hk.c
// 780 obf: bootstrap.hk
export const class_124 = records as Record<keyof typeof records, Entry> & {
    field_1492: (Entry | undefined)[];
    field_1493: (string | undefined)[];
};
// 780 obf: bootstrap.hk._fmy
class_124.field_1492 = byId;
// 780 obf: bootstrap.hk._fmz
class_124.field_1493 = namesById;

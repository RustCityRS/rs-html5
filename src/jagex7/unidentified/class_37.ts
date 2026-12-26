import type { Packet } from '../bytepacking/Packet';
// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.blm._fpj
    field_208: {
        field_3324: 5,
        field_106: 6
    },
    // 831 obf: bootstrap.blm._fpk
    field_209: {
        field_3324: 11,
        field_106: 2
    },
    // 831 obf: bootstrap.blm._fpl
    field_210: {
        field_3324: 12,
        field_106: -1
    },
    // 831 obf: bootstrap.blm._fpm
    field_211: {
        field_3324: 0,
        field_106: 7
    },
    // 831 obf: bootstrap.blm._fpn
    field_212: {
        field_3324: 7,
        field_106: 5
    },
    // 831 obf: bootstrap.blm._fpo
    field_213: {
        field_3324: 8,
        field_106: 3
    },
    // 831 obf: bootstrap.blm._fpq
    field_214: {
        field_3324: 13,
        field_106: 18
    },
    // 831 obf: bootstrap.blm._fpr
    field_215: {
        field_3324: 4,
        field_106: 10
    },
    // 831 obf: bootstrap.blm._fpt
    field_216: {
        field_3324: 14,
        field_106: 7
    },
    // 831 obf: bootstrap.blm._fpu
    field_217: {
        field_3324: 6,
        field_106: 7
    },
    // 831 obf: bootstrap.blm._fpw
    field_218: {
        field_3324: 10,
        field_106: 8
    },
    // 831 obf: bootstrap.blm._moy
    field_3325: {
        field_3324: 1,
        field_106: 9
    },
    // 831 obf: bootstrap.blm._fpy
    field_219: {
        field_3324: 9,
        field_106: 21
    },
    // 831 obf: bootstrap.blm._fqa
    field_220: {
        field_3324: 3,
        field_106: 5
    },
    // 831 obf: bootstrap.blm._fqc
    field_221: {
        field_3324: 2,
        field_106: -1
    }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 mapped synthetic binding
const byId = new Array<Entry | undefined>(15);
// 831 mapped synthetic binding
const namesById = new Array<string | undefined>(15);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_3324] = entry;
    namesById[entry.field_3324] = key;
}

// 831 obf: bootstrap.blm.d
// 831 obf: bootstrap.blm
export const class_37 = records as Record<keyof typeof records, Entry> & {
    field_285: (Entry | undefined)[];
    field_286: (string | undefined)[];
};
// 831 obf: bootstrap.blm._eas
class_37.field_285 = byId;
// 831 obf: bootstrap.blm._eat
class_37.field_286 = namesById;

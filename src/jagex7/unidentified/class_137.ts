import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';

// 789 obf: bootstrap.hk
export type class_137 = NonNullable<ReturnType<typeof class_137.getByID>>;

// 789 obf: bootstrap.hk.a
const field_5260 = {
    // 789 obf: bootstrap.hk._hmi
    field_1597: {
        serialID: 0,
        field_1598: 'i',
        field_1599: BaseVarType.field_1593,
        defaultValue: 0
    },
    // 789 obf: bootstrap.hk._hmn
    field_1600: {
        serialID: 1,
        field_1598: '1',
        field_1599: BaseVarType.field_1593,
        defaultValue: 0
    },
    // 789 obf: bootstrap.hk._hmp
    field_1601: {
        serialID: 6,
        field_1598: 'A',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hmr
    field_1602: {
        serialID: 9,
        field_1598: 'I',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hms
    field_1603: {
        serialID: 10,
        field_1598: 'K',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hmu
    field_1604: {
        serialID: 13,
        field_1598: 'O',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hmv
    field_1605: {
        serialID: 17,
        field_1598: 'S',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hmx
    field_1606: {
        serialID: 22,
        field_1598: 'c',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hmz
    field_1607: {
        serialID: 23,
        field_1598: 'd',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnb
    field_1608: {
        serialID: 24,
        field_1598: 'e',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnd
    field_1609: {
        serialID: 26,
        field_1598: 'g',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hne
    field_1610: {
        serialID: 29,
        field_1598: 'k',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._drn
    field_1611: {
        serialID: 32,
        field_1598: 'n',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hng
    field_1612: {
        serialID: 33,
        field_1598: 'o',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnh
    field_1613: {
        serialID: 34,
        field_1598: 'p',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnj
    field_1595: {
        serialID: 36,
        field_1598: 's',
        field_1599: BaseVarType.field_1595,
        defaultValue: ''
    },
    // 789 obf: bootstrap.hk._hnk
    field_1614: {
        serialID: 38,
        field_1598: 'u',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnm
    field_1615: {
        serialID: 39,
        field_1598: 'v',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._dj
    field_494: {
        serialID: 41,
        field_1598: 'y',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hnn
    field_1616: {
        serialID: 44,
        field_1598: '€',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    },
    // 789 obf: bootstrap.hk._hno
    field_1617: {
        serialID: 56,
        field_1598: '§',
        field_1599: BaseVarType.field_1594,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 789 obf: bootstrap.hk._hnu
    field_1618: {
        serialID: 73,
        field_1598: 'J',
        field_1599: BaseVarType.field_1593,
        defaultValue: -1
    }
};

// 789 mapped synthetic type
type Entry = (typeof field_5260)[keyof typeof field_5260];

// 789 mapped synthetic type
type Member =
    | Entry
    | ({
          // 789 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 789 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 789 obf: bootstrap.hk.b
const method_4536 = (arg0: number): Entry | null => {
    for (const var1 in field_5260) {
        const var2 = (field_5260 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 789 obf: bootstrap.hk.getByID
(
    field_5260 as typeof field_5260 & {
        // 789 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4536;

// 789 obf: bootstrap.hk
export const class_137 = field_5260 as typeof field_5260 & {
    // 789 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

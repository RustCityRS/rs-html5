import { BaseVarType } from './BaseVarType';

// 822 obf: bootstrap.xe
export type ScriptVarType = NonNullable<ReturnType<typeof ScriptVarType.getByID>>;

// 822 obf: bootstrap.xe.a
const field_5405 = {
    // 822 obf: bootstrap.xe._hqc
    field_1526: {
        serialID: 0,
        field_1527: 'i',
        field_1528: BaseVarType.field_1522,
        defaultValue: 0
    },
    // 822 obf: bootstrap.xe._hqg
    field_1529: {
        serialID: 1,
        field_1527: '1',
        field_1528: BaseVarType.field_1522,
        defaultValue: 0
    },
    // 822 obf: bootstrap.xe._hqh
    field_1530: {
        serialID: 6,
        field_1527: 'A',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqi
    field_1531: {
        serialID: 9,
        field_1527: 'I',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqj
    field_1532: {
        serialID: 10,
        field_1527: 'K',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqk
    field_1533: {
        serialID: 13,
        field_1527: 'O',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqm
    field_1534: {
        serialID: 17,
        field_1527: 'S',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqo
    field_1535: {
        serialID: 22,
        field_1527: 'c',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqq
    field_1536: {
        serialID: 23,
        field_1527: 'd',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqs
    field_1537: {
        serialID: 24,
        field_1527: 'e',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqt
    field_1538: {
        serialID: 26,
        field_1527: 'g',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqv
    field_1539: {
        serialID: 29,
        field_1527: 'k',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._dth
    field_1540: {
        serialID: 32,
        field_1527: 'n',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqw
    field_1541: {
        serialID: 33,
        field_1527: 'o',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqy
    field_1542: {
        serialID: 34,
        field_1527: 'p',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hqz
    field_1524: {
        serialID: 36,
        field_1527: 's',
        field_1528: BaseVarType.field_1524,
        defaultValue: ''
    },
    // 822 obf: bootstrap.xe._hrb
    field_1543: {
        serialID: 38,
        field_1527: 'u',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hrd
    field_1544: {
        serialID: 39,
        field_1527: 'v',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._df
    field_628: {
        serialID: 41,
        field_1527: 'y',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hre
    field_1545: {
        serialID: 44,
        field_1527: '€',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    },
    // 822 obf: bootstrap.xe._hrg
    field_1546: {
        serialID: 56,
        field_1527: '§',
        field_1528: BaseVarType.field_1523,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 822 obf: bootstrap.xe._hrl
    field_1547: {
        serialID: 73,
        field_1527: 'J',
        field_1528: BaseVarType.field_1522,
        defaultValue: -1
    }
};

// 822 mapped synthetic type
type Entry = (typeof field_5405)[keyof typeof field_5405];

// 822 mapped synthetic type
type Member =
    | Entry
    | ({
          // 822 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 822 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 822 obf: bootstrap.xe.b
const method_4659 = (arg0: number): Entry | null => {
    for (const var1 in field_5405) {
        const var2 = (field_5405 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 822 obf: bootstrap.xe.getByID
(
    field_5405 as typeof field_5405 & {
        // 822 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4659;

// 822 obf: bootstrap.xe
export const ScriptVarType = field_5405 as typeof field_5405 & {
    // 822 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

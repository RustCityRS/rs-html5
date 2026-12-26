import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';

// 783 obf: bootstrap.pz
export type class_139 = NonNullable<ReturnType<typeof class_139.getByID>>;

// 783 obf: bootstrap.pz.a
const field_5186 = {
    // 783 obf: bootstrap.pz._hjx
    field_1790: {
        serialID: 0,
        field_1791: 'i',
        field_1792: BaseVarType.field_1786,
        defaultValue: 0
    },
    // 783 obf: bootstrap.pz._hka
    field_1793: {
        serialID: 1,
        field_1791: '1',
        field_1792: BaseVarType.field_1786,
        defaultValue: 0
    },
    // 783 obf: bootstrap.pz._hkb
    field_1794: {
        serialID: 6,
        field_1791: 'A',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkd
    field_1795: {
        serialID: 9,
        field_1791: 'I',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hke
    field_1796: {
        serialID: 10,
        field_1791: 'K',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkg
    field_1797: {
        serialID: 13,
        field_1791: 'O',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkh
    field_1798: {
        serialID: 17,
        field_1791: 'S',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkj
    field_1799: {
        serialID: 22,
        field_1791: 'c',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkl
    field_1800: {
        serialID: 23,
        field_1791: 'd',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkm
    field_1801: {
        serialID: 24,
        field_1791: 'e',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkn
    field_1802: {
        serialID: 26,
        field_1791: 'g',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkp
    field_1803: {
        serialID: 29,
        field_1791: 'k',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._dqi
    field_1804: {
        serialID: 32,
        field_1791: 'n',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkr
    field_1805: {
        serialID: 33,
        field_1791: 'o',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hkt
    field_1806: {
        serialID: 34,
        field_1791: 'p',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hku
    field_1788: {
        serialID: 36,
        field_1791: 's',
        field_1792: BaseVarType.field_1788,
        defaultValue: ''
    },
    // 783 obf: bootstrap.pz._hkw
    field_1807: {
        serialID: 38,
        field_1791: 'u',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hky
    field_1808: {
        serialID: 39,
        field_1791: 'v',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._dh
    field_1130: {
        serialID: 41,
        field_1791: 'y',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hla
    field_1809: {
        serialID: 44,
        field_1791: '€',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    },
    // 783 obf: bootstrap.pz._hlb
    field_1810: {
        serialID: 56,
        field_1791: '§',
        field_1792: BaseVarType.field_1787,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 783 obf: bootstrap.pz._hlf
    field_1811: {
        serialID: 73,
        field_1791: 'J',
        field_1792: BaseVarType.field_1786,
        defaultValue: -1
    }
};

// 783 mapped synthetic type
type Entry = (typeof field_5186)[keyof typeof field_5186];

// 783 mapped synthetic type
type Member =
    | Entry
    | ({
          // 783 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 783 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 783 obf: bootstrap.pz.b
const method_4451 = (arg0: number): Entry | null => {
    for (const var1 in field_5186) {
        const var2 = (field_5186 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 783 obf: bootstrap.pz.getByID
(
    field_5186 as typeof field_5186 & {
        // 783 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4451;

// 783 obf: bootstrap.pz
export const class_139 = field_5186 as typeof field_5186 & {
    // 783 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

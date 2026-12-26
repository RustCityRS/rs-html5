import { class_139 } from '../../../../../unidentified/class_139';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';

// 783 obf: bootstrap.bvu
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 783 obf: bootstrap.bvu.a
const field_5187 = {
    // 783 obf: bootstrap.bvu._dqj
    field_1812: {
        configGroup: Js5ConfigGroup_.field_1157,
        serialID: 0,
        field_1813: true,
        field_1814: true,

        // 783 obf: bootstrap.bvu._ire
        method_1833(arg0: { field_1815?: boolean; field_1816: class_139 }) {
            if (arg0.field_1815 && arg0.field_1816 === class_139.field_1793) {
                return -1;
            } else {
                return arg0.field_1816.defaultValue;
            }
        }
    },
    // 783 obf: bootstrap.bvu._dqi
    field_1804: {
        configGroup: Js5ConfigGroup_.field_1158,
        serialID: 1,
        field_1813: false,
        field_1814: true,

        // 783 obf: bootstrap.bvu._ire
        method_1833(arg0: { field_1815?: boolean; field_1816: class_139 }) {
            if (arg0.field_1815 && arg0.field_1816 === class_139.field_1793) {
                return -1;
            } else {
                return arg0.field_1816.defaultValue;
            }
        }
    },
    // 783 obf: bootstrap.bvu._vba
    field_1817: {
        configGroup: Js5ConfigGroup_.field_1159,
        serialID: 2,
        field_1813: true,
        field_1814: true,

        // 783 obf: bootstrap.bvu._ire
        method_1833(arg0: { field_1815?: boolean; field_1816: class_139 }) {
            if (arg0.field_1815 && (arg0.field_1816 === class_139.field_1790 || arg0.field_1816 === class_139.field_1793)) {
                return -1;
            } else {
                return arg0.field_1816.defaultValue;
            }
        }
    },
    // 783 obf: bootstrap.bvu._vbc
    field_1818: {
        configGroup: Js5ConfigGroup_.field_1163,
        serialID: 6,
        field_1813: true,
        field_1814: true,

        // 783 obf: bootstrap.bvu._ire
        method_1833(arg0: { field_1816: class_139 }) {
            return arg0.field_1816.defaultValue;
        }
    },
    // 783 obf: bootstrap.bvu._vbe
    field_1819: {
        configGroup: Js5ConfigGroup_.field_1164,
        serialID: 7,
        field_1813: true,
        field_1814: false,

        // 783 obf: bootstrap.bvu._ire
        method_1833(arg0: { field_1816: class_139 }) {
            return arg0.field_1816.defaultValue;
        }
    }
};

// 783 mapped synthetic type
type Entry = (typeof field_5187)[keyof typeof field_5187];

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

// 783 obf: bootstrap.bvu.b
const method_4452 = (arg0: number): Entry | null => {
    for (const var1 in field_5187) {
        const var2 = (field_5187 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 783 obf: bootstrap.bvu.getByID
(
    field_5187 as typeof field_5187 & {
        // 783 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4452;

// 783 obf: bootstrap.bvu
export const VarDomainType = field_5187 as typeof field_5187 & {
    // 783 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

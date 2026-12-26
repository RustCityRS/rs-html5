import { class_137 } from '../../../../../unidentified/class_137';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';

// 789 obf: bootstrap.byf
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 789 obf: bootstrap.byf.a
const field_5292 = {
    // 789 obf: bootstrap.byf._drp
    field_1665: {
        configGroup: Js5ConfigGroup_.field_521,
        serialID: 0,
        field_1752: true,
        field_1753: true,

        // 789 obf: bootstrap.byf._itm
        method_1641(arg0: { field_1754?: boolean; field_1755: class_137 }) {
            if (arg0.field_1754 && arg0.field_1755 === class_137.field_1600) {
                return -1;
            } else {
                return arg0.field_1755.defaultValue;
            }
        }
    },
    // 789 obf: bootstrap.byf._drn
    field_1611: {
        configGroup: Js5ConfigGroup_.field_522,
        serialID: 1,
        field_1752: false,
        field_1753: true,

        // 789 obf: bootstrap.byf._itm
        method_1641(arg0: { field_1754?: boolean; field_1755: class_137 }) {
            if (arg0.field_1754 && arg0.field_1755 === class_137.field_1600) {
                return -1;
            } else {
                return arg0.field_1755.defaultValue;
            }
        }
    },
    // 789 obf: bootstrap.byf._vnn
    field_1756: {
        configGroup: Js5ConfigGroup_.field_523,
        serialID: 2,
        field_1752: true,
        field_1753: true,

        // 789 obf: bootstrap.byf._itm
        method_1641(arg0: { field_1754?: boolean; field_1755: class_137 }) {
            if (arg0.field_1754 && (arg0.field_1755 === class_137.field_1597 || arg0.field_1755 === class_137.field_1600)) {
                return -1;
            } else {
                return arg0.field_1755.defaultValue;
            }
        }
    },
    // 789 obf: bootstrap.byf._vnp
    field_1757: {
        configGroup: Js5ConfigGroup_.field_527,
        serialID: 6,
        field_1752: true,
        field_1753: true,

        // 789 obf: bootstrap.byf._itm
        method_1641(arg0: { field_1755: class_137 }) {
            return arg0.field_1755.defaultValue;
        }
    },
    // 789 obf: bootstrap.byf._vnq
    field_1758: {
        configGroup: Js5ConfigGroup_.field_528,
        serialID: 7,
        field_1752: true,
        field_1753: false,

        // 789 obf: bootstrap.byf._itm
        method_1641(arg0: { field_1755: class_137 }) {
            return arg0.field_1755.defaultValue;
        }
    }
};

// 789 mapped synthetic type
type Entry = (typeof field_5292)[keyof typeof field_5292];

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

// 789 obf: bootstrap.byf.b
const method_4545 = (arg0: number): Entry | null => {
    for (const var1 in field_5292) {
        const var2 = (field_5292 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 789 obf: bootstrap.byf.getByID
(
    field_5292 as typeof field_5292 & {
        // 789 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4545;

// 789 obf: bootstrap.byf
export const VarDomainType = field_5292 as typeof field_5292 & {
    // 789 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

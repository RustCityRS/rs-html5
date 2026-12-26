import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

// 822 obf: bootstrap.bcs
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 822 obf: bootstrap.bcs.a
const field_5406 = {
    // 822 obf: bootstrap.bcs._dtj
    field_1548: {
        configGroup: Js5ConfigGroup_.field_655,
        serialID: 0,
        field_1549: true,
        field_1550: true,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1551?: boolean; field_1552: ScriptVarType }) {
            if (arg0.field_1551 && arg0.field_1552 === ScriptVarType.field_1529) {
                return -1;
            } else {
                return arg0.field_1552.defaultValue;
            }
        }
    },
    // 822 obf: bootstrap.bcs._dth
    field_1540: {
        configGroup: Js5ConfigGroup_.field_656,
        serialID: 1,
        field_1549: false,
        field_1550: true,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1551?: boolean; field_1552: ScriptVarType }) {
            if (arg0.field_1551 && arg0.field_1552 === ScriptVarType.field_1529) {
                return -1;
            } else {
                return arg0.field_1552.defaultValue;
            }
        }
    },
    // 822 obf: bootstrap.bcs._wcy
    field_1553: {
        configGroup: Js5ConfigGroup_.field_657,
        serialID: 2,
        field_1549: true,
        field_1550: true,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1551?: boolean; field_1552: ScriptVarType }) {
            if (arg0.field_1551 && (arg0.field_1552 === ScriptVarType.field_1526 || arg0.field_1552 === ScriptVarType.field_1529)) {
                return -1;
            } else {
                return arg0.field_1552.defaultValue;
            }
        }
    },
    // 822 obf: bootstrap.bcs._wda
    field_1554: {
        configGroup: Js5ConfigGroup_.field_661,
        serialID: 6,
        field_1549: true,
        field_1550: true,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1552: ScriptVarType }) {
            return arg0.field_1552.defaultValue;
        }
    },
    // 822 obf: bootstrap.bcs._wdc
    field_1555: {
        configGroup: Js5ConfigGroup_.field_662,
        serialID: 7,
        field_1549: true,
        field_1550: false,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1552: ScriptVarType }) {
            return arg0.field_1552.defaultValue;
        }
    },
    // 822 obf: bootstrap.bcs._wdd
    field_1556: {
        configGroup: Js5ConfigGroup_.field_670,
        serialID: 9,
        field_1549: true,
        field_1550: true,

        // 822 obf: bootstrap.bcs._iyr
        method_1568(arg0: { field_1552: ScriptVarType }) {
            return arg0.field_1552.defaultValue;
        }
    }
};

// 822 mapped synthetic type
type Entry = (typeof field_5406)[keyof typeof field_5406];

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

// 822 obf: bootstrap.bcs.b
const method_4660 = (arg0: number): Entry | null => {
    for (const var1 in field_5406) {
        const var2 = (field_5406 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 822 obf: bootstrap.bcs.getByID
(
    field_5406 as typeof field_5406 & {
        // 822 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4660;

// 822 obf: bootstrap.bcs
export const VarDomainType = field_5406 as typeof field_5406 & {
    // 822 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

// 831 obf: bootstrap.bwh
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 831 obf: bootstrap.bwh.a
const field_5519 = {
    // 831 obf: bootstrap.bwh._dth
    field_295: {
        configGroup: Js5ConfigGroup_.field_1308,
        serialID: 0,
        field_2123: true,
        field_2124: true,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2125?: boolean; field_2126: ScriptVarType }) {
            if (arg0.field_2125 && arg0.field_2126 === ScriptVarType.field_1999) {
                return -1;
            } else {
                return arg0.field_2126.defaultValue;
            }
        }
    },
    // 831 obf: bootstrap.bwh._dtf
    field_292: {
        configGroup: Js5ConfigGroup_.field_1309,
        serialID: 1,
        field_2123: false,
        field_2124: true,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2125?: boolean; field_2126: ScriptVarType }) {
            if (arg0.field_2125 && arg0.field_2126 === ScriptVarType.field_1999) {
                return -1;
            } else {
                return arg0.field_2126.defaultValue;
            }
        }
    },
    // 831 obf: bootstrap.bwh._wmt
    field_2127: {
        configGroup: Js5ConfigGroup_.field_1310,
        serialID: 2,
        field_2123: true,
        field_2124: true,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2125?: boolean; field_2126: ScriptVarType }) {
            if (arg0.field_2125 && (arg0.field_2126 === ScriptVarType.field_1996 || arg0.field_2126 === ScriptVarType.field_1999)) {
                return -1;
            } else {
                return arg0.field_2126.defaultValue;
            }
        }
    },
    // 831 obf: bootstrap.bwh._wmu
    field_2128: {
        configGroup: Js5ConfigGroup_.field_1314,
        serialID: 6,
        field_2123: true,
        field_2124: true,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2126: ScriptVarType }) {
            return arg0.field_2126.defaultValue;
        }
    },
    // 831 obf: bootstrap.bwh._wmw
    field_2129: {
        configGroup: Js5ConfigGroup_.field_1315,
        serialID: 7,
        field_2123: true,
        field_2124: false,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2126: ScriptVarType }) {
            return arg0.field_2126.defaultValue;
        }
    },
    // 831 obf: bootstrap.bwh._hxc
    field_2071: {
        configGroup: Js5ConfigGroup_.field_1323,
        serialID: 9,
        field_2123: true,
        field_2124: true,

        // 831 obf: bootstrap.bwh._jem
        getDefaultValue(arg0: { field_2126: ScriptVarType }) {
            return arg0.field_2126.defaultValue;
        }
    }
};

// 831 mapped synthetic type
type Entry = (typeof field_5519)[keyof typeof field_5519];

// 831 mapped synthetic type
type Member =
    | Entry
    | ({
          // 831 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 831 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 831 obf: bootstrap.bwh.b
const method_4646 = (arg0: number): Entry | null => {
    for (const var1 in field_5519) {
        const var2 = (field_5519 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 831 obf: bootstrap.bwh.getByID
(
    field_5519 as typeof field_5519 & {
        // 831 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4646;

// 831 obf: bootstrap.bwh
export const VarDomainType = field_5519 as typeof field_5519 & {
    // 831 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

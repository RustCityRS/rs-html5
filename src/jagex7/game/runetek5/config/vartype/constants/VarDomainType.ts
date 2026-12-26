import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

// 855 obf: bootstrap.bae
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 855 obf: bootstrap.bae.a
const field_5680 = {
    // 855 obf: bootstrap.bae._dqk
    field_1111: {
        configGroup: Js5ConfigGroup_.field_371,
        serialID: 0,
        field_2252: true,
        field_2253: true,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2254?: boolean; field_2255: ScriptVarType }) {
            if (arg0.field_2254 && arg0.field_2255 === ScriptVarType.field_2170) {
                return -1;
            } else {
                return arg0.field_2255.defaultValue;
            }
        }
    },
    // 855 obf: bootstrap.bae._dqj
    field_1109: {
        configGroup: Js5ConfigGroup_.field_372,
        serialID: 1,
        field_2252: false,
        field_2253: true,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2254?: boolean; field_2255: ScriptVarType }) {
            if (arg0.field_2254 && arg0.field_2255 === ScriptVarType.field_2170) {
                return -1;
            } else {
                return arg0.field_2255.defaultValue;
            }
        }
    },
    // 855 obf: bootstrap.bae._wqm
    field_2256: {
        configGroup: Js5ConfigGroup_.field_373,
        serialID: 2,
        field_2252: true,
        field_2253: true,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2254?: boolean; field_2255: ScriptVarType }) {
            if (arg0.field_2254 && (arg0.field_2255 === ScriptVarType.field_2167 || arg0.field_2255 === ScriptVarType.field_2170)) {
                return -1;
            } else {
                return arg0.field_2255.defaultValue;
            }
        }
    },
    // 855 obf: bootstrap.bae._wqn
    field_2257: {
        configGroup: Js5ConfigGroup_.field_377,
        serialID: 6,
        field_2252: true,
        field_2253: true,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2255: ScriptVarType }) {
            return arg0.field_2255.defaultValue;
        }
    },
    // 855 obf: bootstrap.bae._wqp
    field_2258: {
        configGroup: Js5ConfigGroup_.field_378,
        serialID: 7,
        field_2252: true,
        field_2253: false,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2255: ScriptVarType }) {
            return arg0.field_2255.defaultValue;
        }
    },
    // 855 obf: bootstrap.bae._hvv
    field_2240: {
        configGroup: Js5ConfigGroup_.field_386,
        serialID: 9,
        field_2252: true,
        field_2253: true,

        // 855 obf: bootstrap.bae._jch
        getDefaultValue(arg0: { field_2255: ScriptVarType }) {
            return arg0.field_2255.defaultValue;
        }
    }
};

// 855 mapped synthetic type
type Entry = (typeof field_5680)[keyof typeof field_5680];

// 855 mapped synthetic type
type Member =
    | Entry
    | ({
          // 855 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 855 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 855 obf: bootstrap.bae.b
const method_4698 = (arg0: number): Entry | null => {
    for (const var1 in field_5680) {
        const var2 = (field_5680 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 855 obf: bootstrap.bae.getByID
(
    field_5680 as typeof field_5680 & {
        // 855 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4698;

// 855 obf: bootstrap.bae
export const VarDomainType = field_5680 as typeof field_5680 & {
    // 855 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

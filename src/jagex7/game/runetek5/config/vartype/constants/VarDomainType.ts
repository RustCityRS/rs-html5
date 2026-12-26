import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

// 854 obf: bootstrap.brg
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 854 obf: bootstrap.brg.a
const field_5524 = {
    // 854 obf: bootstrap.brg._dra
    field_1043: {
        configGroup: Js5ConfigGroup_.field_628,
        serialID: 0,
        field_2002: true,
        field_2003: true,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2004?: boolean; field_2005: ScriptVarType }) {
            if (arg0.field_2004 && arg0.field_2005 === ScriptVarType.field_1922) {
                return -1;
            } else {
                return arg0.field_2005.defaultValue;
            }
        }
    },
    // 854 obf: bootstrap.brg._dqz
    field_1042: {
        configGroup: Js5ConfigGroup_.field_629,
        serialID: 1,
        field_2002: false,
        field_2003: true,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2004?: boolean; field_2005: ScriptVarType }) {
            if (arg0.field_2004 && arg0.field_2005 === ScriptVarType.field_1922) {
                return -1;
            } else {
                return arg0.field_2005.defaultValue;
            }
        }
    },
    // 854 obf: bootstrap.brg._wqt
    field_2006: {
        configGroup: Js5ConfigGroup_.field_630,
        serialID: 2,
        field_2002: true,
        field_2003: true,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2004?: boolean; field_2005: ScriptVarType }) {
            if (arg0.field_2004 && (arg0.field_2005 === ScriptVarType.field_1919 || arg0.field_2005 === ScriptVarType.field_1922)) {
                return -1;
            } else {
                return arg0.field_2005.defaultValue;
            }
        }
    },
    // 854 obf: bootstrap.brg._wqu
    field_2007: {
        configGroup: Js5ConfigGroup_.field_634,
        serialID: 6,
        field_2002: true,
        field_2003: true,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2005: ScriptVarType }) {
            return arg0.field_2005.defaultValue;
        }
    },
    // 854 obf: bootstrap.brg._wqv
    field_2008: {
        configGroup: Js5ConfigGroup_.field_635,
        serialID: 7,
        field_2002: true,
        field_2003: false,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2005: ScriptVarType }) {
            return arg0.field_2005.defaultValue;
        }
    },
    // 854 obf: bootstrap.brg._hvl
    field_1995: {
        configGroup: Js5ConfigGroup_.field_643,
        serialID: 9,
        field_2002: true,
        field_2003: true,

        // 854 obf: bootstrap.brg._jcg
        getDefaultValue(arg0: { field_2005: ScriptVarType }) {
            return arg0.field_2005.defaultValue;
        }
    }
};

// 854 mapped synthetic type
type Entry = (typeof field_5524)[keyof typeof field_5524];

// 854 mapped synthetic type
type Member =
    | Entry
    | ({
          // 854 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 854 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 854 obf: bootstrap.brg.b
const method_4661 = (arg0: number): Entry | null => {
    for (const var1 in field_5524) {
        const var2 = (field_5524 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 854 obf: bootstrap.brg.getByID
(
    field_5524 as typeof field_5524 & {
        // 854 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4661;

// 854 obf: bootstrap.brg
export const VarDomainType = field_5524 as typeof field_5524 & {
    // 854 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

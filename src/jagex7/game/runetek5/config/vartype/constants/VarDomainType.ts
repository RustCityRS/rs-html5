import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

// 858 obf: bootstrap.brq
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 858 obf: bootstrap.brq.a
const field_4071 = {
    // 858 obf: bootstrap.brq._drd
    PLAYER: {
        configGroup: Js5ConfigGroup_.VAR_PLAYER,
        serialID: 0,
        field_1610: true,
        field_1611: true,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { domaindefault?: boolean; scriptVarType: ScriptVarType }) {
            if (arg0.domaindefault && arg0.scriptVarType === ScriptVarType.BOOLEAN) {
                return -1;
            } else {
                return arg0.scriptVarType.defaultValue;
            }
        }
    },
    // 858 obf: bootstrap.brq._drc
    NPC: {
        configGroup: Js5ConfigGroup_.VAR_NPC,
        serialID: 1,
        field_1610: false,
        field_1611: true,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { domaindefault?: boolean; scriptVarType: ScriptVarType }) {
            if (arg0.domaindefault && arg0.scriptVarType === ScriptVarType.BOOLEAN) {
                return -1;
            } else {
                return arg0.scriptVarType.defaultValue;
            }
        }
    },
    // 858 obf: bootstrap.brq._wpw
    CLIENT: {
        configGroup: Js5ConfigGroup_.VAR_CLIENT,
        serialID: 2,
        field_1610: true,
        field_1611: true,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { domaindefault?: boolean; scriptVarType: ScriptVarType }) {
            if (arg0.domaindefault && (arg0.scriptVarType === ScriptVarType.INT || arg0.scriptVarType === ScriptVarType.BOOLEAN)) {
                return -1;
            } else {
                return arg0.scriptVarType.defaultValue;
            }
        }
    },
    // 858 obf: bootstrap.brq._wpy
    CLAN: {
        configGroup: Js5ConfigGroup_.VAR_CLAN,
        serialID: 6,
        field_1610: true,
        field_1611: true,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { scriptVarType: ScriptVarType }) {
            return arg0.scriptVarType.defaultValue;
        }
    },
    // 858 obf: bootstrap.brq._wpz
    CLAN_SETTING: {
        configGroup: Js5ConfigGroup_.VAR_CLAN_SETTING,
        serialID: 7,
        field_1610: true,
        field_1611: false,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { scriptVarType: ScriptVarType }) {
            return arg0.scriptVarType.defaultValue;
        }
    },
    // 858 obf: bootstrap.brq._hve
    PLAYER_GROUP: {
        configGroup: Js5ConfigGroup_.VAR_PLAYER_GROUP,
        serialID: 9,
        field_1610: true,
        field_1611: true,

        // 858 obf: bootstrap.brq._jcd
        getDefaultValue(arg0: { scriptVarType: ScriptVarType }) {
            return arg0.scriptVarType.defaultValue;
        }
    }
};

// 858 mapped synthetic type
type Entry = (typeof field_4071)[keyof typeof field_4071];

// 858 mapped synthetic type
type Member =
    | Entry
    | ({
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 858 obf: bootstrap.brq.b
const method_3510 = (arg0: number): Entry | null => {
    for (const var1 in field_4071) {
        const var2 = (field_4071 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 858 obf: bootstrap.brq.getByID
(
    field_4071 as typeof field_4071 & {
        // 858 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_3510;

// 858 obf: bootstrap.brq
export const VarDomainType = field_4071 as typeof field_4071 & {
    // 858 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};

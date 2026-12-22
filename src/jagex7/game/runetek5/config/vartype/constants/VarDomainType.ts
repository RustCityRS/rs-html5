// 858 bootstrap.brq (module 450)
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';
const VarDomainTypeEntries = {
    PLAYER: {
        group: Js5ConfigGroup.VAR_PLAYER,
        serialID: 0,
        member7258: true,
        member7259: true,
        getDefaultValue: function (variable) {
            if (variable.domaindefault && variable.scriptVarType === ScriptVarType.BOOLEAN) {
                return -1;
            } else {
                return variable.scriptVarType.defaultValue;
            }
        }
    },
    NPC: {
        group: Js5ConfigGroup.VAR_NPC,
        serialID: 1,
        member7258: false,
        member7259: true,
        getDefaultValue: function (variable) {
            if (variable.domaindefault && variable.scriptVarType === ScriptVarType.BOOLEAN) {
                return -1;
            } else {
                return variable.scriptVarType.defaultValue;
            }
        }
    },
    CLIENT: {
        group: Js5ConfigGroup.VAR_CLIENT,
        serialID: 2,
        member7258: true,
        member7259: true,
        getDefaultValue: function (variable) {
            if (
                variable.domaindefault &&
                (variable.scriptVarType === ScriptVarType.INT || variable.scriptVarType === ScriptVarType.BOOLEAN)
            ) {
                return -1;
            } else {
                return variable.scriptVarType.defaultValue;
            }
        }
    },
    CLAN: {
        group: Js5ConfigGroup.VAR_CLAN,
        serialID: 6,
        member7258: true,
        member7259: true,
        getDefaultValue: function (c) {
            return c.scriptVarType.defaultValue;
        }
    },
    CLAN_SETTING: {
        group: Js5ConfigGroup.VAR_CLAN_SETTING,
        serialID: 7,
        member7258: true,
        member7259: false,
        getDefaultValue: function (c) {
            return c.scriptVarType.defaultValue;
        }
    },
    PLAYER_GROUP: {
        group: Js5ConfigGroup.VAR_PLAYER_GROUP,
        serialID: 9,
        member7258: true,
        member7259: true,
        getDefaultValue: function (c) {
            return c.scriptVarType.defaultValue;
        }
    }
};
export const VarDomainType = VarDomainTypeEntries as typeof VarDomainTypeEntries & { getByID: typeof b };
const b = function (e) {
    for (let d in VarDomainType) {
        const c = VarDomainType[d];
        if (c.serialID === e) {
            return c;
        }
    }
    return null;
};
VarDomainType.getByID = b;

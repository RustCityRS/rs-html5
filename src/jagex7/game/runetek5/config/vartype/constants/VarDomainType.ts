// 858 bootstrap.brq (module 450)
import type { PacketLong } from '../../../../../bytepacking/Packet';
import type { VarType } from '../VarType';
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { ScriptVarType } from '../ScriptVarType';

export interface VarDomainType {
    readonly serialID: number;
    readonly group: { readonly groupId: number; readonly priority: number };
    readonly member7258: boolean;
    readonly member7259: boolean;
    getDefaultValue(variable: VarType): string | number | PacketLong | undefined;
}

export const VarDomainType = {
    PLAYER: {
        group: Js5ConfigGroup.VAR_PLAYER,
        serialID: 0,
        member7258: true,
        member7259: true,
        getDefaultValue(variable: VarType) {
            if (variable.domainDefault && variable.scriptVarType === ScriptVarType.BOOLEAN) {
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
        getDefaultValue(variable: VarType) {
            if (variable.domainDefault && variable.scriptVarType === ScriptVarType.BOOLEAN) {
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
        getDefaultValue(variable: VarType) {
            if (
                variable.domainDefault &&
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
        getDefaultValue(c: VarType) {
            return c.scriptVarType.defaultValue;
        }
    },
    CLAN_SETTING: {
        group: Js5ConfigGroup.VAR_CLAN_SETTING,
        serialID: 7,
        member7258: true,
        member7259: false,
        getDefaultValue(c: VarType) {
            return c.scriptVarType.defaultValue;
        }
    },
    PLAYER_GROUP: {
        group: Js5ConfigGroup.VAR_PLAYER_GROUP,
        serialID: 9,
        member7258: true,
        member7259: true,
        getDefaultValue(c: VarType) {
            return c.scriptVarType.defaultValue;
        }
    },
    getByID(id: number): VarDomainType | null {
        for (const entry of Object.values(VarDomainType)) {
            if (typeof entry === 'object' && entry.serialID === id) {
                return entry;
            }
        }
        return null;
    }
} as const;

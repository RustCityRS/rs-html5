// 858 bootstrap.ccf (module 648)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';
export class PlayerGroups {
    static init(c) {
        a = c;
    }
}
let a;
ClientScriptOpCode._player_group_find.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327() === undefined ? 0 : 1;
};
ClientScriptOpCode._player_group_member_count.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8296().length;
};
ClientScriptOpCode._player_group_member_get_same_world_var.execute = function (state) {
    state.intStackPointer -= 3;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1] === 1;
    const g = state.intStack[state.intStackPointer + 2];
    const e = a.playerGroupManager.member8327().member8302(d);
    if (e.member2994() === undefined) {
        e.member2997();
    }
    if (c) {
        const varType = a.configProvider.getVarType(VarDomainType.PLAYER, g);
        if (varType === null) {
            state.intStackPointer += 3;
            return true;
        }
        switch (varType.getScriptVarType().baseVarType) {
            case BaseVarType.INTEGER:
                state.intStack[state.intStackPointer++] = e.member2994().getVarValue(varType.id);
                break;
            case BaseVarType.LONG:
                state.longStack[state.longStackPointer++] = e.member2994().getVarValue(varType.id);
                break;
            default:
                state.objectStack[state.objectStackPointer++] = e.member2994().getVarValue(varType.id);
                break;
        }
    } else {
        const varBitType = a.configProvider.getVarBitType(g);
        if (varBitType === null) {
            state.intStackPointer += 3;
            return true;
        }
        state.intStack[state.intStackPointer++] = varBitType.member2922(e.member2994().getVarValue(varBitType.getBaseVar()));
    }
};
ClientScriptOpCode._player_group_member_get_rank.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).getRank();
};
ClientScriptOpCode._player_group_member_get_team.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).getTeam();
};
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).member2985();
};
ClientScriptOpCode._player_group_member_get_status.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).getStatus();
};
ClientScriptOpCode._player_group_member_is_online.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).member2987() ? 1 : 0;
};
ClientScriptOpCode._player_group_member_is_member.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8302(c).member2982() ? 1 : 0;
};
ClientScriptOpCode._player_group_member_get_displayname.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = a.playerGroupManager.member8327().member8302(c).getDisplayName();
};
ClientScriptOpCode._player_group_member_get_join_xp.execute = function (state) {
    state.intStackPointer -= 3;
    const c = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    const h = state.intStack[state.intStackPointer + 2] === 1;
    const g = a.playerGroupManager.member8327().member8302(c).member2981(d);
    state.intStack[state.intStackPointer++] = h ? g.member2980() : g.member2974();
};
ClientScriptOpCode._player_group_member_is_owner.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8298() == c ? 1 : 0;
};
ClientScriptOpCode._player_group_banned_count.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8297().length;
};
ClientScriptOpCode._player_group_banned_get_displayname.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = a.playerGroupManager.member8327().member8297().get(c).getDisplayName();
};
ClientScriptOpCode._player_group_get_displayname.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = a.playerGroupManager.member8327().getDisplayName();
};
ClientScriptOpCode._player_group_get_max_size.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8294();
};
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8293() / TimeFormatter.member9340;
};
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = function (state) {
    state.intStack[state.intStackPointer++] =
        (SystemTimer.member7061() - a.playerGroupManager.member8327().member8293() - a.getUserDetails().member8102()) /
        TimeFormatter.member9339;
};
ClientScriptOpCode._player_group_is_members_only.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member2955() ? 1 : 0;
};
ClientScriptOpCode._player_group_get_overall_status.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8301();
};
ClientScriptOpCode._player_group_get_owner_slot.execute = function (state) {
    state.intStack[state.intStackPointer++] = a.playerGroupManager.member8327().member8298();
};

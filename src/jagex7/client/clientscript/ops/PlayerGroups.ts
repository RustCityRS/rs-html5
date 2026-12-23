// 858 bootstrap.ccf (module 648)
import type { PacketLong } from '../../../bytepacking/Packet';
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

ClientScriptOpCode._player_group_find.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327() === undefined ? 0 : 1;
};
ClientScriptOpCode._player_group_member_count.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMembers().length;
};
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (state) => {
    state.intStackPointer -= 3;
    const d = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1] === 1;
    const g = state.intStack[state.intStackPointer + 2];
    const e = client.playerGroupManager.member8327().getMember(d);
    if (e.getSameWorldVars() === undefined) {
        e.resetSameWorldVars();
    }
    if (c) {
        const varType = client.configProvider.getVarType(VarDomainType.PLAYER, g);
        if (varType === null) {
            state.intStackPointer += 3;
            return true;
        }
        const value = e.getSameWorldVars().getVarValue(varType);
        const baseType = varType.getScriptVarType().baseVarType;
        if (baseType === BaseVarType.INTEGER) {
            state.intStack[state.intStackPointer++] = value as number;
        } else if (baseType === BaseVarType.LONG) {
            state.longStack[state.longStackPointer++] = value as PacketLong;
        } else {
            state.objectStack[state.objectStackPointer++] = value as string | null;
        }
    } else {
        const varBitType = client.configProvider.getVarBitType(g);
        if (varBitType === null) {
            state.intStackPointer += 3;
            return true;
        }
        state.intStack[state.intStackPointer++] = varBitType.getVarbitValue(e.getSameWorldVars().getVarValue(varBitType.getBaseVar()) as number);
    }
};
ClientScriptOpCode._player_group_member_get_rank.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).getRank();
};
ClientScriptOpCode._player_group_member_get_team.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).getTeam();
};
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).getNodeId();
};
ClientScriptOpCode._player_group_member_get_status.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).getStatus();
};
ClientScriptOpCode._player_group_member_is_online.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).isOnline() ? 1 : 0;
};
ClientScriptOpCode._player_group_member_is_member.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMember(c).isMember() ? 1 : 0;
};
ClientScriptOpCode._player_group_member_get_displayname.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = client.playerGroupManager.member8327().getMember(c).getDisplayName();
};
ClientScriptOpCode._player_group_member_get_join_xp.execute = (state) => {
    state.intStackPointer -= 3;
    const c = state.intStack[state.intStackPointer];
    const d = state.intStack[state.intStackPointer + 1];
    const h = state.intStack[state.intStackPointer + 2] === 1;
    const g = client.playerGroupManager.member8327().getMember(c).getStat(d);
    state.intStack[state.intStackPointer++] = h ? g.getXpLevel() : g.member2974();
};
ClientScriptOpCode._player_group_member_is_owner.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getOwnerIndex() == c ? 1 : 0;
};
ClientScriptOpCode._player_group_banned_count.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getBannedMembers().length;
};
ClientScriptOpCode._player_group_banned_get_displayname.execute = (state) => {
    const c = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = client.playerGroupManager.member8327().getBannedMembers()[c].getDisplayName();
};
ClientScriptOpCode._player_group_get_displayname.execute = (state) => {
    state.objectStack[state.objectStackPointer++] = client.playerGroupManager.member8327().getDisplayName();
};
ClientScriptOpCode._player_group_get_max_size.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getMaxSize();
};
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getCreationTime() / TimeFormatter.member9340;
};
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (state) => {
    state.intStack[state.intStackPointer++] =
        (SystemTimer.currentTimeMillis() - client.playerGroupManager.member8327().getCreationTime() - client.getUserDetails().getServerClockOffset()) /
        TimeFormatter.member9339;
};
ClientScriptOpCode._player_group_is_members_only.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().isMembersOnly() ? 1 : 0;
};
ClientScriptOpCode._player_group_get_overall_status.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getOverallStatus();
};
ClientScriptOpCode._player_group_get_owner_slot.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.playerGroupManager.member8327().getOwnerIndex();
};

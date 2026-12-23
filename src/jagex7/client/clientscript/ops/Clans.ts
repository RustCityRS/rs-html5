// 858 bootstrap.bgl (module 626)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { StringTools } from '../../../core/stringtools/StringTools';

ClientScriptOpCode._activeclanchannel_find_affined.execute = (state) => {
    const channel = client.clanManager.getAffinedClanChannel();
    if (channel !== undefined) {
        state.activeClanChannel = channel;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclanchannel_find_listened.execute = (state) => {
    const channel = client.clanManager.getListenedClanChannel();
    if (channel !== undefined) {
        state.activeClanChannel = channel;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclanchannel_getclanname.execute = (state) => {
    state.objectStack[state.objectStackPointer++] = state.activeClanChannel.getClanName();
};
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getRankKick();
};
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getRankTalk();
};
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (state) => {
    state.intStack[state.intStackPointer - 1] = state.activeClanChannel.getSortedUserSlot(state.intStack[state.intStackPointer - 1]);
};
ClientScriptOpCode._activeclanchannel_getusercount.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUserCount();
};
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanChannel.getUser(e).getDisplayName();
};
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUser(e).getRank();
};
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUserSlot(state.popString());
};
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUser(e).getWorldID();
};
ClientScriptOpCode._activeclanchannel_kickuser.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.clanManager.kickUser(state.activeClanChannel === client.clanManager.getAffinedClanChannel(), e);
};
ClientScriptOpCode._activeclansettings_find_affined.execute = (state) => {
    const affinedClanSettings = client.clanManager.getAffinedClanSettings();
    if (affinedClanSettings !== undefined) {
        state.activeClanSettings = affinedClanSettings;
        state.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = state.activeClanSettings;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclansettings_find_listened.execute = (state) => {
    const listenedClanSettings = client.clanManager.getListenedClanSettings();
    if (listenedClanSettings !== undefined) {
        state.activeClanSettings = listenedClanSettings;
        state.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = state.activeClanSettings;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedCount();
};
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getAffinedDisplayName(e);
};
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (state) => {
    state.intStackPointer -= 3;
    const e = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const g = state.intStack[state.intStackPointer + 2];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedExtraInfo(e, i, g);
};
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedJoinRuneDay(e);
};
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedRank(e);
};
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedMuted(e) ? 1 : 0;
};
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedSlot(state.popString());
};
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAllowUnaffined() ? 1 : 0;
};
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getBannedCount();
};
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getBannedDisplayName(e);
};
ClientScriptOpCode._activeclansettings_getclanname.execute = (state) => {
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getClanName();
};
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getCoinShare();
};
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getCurrentOwnerSlot();
};
ClientScriptOpCode._activeclansettings_getrankkick.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankKick();
};
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankLootShare();
};
ClientScriptOpCode._activeclansettings_getranktalk.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankTalk();
};
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (state) => {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getReplacementOwner();
};
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (state) => {
    state.intStack[state.intStackPointer - 1] = state.activeClanSettings.getSortedAffinedSlot(state.intStack[state.intStackPointer - 1]);
};
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (state) => {
    client.clanManager.addBannedFromChannel(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1] === 1;
    client.clanManager.setMutedFromChannel(e, h);
};
ClientScriptOpCode._clanforumqfc_tostring.execute = (state) => {
    const e = state.longStack[--state.longStackPointer];
    if (e.high === 4294967295 && e.low === 4294967295) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = StringTools.member3698(e).toUpperCase() || '0';
    }
};
ClientScriptOpCode._clanprofile_find.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member9488() !== undefined ? 1 : 0;
};

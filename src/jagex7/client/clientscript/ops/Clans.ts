// 858 bootstrap.bgl (module 626)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { StringTools } from '../../../core/stringtools/StringTools';
export const Clans = {} as { init: typeof init };
let client;
let clanManager;
const init = function (_client, _clanManager) {
    client = _client;
    clanManager = _clanManager;
};
Clans.init = init;
ClientScriptOpCode._activeclanchannel_find_affined.execute = function (state) {
    const channel = clanManager.getAffinedClanChannel();
    if (channel !== undefined) {
        state.activeClanChannel = channel;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclanchannel_find_listened.execute = function (state) {
    const channel = clanManager.getListenedClanChannel();
    if (channel !== undefined) {
        state.activeClanChannel = channel;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclanchannel_getclanname.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = state.activeClanChannel.getClanName();
};
ClientScriptOpCode._activeclanchannel_getrankkick.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getRankKick();
};
ClientScriptOpCode._activeclanchannel_getranktalk.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getRankTalk();
};
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = function (state) {
    state.intStack[state.intStackPointer - 1] = state.activeClanChannel.getSortedUserSlot(state.intStack[state.intStackPointer - 1]);
};
ClientScriptOpCode._activeclanchannel_getusercount.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUserCount();
};
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanChannel.getUser(e).getDisplayName();
};
ClientScriptOpCode._activeclanchannel_getuserrank.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUser(e).getRank();
};
ClientScriptOpCode._activeclanchannel_getuserslot.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUserSlot(state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._activeclanchannel_getuserworld.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanChannel.getUser(e).getWorldID();
};
ClientScriptOpCode._activeclanchannel_kickuser.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    clanManager.kickUser(state.activeClanChannel === client.affinedClanChannel, e);
};
ClientScriptOpCode._activeclansettings_find_affined.execute = function (state) {
    const affinedClanSettings = clanManager.getAffinedClanSettings();
    if (affinedClanSettings !== undefined) {
        state.activeClanSettings = affinedClanSettings;
        state.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = state.activeClanSettings;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclansettings_find_listened.execute = function (state) {
    const listenedClanSettings = clanManager.getListenedClanSettings();
    if (listenedClanSettings !== undefined) {
        state.activeClanSettings = listenedClanSettings;
        state.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = state.activeClanSettings;
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedCount();
};
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getAffinedDisplayName(e);
};
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = function (state) {
    state.intStackPointer -= 3;
    const e = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const g = state.intStack[state.intStackPointer + 2];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedExtraInfo(e, i, g);
};
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedJoinRuneDay(e);
};
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedRank(e);
};
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedMuted(e) ? 1 : 0;
};
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAffinedSlot(state.objectStack[--state.objectStackPointer]);
};
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getAllowUnaffined() ? 1 : 0;
};
ClientScriptOpCode._activeclansettings_getbannedcount.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getBannedCount();
};
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getBannedDisplayName(e);
};
ClientScriptOpCode._activeclansettings_getclanname.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = state.activeClanSettings.getClanName();
};
ClientScriptOpCode._activeclansettings_getcoinshare.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getCoinShare();
};
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getCurrentOwnerSlot();
};
ClientScriptOpCode._activeclansettings_getrankkick.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankKick();
};
ClientScriptOpCode._activeclansettings_getranklootshare.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankLootShare();
};
ClientScriptOpCode._activeclansettings_getranktalk.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getRankTalk();
};
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeClanSettings.getReplacementOwner();
};
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = function (state) {
    state.intStack[state.intStackPointer - 1] = state.activeClanSettings.getSortedAffinedSlot(state.intStack[state.intStackPointer - 1]);
};
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = function (state) {
    clanManager.addBannedFromChannel(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1] === 1;
    clanManager.setMutedFromChannel(e, h);
};
ClientScriptOpCode._clanforumqfc_tostring.execute = function (state) {
    const e = state.longStack[--state.longStackPointer];
    if (e.high === 4294967295 && e.low === 4294967295) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = StringTools.member3698(e).toUpperCase() || '0';
    }
};
ClientScriptOpCode._clanprofile_find.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.gameStateManager.member9488() !== undefined ? 1 : 0;
};

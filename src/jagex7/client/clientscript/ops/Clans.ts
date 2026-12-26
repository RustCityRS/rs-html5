import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bgl.a
let field_4555: {
    // 858 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
};
// 858 obf: bootstrap.bgl.b
let field_4556: typeof ClanManager;

// 858 obf: bootstrap.bgl.c
// 858 obf: bootstrap.bgl
export class Clans {
    private constructor() {}

    // 858 obf: bootstrap.bgl._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 858 obf: bootstrap._bxu
            field_1434: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_4555 = arg0;
        field_4556 = arg1;
    }
}

// 858 obf: bootstrap.bli._sof._bcc
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = field_4556.getAffinedClanChannel();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sod._bcc
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_4556.getListenedClanChannel();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._soh._bcc
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: { getClanName: () => string };
    }
): void => {
    arg0.objectStack[arg0.objectStackPointer++] = arg0.activeClanChannel.getClanName();
};

// 858 obf: bootstrap.bli._soi._bcc
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: { getRankKick: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getRankKick();
};

// 858 obf: bootstrap.bli._sok._bcc
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: { getRankTalk: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getRankTalk();
};

// 858 obf: bootstrap.bli._sot._bcc
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.intStack[arg0.intStackPointer - 1] = arg0.activeClanChannel.getSortedUserSlot(arg0.intStack[arg0.intStackPointer - 1]);
};

// 858 obf: bootstrap.bli._som._bcc
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: { getUserCount: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getUserCount();
};

// 858 obf: bootstrap.bli._son._bcc
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = arg0.activeClanChannel.getUser(var1).getDisplayName();
};

// 858 obf: bootstrap.bli._soo._bcc
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: { getUser: (arg0: number) => { getRank: () => number } };
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getUser(var1).getRank();
};

// 858 obf: bootstrap.bli._sor._bcc
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getUserSlot(arg0.objectStack[--arg0.objectStackPointer]);
};

// 858 obf: bootstrap.bli._soq._bcc
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanChannel.getUser(var1).getWorldID();
};

// 858 obf: bootstrap.bli._rqo._bcc
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._bde
        activeClanChannel: unknown;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4556.kickUser(arg0.activeClanChannel === field_4555.affinedClanChannel, var1);
};

// 858 obf: bootstrap.bli._snb._bcc
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: unknown;
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_4556.getAffinedClanSettings();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = arg0.activeClanSettings;
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._smz._bcc
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: unknown;
        // 858 obf: bootstrap._whd
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_4556.getListenedClanSettings();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = arg0.activeClanSettings;
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._snl._bcc
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedCount();
};

// 858 obf: bootstrap.bli._snm._bcc
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = arg0.activeClanSettings.getAffinedDisplayName(var1) as string;
};

// 858 obf: bootstrap.bli._snt._bcc
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedExtraInfo(var1, var2, var3);
};

// 858 obf: bootstrap.bli._sob._bcc
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedJoinRuneDay(var1);
};

// 858 obf: bootstrap.bli._snn._bcc
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedRank(var1);
};

// 858 obf: bootstrap.bli._snp._bcc
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedMuted(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._sny._bcc
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAffinedSlot(arg0.objectStack[--arg0.objectStackPointer]);
};

// 858 obf: bootstrap.bli._snd._bcc
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: { getAllowUnaffined: () => unknown };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getAllowUnaffined() ? 1 : 0;
};

// 858 obf: bootstrap.bli._snq._bcc
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getBannedCount();
};

// 858 obf: bootstrap.bli._sns._bcc
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = arg0.activeClanSettings.getBannedDisplayName(var1) as string;
};

// 858 obf: bootstrap.bli._snc._bcc
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: { getClanName: () => string };
    }
): void => {
    arg0.objectStack[arg0.objectStackPointer++] = arg0.activeClanSettings.getClanName();
};

// 858 obf: bootstrap.bli._snj._bcc
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getCoinShare();
};

// 858 obf: bootstrap.bli._snv._bcc
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getCurrentOwnerSlot();
};

// 858 obf: bootstrap.bli._sng._bcc
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: { getRankKick: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getRankKick();
};

// 858 obf: bootstrap.bli._snh._bcc
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getRankLootShare();
};

// 858 obf: bootstrap.bli._snf._bcc
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: { getRankTalk: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getRankTalk();
};

// 858 obf: bootstrap.bli._snw._bcc
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.activeClanSettings.getReplacementOwner();
};

// 858 obf: bootstrap.bli._soa._bcc
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._um
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.intStack[arg0.intStackPointer - 1] = arg0.activeClanSettings.getSortedAffinedSlot(arg0.intStack[arg0.intStackPointer - 1]);
};

// 858 obf: bootstrap.bli._rqk._bcc
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_4556.addBannedFromChannel(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._rqm._bcc
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    field_4556.setMutedFromChannel(var1, var2);
};

// 858 obf: bootstrap.bli._ssr._bcc
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = (
            StringTools.method_954.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_954.toString
        )(var1).toUpperCase();
    }
};

// 858 obf: bootstrap.bli._sou._bcc
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4555.field_1434.method_2574() !== undefined ? 1 : 0;
};

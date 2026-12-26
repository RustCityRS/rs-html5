import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.um.a
let field_6368: {
    // 855 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
};
// 855 obf: bootstrap.um.d
let field_6369: typeof ClanManager;

// 855 obf: bootstrap.um.b
// 855 obf: bootstrap.um
export class Clans {
    private constructor() {}

    // 855 obf: bootstrap.um._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 855 obf: bootstrap._bwq
            field_1322: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_6368 = arg0;
        field_6369 = arg1;
    }
}

// 855 obf: bootstrap.cbk._spi._bbz
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._bcs
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6369.method_3512();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._spg._bbz
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._bcs
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6369.method_3516();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._spk._bbz
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._bcs
        activeClanChannel: { method_2424: () => string };
    }
): void => {
    arg0.field_2760[arg0.field_2761++] = arg0.activeClanChannel.method_2424();
};

// 855 obf: bootstrap.cbk._spl._bbz
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: { method_3459: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3459();
};

// 855 obf: bootstrap.cbk._spm._bbz
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: { method_3458: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3458();
};

// 855 obf: bootstrap.cbk._spv._bbz
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2758[arg0.field_2759 - 1] = arg0.activeClanChannel.method_3507(arg0.field_2758[arg0.field_2759 - 1]);
};

// 855 obf: bootstrap.cbk._spn._bbz
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: { method_3506: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3506();
};

// 855 obf: bootstrap.cbk._spo._bbz
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = arg0.activeClanChannel.method_3500(var1).getDisplayName();
};

// 855 obf: bootstrap.cbk._spp._bbz
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3500(var1).method_3503() as number;
};

// 855 obf: bootstrap.cbk._spt._bbz
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3508(arg0.field_2760[--arg0.field_2761]);
};

// 855 obf: bootstrap.cbk._spq._bbz
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanChannel.method_3500(var1).getWorldID();
};

// 855 obf: bootstrap.cbk._rru._bbz
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._bcs
        activeClanChannel: unknown;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6369.method_3518(arg0.activeClanChannel === field_6368.affinedClanChannel, var1);
};

// 855 obf: bootstrap.cbk._soe._bbz
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uh
        activeClanSettings: unknown;
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6369.method_3510();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2258.serialID] = arg0.activeClanSettings;
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._soc._bbz
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uh
        activeClanSettings: unknown;
        // 855 obf: bootstrap._whl
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6369.method_3511();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2258.serialID] = arg0.activeClanSettings;
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._soo._bbz
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3462();
};

// 855 obf: bootstrap.cbk._soq._bbz
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = arg0.activeClanSettings.method_3463(var1) as string;
};

// 855 obf: bootstrap.cbk._soy._bbz
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3466(var1, var2, var3);
};

// 855 obf: bootstrap.cbk._spf._bbz
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3467(var1);
};

// 855 obf: bootstrap.cbk._sos._bbz
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3464(var1);
};

// 855 obf: bootstrap.cbk._sou._bbz
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3468(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._spd._bbz
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3473(arg0.field_2760[--arg0.field_2761]);
};

// 855 obf: bootstrap.cbk._soh._bbz
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uh
        activeClanSettings: { method_3457: () => unknown };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3457() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sow._bbz
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3471();
};

// 855 obf: bootstrap.cbk._sox._bbz
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = arg0.activeClanSettings.method_3472(var1) as string;
};

// 855 obf: bootstrap.cbk._sog._bbz
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uh
        activeClanSettings: { method_2424: () => string };
    }
): void => {
    arg0.field_2760[arg0.field_2761++] = arg0.activeClanSettings.method_2424();
};

// 855 obf: bootstrap.cbk._som._bbz
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3461() as number;
};

// 855 obf: bootstrap.cbk._soz._bbz
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3469();
};

// 855 obf: bootstrap.cbk._soj._bbz
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: { method_3459: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3459();
};

// 855 obf: bootstrap.cbk._sok._bbz
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3460() as number;
};

// 855 obf: bootstrap.cbk._soi._bbz
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: { method_3458: () => number };
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3458();
};

// 855 obf: bootstrap.cbk._spb._bbz
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = arg0.activeClanSettings.method_3470();
};

// 855 obf: bootstrap.cbk._spe._bbz
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2758[arg0.field_2759 - 1] = arg0.activeClanSettings.method_3465(arg0.field_2758[arg0.field_2759 - 1]);
};

// 855 obf: bootstrap.cbk._rrq._bbz
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6369.method_3517(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._rrs._bbz
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    field_6369.method_3519(var1, var2);
};

// 855 obf: bootstrap.cbk._sto._bbz
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = (
            StringTools.method_1524.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_1524.toString
        )(var1).toUpperCase();
    }
};

// 855 obf: bootstrap.cbk._spx._bbz
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6368.field_1322.method_3564() !== undefined ? 1 : 0;
};

import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.beq.b
let field_6222: {
    // 854 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
};
// 854 obf: bootstrap.beq.a
let field_6223: typeof ClanManager;

// 854 obf: bootstrap.beq.c
// 854 obf: bootstrap.beq
export class Clans {
    private constructor() {}

    // 854 obf: bootstrap.beq._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 854 obf: bootstrap._bwz
            field_2329: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_6222 = arg0;
        field_6223 = arg1;
    }
}

// 854 obf: bootstrap.zv._spl._bcb
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._bcz
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6223.method_2341();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._spj._bcb
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._bcz
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6223.method_2342();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._spn._bcb
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._bcz
        activeClanChannel: { method_2344: () => string };
    }
): void => {
    arg0.field_2645[arg0.field_2646++] = arg0.activeClanChannel.method_2344();
};

// 854 obf: bootstrap.zv._spp._bcb
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: { method_3196: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_3196();
};

// 854 obf: bootstrap.zv._spq._bcb
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: { method_3197: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_3197();
};

// 854 obf: bootstrap.zv._spz._bcb
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2643[arg0.field_2644 - 1] = arg0.activeClanChannel.method_3199(arg0.field_2643[arg0.field_2644 - 1]);
};

// 854 obf: bootstrap.zv._sps._bcb
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: { method_2785: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_2785();
};

// 854 obf: bootstrap.zv._spt._bcb
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = arg0.activeClanChannel.method_106(var1).getDisplayName();
};

// 854 obf: bootstrap.zv._spu._bcb
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_106(var1).method_2821() as number;
};

// 854 obf: bootstrap.zv._spy._bcb
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_3200(arg0.field_2645[--arg0.field_2646]);
};

// 854 obf: bootstrap.zv._spw._bcb
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanChannel.method_106(var1).getWorldID();
};

// 854 obf: bootstrap.zv._rsj._bcb
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._bcz
        activeClanChannel: unknown;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_6223.method_3201(arg0.activeClanChannel === field_6222.affinedClanChannel, var1);
};

// 854 obf: bootstrap.zv._sok._bcb
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uh
        activeClanSettings: unknown;
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6223.method_3202();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2008.serialID] = arg0.activeClanSettings;
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._soi._bcb
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uh
        activeClanSettings: unknown;
        // 854 obf: bootstrap._whz
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6223.method_3203();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2008.serialID] = arg0.activeClanSettings;
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sot._bcb
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3204();
};

// 854 obf: bootstrap.zv._sov._bcb
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = arg0.activeClanSettings.method_3205(var1) as string;
};

// 854 obf: bootstrap.zv._spb._bcb
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3206(var1, var2, var3);
};

// 854 obf: bootstrap.zv._spi._bcb
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3207(var1);
};

// 854 obf: bootstrap.zv._sow._bcb
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3208(var1);
};

// 854 obf: bootstrap.zv._sox._bcb
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3209(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._spg._bcb
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3210(arg0.field_2645[--arg0.field_2646]);
};

// 854 obf: bootstrap.zv._soo._bcb
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uh
        activeClanSettings: { method_3198: () => unknown };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3198() ? 1 : 0;
};

// 854 obf: bootstrap.zv._soz._bcb
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3211();
};

// 854 obf: bootstrap.zv._spa._bcb
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = arg0.activeClanSettings.method_3212(var1) as string;
};

// 854 obf: bootstrap.zv._som._bcb
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uh
        activeClanSettings: { method_2344: () => string };
    }
): void => {
    arg0.field_2645[arg0.field_2646++] = arg0.activeClanSettings.method_2344();
};

// 854 obf: bootstrap.zv._sos._bcb
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3213() as number;
};

// 854 obf: bootstrap.zv._spc._bcb
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3214();
};

// 854 obf: bootstrap.zv._soq._bcb
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: { method_3196: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3196();
};

// 854 obf: bootstrap.zv._sor._bcb
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3215() as number;
};

// 854 obf: bootstrap.zv._sop._bcb
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: { method_3197: () => number };
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3197();
};

// 854 obf: bootstrap.zv._spe._bcb
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = arg0.activeClanSettings.method_3216();
};

// 854 obf: bootstrap.zv._sph._bcb
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._uh
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_2643[arg0.field_2644 - 1] = arg0.activeClanSettings.method_3217(arg0.field_2643[arg0.field_2644 - 1]);
};

// 854 obf: bootstrap.zv._rsh._bcb
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6223.method_3218(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._rsi._bcb
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    field_6223.method_3219(var1, var2);
};

// 854 obf: bootstrap.zv._sty._bcb
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = (
            StringTools.method_1001.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_1001.toString
        )(var1).toUpperCase();
    }
};

// 854 obf: bootstrap.zv._sqb._bcb
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6222.field_2329.method_2994() !== undefined ? 1 : 0;
};

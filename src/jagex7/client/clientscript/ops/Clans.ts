import type { GameStateManager } from '../../GameStateManager';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanSettings } from '../../logic/clans/ClanSettings';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { StringTools } from '../../../core/stringtools/StringTools';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bjh.a
let field_6413: {
    // 831 obf: bootstrap.affinedClanChannel
    affinedClanChannel: unknown;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
};
// 831 obf: bootstrap.bjh.c
let field_6414: typeof ClanManager;

// 831 obf: bootstrap.bjh.b
// 831 obf: bootstrap.bjh
export class Clans {
    private constructor() {}

    // 831 obf: bootstrap.bjh._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap.affinedClanChannel
            affinedClanChannel: unknown;
            // 831 obf: bootstrap._bxs
            field_2119: typeof GameStateManager;
        },
        arg1: typeof ClanManager
    ): void {
        field_6413 = arg0;
        field_6414 = arg1;
    }
}

// 831 obf: bootstrap.re._sop._bcq
ClientScriptOpCode._activeclanchannel_find_affined.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._bds
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6414.method_2352();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._soo._bcq
ClientScriptOpCode._activeclanchannel_find_listened.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._bds
        activeClanChannel: unknown;
    }
): void => {
    const var1 = field_6414.method_3593();
    if (var1 !== undefined) {
        arg0.activeClanChannel = var1;
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._soq._bcq
ClientScriptOpCode._activeclanchannel_getclanname.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._bds
        activeClanChannel: { method_2059: () => string };
    }
): void => {
    arg0.field_641[arg0.field_642++] = arg0.activeClanChannel.method_2059();
};

// 831 obf: bootstrap.re._sos._bcq
ClientScriptOpCode._activeclanchannel_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: { method_2133: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_2133();
};

// 831 obf: bootstrap.re._sot._bcq
ClientScriptOpCode._activeclanchannel_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: { method_2132: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_2132();
};

// 831 obf: bootstrap.re._spb._bcq
ClientScriptOpCode._activeclanchannel_getsorteduserslot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_639[arg0.field_640 - 1] = arg0.activeClanChannel.method_3594(arg0.field_639[arg0.field_640 - 1]);
};

// 831 obf: bootstrap.re._sou._bcq
ClientScriptOpCode._activeclanchannel_getusercount.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: { method_2362: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_2362();
};

// 831 obf: bootstrap.re._sow._bcq
ClientScriptOpCode._activeclanchannel_getuserdisplayname.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = arg0.activeClanChannel.method_2365(var1).getDisplayName();
};

// 831 obf: bootstrap.re._sox._bcq
ClientScriptOpCode._activeclanchannel_getuserrank.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_2365(var1).method_2600() as number;
};

// 831 obf: bootstrap.re._spa._bcq
ClientScriptOpCode._activeclanchannel_getuserslot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: ClanChannel;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_3595(arg0.field_641[--arg0.field_642]);
};

// 831 obf: bootstrap.re._soz._bcq
ClientScriptOpCode._activeclanchannel_getuserworld.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = arg0.activeClanChannel.method_2365(var1).getWorldID();
};

// 831 obf: bootstrap.re._rqt._bcq
ClientScriptOpCode._activeclanchannel_kickuser.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._bds
        activeClanChannel: unknown;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6414.method_3596(arg0.activeClanChannel === field_6413.affinedClanChannel, var1);
};

// 831 obf: bootstrap.re._snj._bcq
ClientScriptOpCode._activeclansettings_find_affined.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ut
        activeClanSettings: unknown;
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6414.method_3597();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2129.serialID] = arg0.activeClanSettings;
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._snh._bcq
ClientScriptOpCode._activeclansettings_find_listened.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ut
        activeClanSettings: unknown;
        // 831 obf: bootstrap._wer
        primaryVarDomains: unknown[];
    }
): void => {
    const var1 = field_6414.method_3598();
    if (var1 !== undefined) {
        arg0.activeClanSettings = var1;
        arg0.primaryVarDomains[VarDomainType.field_2129.serialID] = arg0.activeClanSettings;
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._snu._bcq
ClientScriptOpCode._activeclansettings_getaffinedcount.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2136();
};

// 831 obf: bootstrap.re._snw._bcq
ClientScriptOpCode._activeclansettings_getaffineddisplayname.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = arg0.activeClanSettings.method_2137(var1) as string;
};

// 831 obf: bootstrap.re._soe._bcq
ClientScriptOpCode._activeclansettings_getaffinedextrainfo.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2140(var1, var2, var3);
};

// 831 obf: bootstrap.re._som._bcq
ClientScriptOpCode._activeclansettings_getaffinedjoinruneday.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2141(var1);
};

// 831 obf: bootstrap.re._sny._bcq
ClientScriptOpCode._activeclansettings_getaffinedrank.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2138(var1);
};

// 831 obf: bootstrap.re._snz._bcq
ClientScriptOpCode._activeclansettings_getaffinedmuted.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2142(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._soj._bcq
ClientScriptOpCode._activeclansettings_getaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2147(arg0.field_641[--arg0.field_642]);
};

// 831 obf: bootstrap.re._snm._bcq
ClientScriptOpCode._activeclansettings_getallowunaffined.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ut
        activeClanSettings: { method_2131: () => unknown };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2131() ? 1 : 0;
};

// 831 obf: bootstrap.re._soa._bcq
ClientScriptOpCode._activeclansettings_getbannedcount.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2145();
};

// 831 obf: bootstrap.re._soc._bcq
ClientScriptOpCode._activeclansettings_getbanneddisplayname.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = arg0.activeClanSettings.method_2146(var1) as string;
};

// 831 obf: bootstrap.re._snk._bcq
ClientScriptOpCode._activeclansettings_getclanname.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._ut
        activeClanSettings: { method_2059: () => string };
    }
): void => {
    arg0.field_641[arg0.field_642++] = arg0.activeClanSettings.method_2059();
};

// 831 obf: bootstrap.re._sns._bcq
ClientScriptOpCode._activeclansettings_getcoinshare.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2135() as number;
};

// 831 obf: bootstrap.re._sog._bcq
ClientScriptOpCode._activeclansettings_getcurrentowner_slot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2143();
};

// 831 obf: bootstrap.re._sno._bcq
ClientScriptOpCode._activeclansettings_getrankkick.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: { method_2133: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2133();
};

// 831 obf: bootstrap.re._snq._bcq
ClientScriptOpCode._activeclansettings_getranklootshare.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2134() as number;
};

// 831 obf: bootstrap.re._snn._bcq
ClientScriptOpCode._activeclansettings_getranktalk.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: { method_2132: () => number };
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2132();
};

// 831 obf: bootstrap.re._soh._bcq
ClientScriptOpCode._activeclansettings_getreplacementowner_slot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640++] = arg0.activeClanSettings.method_2144();
};

// 831 obf: bootstrap.re._sol._bcq
ClientScriptOpCode._activeclansettings_getsortedaffinedslot.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._ut
        activeClanSettings: ClanSettings;
    }
): void => {
    arg0.field_639[arg0.field_640 - 1] = arg0.activeClanSettings.method_2139(arg0.field_639[arg0.field_640 - 1]);
};

// 831 obf: bootstrap.re._rqq._bcq
ClientScriptOpCode._affinedclansettings_addbanned_fromchannel.execute = (arg0: ClientScriptState): void => {
    field_6414.method_3599(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._rqr._bcq
ClientScriptOpCode._affinedclansettings_setmuted_fromchannel.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    field_6414.method_3600(var1, var2);
};

// 831 obf: bootstrap.re._sst._bcq
ClientScriptOpCode._clanforumqfc_tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.longStack[--arg0.longStackPointer];
    if (var1.high === 0xffffffff && var1.low === 0xffffffff) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = (
            StringTools.method_54.toString as ((arg0: typeof var1) => string) & typeof StringTools.method_54.toString
        )(var1).toUpperCase();
    }
};

// 831 obf: bootstrap.re._spd._bcq
ClientScriptOpCode._clanprofile_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6413.field_2119.method_3601() !== undefined ? 1 : 0;
};
